"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { CategorySlug } from "@/lib/services/types";
import type { Quality } from "../core/quality";
import { useShaderTime } from "../core/shaders";
import { radialTexture, seeded } from "../parts";
import { ServiceModel } from "../services/models";
import { Studio } from "../services/Studio";

const SPACING = 13;
const CAM_OFFSET = 7;

/** Star tunnel the camera flies through. */
function Tunnel({ length, count }: { length: number; count: number }) {
  const geo = useMemo(() => {
    const rand = seeded(23);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = rand() * Math.PI * 2;
      const r = 3.5 + rand() * 9;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a) * r * 0.7;
      pos[i * 3 + 2] = 12 - rand() * (length + 24);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [length, count]);
  const dot = useMemo(() => radialTexture("rgba(255,255,255,1)", "rgba(255,255,255,0)"), []);
  return (
    <points geometry={geo}>
      <pointsMaterial map={dot} size={0.12} color="#f3a9ae" transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
    </points>
  );
}

/** Glowing gate behind each station: the camera passes through one per service. */
function Gate({ z, x }: { z: number; x: number }) {
  const mat = useShaderTime();
  const ring = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ring.current) ring.current.rotation.z += dt * 0.15;
  });
  return (
    <group position={[x, 0, z]}>
      <mesh ref={ring}>
        <torusGeometry args={[3.4, 0.012, 8, 160]} />
        <meshBasicMaterial color="#ff3b47" toneMapped={false} transparent opacity={0.75} />
      </mesh>
      <mesh>
        <ringGeometry args={[3.25, 3.6, 128]} />
        <holoMaterial ref={mat} transparent depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} toneMapped={false} uOpacity={0.35} />
      </mesh>
    </group>
  );
}

function Station({ slug, index, progress, x }: { slug: CategorySlug; index: number; progress: React.RefObject<number>; x: number }) {
  const g = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  useFrame((_, dt) => {
    const m = g.current;
    if (!m) return;
    const local = progress.current - index; // <0 ahead of the camera, 0 in focus, >0 behind
    m.visible = local > -1.6 && local < 1;
    if (!m.visible) return;
    const out = Math.max(0, local);
    // Arrives turning in from the side, leaves sliding off and spinning away.
    m.position.set(x + out * 5.5, -out * 0.8, -index * SPACING);
    const targetY = local * -1.1 + pointer.x * 0.35;
    m.rotation.y = THREE.MathUtils.damp(m.rotation.y, targetY, 6, dt);
    m.rotation.x = THREE.MathUtils.damp(m.rotation.x, -pointer.y * 0.15 + out * 0.4, 6, dt);
  });
  return (
    <group ref={g} position={[x, 0, -index * SPACING]} scale={0.86}>
      <ServiceModel slug={slug} />
    </group>
  );
}

function Camera({ progress }: { progress: React.RefObject<number> }) {
  const { camera, pointer } = useThree();
  const smooth = useRef(0);
  useFrame((_, dt) => {
    // Time-based damping: reaches the target at the same speed whatever the frame rate.
    smooth.current = THREE.MathUtils.damp(smooth.current, progress.current, 5, Math.min(dt, 0.25));
    const p = smooth.current;
    const z = CAM_OFFSET - p * SPACING;
    camera.position.set(pointer.x * 0.4 + Math.sin(p * 1.7) * 0.6, pointer.y * 0.25 + Math.cos(p * 1.3) * 0.3, z);
    camera.lookAt(camera.position.x * 0.5, 0, z - CAM_OFFSET);
  });
  return null;
}

function Scene({ slugs, progress, quality, hideModels }: { slugs: CategorySlug[]; progress: React.RefObject<number>; quality: Quality; hideModels: CategorySlug[] }) {
  const { viewport } = useThree();
  // Model sits on the right; the DOM copy is on the left.
  const x = viewport.aspect > 1.3 ? 2.1 : 0;
  const length = (slugs.length - 1) * SPACING;
  return (
    <>
      <color attach="background" args={["#0b0506"]} />
      <fog attach="fog" args={["#0b0506", 9, 30]} />
      <Studio shadows={false} />
      <Camera progress={progress} />
      <Tunnel length={length} count={quality === "high" ? 1600 : 700} />
      {slugs.map((slug, i) => (
        <group key={slug}>
          {/* Categories shown with live device mockups (DOM overlay) keep only their gate. */}
          {hideModels.includes(slug) ? null : <Station slug={slug} index={i} progress={progress} x={x} />}
          <Gate z={-i * SPACING - 2.5} x={x * 0.6} />
        </group>
      ))}
      <EffectComposer multisampling={0} enableNormalPass={false}>
        <Bloom intensity={0.7} luminanceThreshold={0.4} luminanceSmoothing={0.2} mipmapBlur />
        <Vignette eskil={false} offset={0.2} darkness={0.75} />
      </EffectComposer>
    </>
  );
}

/** `progress` runs from 0 (first category) to slugs.length - 1 (last). */
export default function JourneyScene({ slugs, progress, quality, visible, eventSource, hideModels = [] }: {
  slugs: CategorySlug[];
  hideModels?: CategorySlug[];
  progress: React.RefObject<number>;
  quality: Quality;
  visible: boolean;
  eventSource: React.RefObject<HTMLElement | null>;
}) {
  const [dpr, setDpr] = useState(quality === "high" ? 1.5 : 1.15);
  return (
    <Canvas
      frameloop={visible ? "always" : "never"}
      dpr={dpr}
      camera={{ position: [0, 0, CAM_OFFSET], fov: 42, near: 0.1, far: 60 }}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
      eventSource={eventSource as React.RefObject<HTMLElement>}
      eventPrefix="client"
    >
      <PerformanceMonitor onDecline={() => setDpr(1)}>
        <Scene slugs={slugs} progress={progress} quality={quality} hideModels={hideModels} />
      </PerformanceMonitor>
    </Canvas>
  );
}
