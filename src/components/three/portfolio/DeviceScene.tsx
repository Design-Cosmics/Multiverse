"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox } from "@react-three/drei";
import { PresentationControls } from "@react-three/drei/web";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { Quality } from "../core/quality";
import { appTexture, projectTexture } from "../core/textures";
import { Phone } from "../services/models";
import { Studio } from "../services/Studio";

export type DeviceProject = { slug: string; cover: string; hue: number };

const OPEN = -0.28; // lid tilted slightly back
const CLOSED = 1.25; // nearly shut: the moment the screen swaps

const ALU = { color: "#b9b9c2", metalness: 0.9, roughness: 0.32 } as const;

/** Laptop whose lid dips shut and reopens on the next project whenever `index` changes. */
function Laptop({ projects, index }: { projects: DeviceProject[]; index: number }) {
  const lid = useRef<THREE.Group>(null);
  const screen = useRef<THREE.MeshBasicMaterial>(null);
  const shown = useRef(index);
  const textures = useMemo(() => projects.map((p) => projectTexture(p.slug, p.cover, p.hue)), [projects]);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1);
    const l = lid.current;
    if (!l) return;
    const switching = shown.current !== index;
    const target = switching ? CLOSED : OPEN;
    l.rotation.x = THREE.MathUtils.damp(l.rotation.x, target, switching ? 9 : 5, dt);
    if (switching && l.rotation.x > CLOSED - 0.08) {
      shown.current = index;
      if (screen.current) {
        screen.current.map = textures[index];
        screen.current.needsUpdate = true;
      }
    }
  });
  return (
    <group>
      {/* base */}
      <RoundedBox args={[3.3, 0.11, 2.2]} radius={0.05} smoothness={3} castShadow>
        <meshStandardMaterial {...ALU} />
      </RoundedBox>
      <mesh position={[0, 0.058, -0.15]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.9, 1.2]} />
        <meshStandardMaterial color="#16090c" metalness={0.3} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.058, 0.72]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.1, 0.55]} />
        <meshStandardMaterial color="#9d9da6" metalness={0.8} roughness={0.4} />
      </mesh>
      {/* lid, hinged at the back edge */}
      <group ref={lid} position={[0, 0.06, -1.08]} rotation={[OPEN, 0, 0]}>
        <RoundedBox args={[3.3, 2.1, 0.07]} radius={0.05} smoothness={3} position={[0, 1.05, -0.035]} castShadow>
          <meshStandardMaterial {...ALU} />
        </RoundedBox>
        <mesh position={[0, 1.05, 0.002]}>
          <planeGeometry args={[3.12, 1.95]} />
          <meshBasicMaterial color="#050203" />
        </mesh>
        <mesh position={[0, 1.06, 0.004]}>
          <planeGeometry args={[2.98, 1.86]} />
          <meshBasicMaterial ref={screen} map={textures[index]} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/** Other projects drifting in the background as glowing previews. */
function Previews({ projects, index }: { projects: DeviceProject[]; index: number }) {
  const spots: [number, number, number, number][] = [[-3.6, 1.7, -2.6, 0.35], [3.7, 1.9, -3, -0.35], [-3.3, -0.6, -3.4, 0.4], [3.4, -0.3, -2.4, -0.4]];
  const others = projects.filter((_, i) => i !== index);
  return (
    <>
      {others.slice(0, spots.length).map((p, i) => {
        const [x, y, z, ry] = spots[i];
        return (
          <Float key={p.slug} speed={1 + i * 0.2} floatIntensity={0.8} rotationIntensity={0.25}>
            <group position={[x, y, z]} rotation={[0, ry, 0]}>
              <mesh>
                <planeGeometry args={[1.9, 1.19]} />
                <meshBasicMaterial map={projectTexture(p.slug, p.cover, p.hue)} transparent opacity={0.42} toneMapped={false} />
              </mesh>
              <lineSegments>
                <edgesGeometry args={[new THREE.PlaneGeometry(1.9, 1.19)]} />
                <lineBasicMaterial color="#ff4a55" transparent opacity={0.6} toneMapped={false} />
              </lineSegments>
            </group>
          </Float>
        );
      })}
    </>
  );
}

export default function DeviceScene({ projects, index, quality, visible }: { projects: DeviceProject[]; index: number; quality: Quality; visible: boolean }) {
  const phoneTex = useMemo(() => appTexture(index % 3), [index]);
  return (
    <Canvas
      shadows={quality === "high"}
      frameloop={visible ? "always" : "never"}
      dpr={quality === "high" ? [1, 1.6] : [1, 1.2]}
      camera={{ position: [0, 2.2, 7.6], fov: 36 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ camera }) => camera.lookAt(0, 0.6, 0)}
    >
      <Studio shadows={quality === "high"} />
      <Previews projects={projects} index={index} />
      <PresentationControls global={false} cursor snap polar={[-0.15, 0.25]} azimuth={[-0.7, 0.7]} speed={1.3}>
        <group position={[-0.35, -0.6, 0]} rotation={[0, 0.32, 0]}>
          <Laptop projects={projects} index={index} />
          <Float speed={1.6} floatIntensity={0.5} rotationIntensity={0.15}>
            <group position={[2.35, 0.95, 0.55]} rotation={[0, -0.5, 0.04]} scale={0.95}>
              <Phone tex={phoneTex} />
            </group>
          </Float>
        </group>
      </PresentationControls>
      <ContactShadows position={[0, -0.66, 0]} opacity={0.7} scale={12} blur={2.5} far={3} resolution={256} frames={quality === "high" ? Infinity : 40} />
      <EffectComposer multisampling={0} enableNormalPass={false}>
        <Bloom intensity={0.45} luminanceThreshold={0.55} luminanceSmoothing={0.2} mipmapBlur />
      </EffectComposer>
    </Canvas>
  );
}
