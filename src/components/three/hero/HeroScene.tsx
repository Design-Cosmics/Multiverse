"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, MeshTransmissionMaterial, PerformanceMonitor, Preload } from "@react-three/drei";
import { Bloom, DepthOfField, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { ParticleField, useShaderTime } from "../core/shaders";
import { analyticsTexture, dashboardTexture } from "../core/textures";
import type { Quality } from "../core/quality";
import { usePointerWorld } from "../parts";

const CHROME = { color: "#dcdce2", metalness: 1, roughness: 0.12, envMapIntensity: 1.4 } as const;

function GlassCore({ quality, energy }: { quality: Quality; energy: React.RefObject<number> }) {
  const core = useShaderTime();
  const shell = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (shell.current) {
      shell.current.rotation.y += dt * (0.12 + energy.current * 0.9);
      shell.current.rotation.x += dt * 0.05;
    }
  });
  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[0.55, 32]} />
        <energyMaterial ref={core} toneMapped={false} />
      </mesh>
      <mesh ref={shell} castShadow>
        <icosahedronGeometry args={[1.25, 0]} />
        {quality === "high" ? (
          <MeshTransmissionMaterial
            samples={3}
            resolution={256}
            thickness={1.1}
            roughness={0.04}
            chromaticAberration={0.08}
            anisotropy={0.2}
            distortion={0.25}
            distortionScale={0.4}
            temporalDistortion={0.1}
            ior={1.35}
            color="#ffe9ea"
            backside
            backsideThickness={0.4}
          />
        ) : (
          <meshPhysicalMaterial color="#3a1216" metalness={0.2} roughness={0.08} clearcoat={1} transparent opacity={0.55} envMapIntensity={1.5} />
        )}
      </mesh>
    </group>
  );
}

function Rings({ energy, scroll }: { energy: React.RefObject<number>; scroll: React.RefObject<number> }) {
  const refs = [useRef<THREE.Mesh>(null), useRef<THREE.Mesh>(null), useRef<THREE.Mesh>(null), useRef<THREE.Mesh>(null)];
  const specs = [
    { r: 1.85, t: 0.05, axis: new THREE.Euler(1.2, 0.2, 0), speed: 0.35, red: false },
    { r: 2.25, t: 0.028, axis: new THREE.Euler(0.3, 1.1, 0.4), speed: -0.25, red: false },
    { r: 1.6, t: 0.012, axis: new THREE.Euler(-0.6, 0.4, 1.2), speed: 0.55, red: true },
    { r: 2.7, t: 0.018, axis: new THREE.Euler(1.5, -0.3, 0.2), speed: 0.15, red: false },
  ];
  useFrame((_, dt) => {
    const boost = 1 + energy.current * 6;
    const spread = 1 + (scroll.current ?? 0) * 0.55;
    refs.forEach((ref, i) => {
      const m = ref.current;
      if (!m) return;
      m.rotation.z += dt * specs[i].speed * boost;
      m.scale.setScalar(THREE.MathUtils.lerp(m.scale.x, spread * (1 + i * 0.02 * (scroll.current ?? 0)), 0.08));
    });
  });
  return (
    <>
      {specs.map((s, i) => (
        <group key={i} rotation={s.axis}>
          <mesh ref={refs[i]} castShadow>
            <torusGeometry args={[s.r, s.t, 24, 160]} />
            {s.red ? (
              <meshBasicMaterial color="#ff3b47" toneMapped={false} />
            ) : (
              <meshStandardMaterial {...CHROME} />
            )}
          </mesh>
        </group>
      ))}
    </>
  );
}

function HoloPanel({ tex, position, rotation, scroll, dir }: {
  tex: THREE.Texture;
  position: [number, number, number];
  rotation: [number, number, number];
  scroll: React.RefObject<number>;
  dir: number;
}) {
  const mat = useShaderTime();
  const g = useRef<THREE.Group>(null);
  const base = useMemo(() => new THREE.Vector3(...position), [position]);
  useFrame(() => {
    if (!g.current) return;
    const s = scroll.current ?? 0;
    // On scroll the panels slide outward and toward the camera (foreground ↔ background depth).
    g.current.position.set(base.x + dir * s * 1.6, base.y + s * 0.4, base.z + s * 2.2);
  });
  return (
    <group ref={g} position={position} rotation={rotation}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        <mesh>
          <planeGeometry args={[1.9, 1.2]} />
          <holoMaterial ref={mat} uMap={tex} uUseMap={1} transparent depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} toneMapped={false} />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.PlaneGeometry(1.9, 1.2)]} />
          <lineBasicMaterial color="#ff6b74" toneMapped={false} />
        </lineSegments>
      </Float>
    </group>
  );
}

function Projector() {
  const mat = useShaderTime();
  return (
    <group position={[0, -2.05, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.25, 1.4, 96]} />
        <holoMaterial ref={mat} transparent depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} toneMapped={false} uOpacity={0.55} />
      </mesh>
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[1.0, 1.45, 2, 64, 1, true]} />
        <meshBasicMaterial color="#ff4a55" transparent opacity={0.022} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

function Satellites() {
  return (
    <>
      <Float speed={1.2} rotationIntensity={1.4} floatIntensity={1.2} position={[-3.1, 1.6, -0.8]}>
        <mesh castShadow>
          <torusKnotGeometry args={[0.38, 0.12, 160, 24]} />
          <meshStandardMaterial {...CHROME} />
        </mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={1.8} floatIntensity={1} position={[3.0, -1.4, 0.6]}>
        <mesh castShadow>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial {...CHROME} roughness={0.05} />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={2} floatIntensity={1.4} position={[2.4, 2.0, -1.2]}>
        <mesh castShadow>
          <boxGeometry args={[0.32, 0.32, 0.32]} />
          <meshStandardMaterial color="#b3121f" emissive="#d4202e" emissiveIntensity={0.6} metalness={0.6} roughness={0.25} />
        </mesh>
      </Float>
      <Float speed={1.3} rotationIntensity={1} floatIntensity={1.6} position={[-2.6, -1.7, 1.0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.14, 0.5, 8, 24]} />
          <meshPhysicalMaterial color="#ffffff" metalness={0.1} roughness={0.05} clearcoat={1} transparent opacity={0.7} />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={1.5} floatIntensity={0.8} position={[0.2, 2.55, -2]}>
        <mesh>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshStandardMaterial {...CHROME} />
        </mesh>
      </Float>
    </>
  );
}

function Rig({ children, scroll, shift }: { children: React.ReactNode; scroll: React.RefObject<number>; shift: number }) {
  const group = useRef<THREE.Group>(null);
  const look = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera, pointer }, delta) => {
    const dt = Math.min(delta, 0.25);
    const s = scroll.current ?? 0;
    // Smooth camera: drifts with the cursor and dollies in as the hero scrolls away.
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.7, 2.5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.45 - s * 0.6, 2.5, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 8.5 - s * 2.6, 4, dt);
    look.set(0, -s * 0.3, 0);
    camera.lookAt(look);
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.35 + s * 1.2, 3, dt);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.2 + s * 0.3, 3, dt);
    }
  });
  return (
    <group ref={group} position={[shift, 0, 0]}>
      {children}
    </group>
  );
}

function Scene({ quality, scroll, degraded }: { quality: Quality; scroll: React.RefObject<number>; degraded: boolean }) {
  const { viewport } = useThree();
  const mouse = usePointerWorld(1.5);
  const energy = useRef(0);
  const target = useRef(0);
  const dash = useMemo(() => dashboardTexture(0), []);
  const analytics = useMemo(() => analyticsTexture("seo"), []);
  const wide = viewport.width > 9;
  const shift = wide ? viewport.width * 0.24 : 0;
  const scale = Math.min(0.82, viewport.width / 9.5);

  useFrame(() => {
    energy.current = THREE.MathUtils.lerp(energy.current, target.current, 0.06);
    target.current = THREE.MathUtils.lerp(target.current, 0, 0.02);
  });

  const excite = (e: ThreeEvent<PointerEvent | MouseEvent>, amount: number) => {
    e.stopPropagation();
    target.current = Math.max(target.current, amount);
  };

  const high = quality === "high" && !degraded;

  return (
    <>
      <color attach="background" args={["#0b0506"]} />
      <fog attach="fog" args={["#0b0506", 9, 20]} />
      <ambientLight intensity={0.25} />
      <spotLight position={[4, 7, 5]} angle={0.4} penumbra={1} intensity={80} color="#ffffff" castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[shift * scale, 0, 0]} color="#ff3b47" intensity={12} distance={6} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, -6]} scale={[12, 1.2, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffffff" position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 1, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#ff4a55" position={[6, -1, 1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="ring" intensity={2.4} color="#d4202e" position={[0, -4, 3]} scale={3} />
      </Environment>

      <ParticleField count={high ? 1200 : 500} radius={wide ? 9 : 6} mouse={mouse} scroll={scroll} />

      <group scale={scale}>
        <Rig scroll={scroll} shift={shift}>
          <group
            onPointerOver={(e) => { excite(e, 0.5); document.body.style.cursor = "pointer"; }}
            onPointerOut={() => { document.body.style.cursor = ""; }}
            onClick={(e) => excite(e, 1.4)}
          >
            <GlassCore quality={high ? "high" : "low"} energy={energy} />
          </group>
          <Rings energy={energy} scroll={scroll} />
          <Satellites />
          <HoloPanel tex={dash} position={[-3.0, -0.2, 0.6]} rotation={[0, 0.55, 0]} scroll={scroll} dir={-1} />
          <HoloPanel tex={analytics} position={[2.9, 0.8, -0.4]} rotation={[0, -0.55, 0]} scroll={scroll} dir={1} />
          <Projector />
          <ContactShadows position={[0, -2.1, 0]} opacity={0.75} scale={10} blur={2.6} far={4.5} resolution={256} color="#000000" frames={1} />
        </Rig>
      </group>

      <EffectComposer multisampling={0} enableNormalPass={false}>
        <Bloom intensity={0.7} luminanceThreshold={0.35} luminanceSmoothing={0.25} mipmapBlur radius={0.75} />
        {high ? <DepthOfField focusDistance={0.2} focalLength={0.15} bokehScale={1.5} /> : <></>}
        {high ? <Noise opacity={0.025} /> : <></>}
        <Vignette eskil={false} offset={0.22} darkness={0.75} />
      </EffectComposer>
    </>
  );
}

/** Calls onReady once a few frames have rendered, i.e. shaders are compiled and the first-frame jank is over. */
function ReadySignal({ onReady }: { onReady?: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 6) onReady?.();
  });
  return null;
}

export default function HeroScene({ quality, scroll, visible, eventSource, onReady }: {
  quality: Quality;
  scroll: React.RefObject<number>;
  visible: boolean;
  eventSource?: React.RefObject<HTMLElement | null>;
  onReady?: () => void;
}) {
  const [degraded, setDegraded] = useState(false);
  // Render at the screen's real pixel density (capped) so the scene is crisp on retina displays.
  const [maxDpr] = useState(() =>
    Math.min(typeof window === "undefined" ? 1 : window.devicePixelRatio || 1, quality === "high" ? 1.5 : 1.25),
  );
  const [dpr, setDpr] = useState<number>(maxDpr);
  // The first seconds are always janky (shader compile, texture upload). Judging performance then
  // would permanently drop the hero to low resolution, which reads as a blurry intro.
  const [mountedAt] = useState(() => performance.now());
  const warmingUp = () => performance.now() - mountedAt < 4000;
  return (
    <Canvas
      shadows
      frameloop={visible ? "always" : "never"}
      dpr={dpr}
      camera={{ position: [0, 0, 8.5], fov: 40, near: 0.1, far: 40 }}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
      eventSource={eventSource as React.RefObject<HTMLElement> | undefined}
      eventPrefix={eventSource ? "client" : "offset"}
    >
      <PerformanceMonitor
        flipflops={3}
        onIncline={() => {
          setDegraded(false);
          setDpr(maxDpr);
        }}
        onDecline={() => {
          if (warmingUp()) return;
          setDegraded(true);
          setDpr(Math.max(1, maxDpr * 0.75));
        }}
        onFallback={() => {
          setDegraded(true);
          setDpr(1);
        }}
      >
        <Scene quality={quality} scroll={scroll} degraded={degraded} />
        <Preload all />
        <ReadySignal onReady={onReady} />
      </PerformanceMonitor>
    </Canvas>
  );
}
