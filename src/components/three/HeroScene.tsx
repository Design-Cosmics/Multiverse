"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Beams, Constellation, Core, GlassScreen, GlassTile, TouchLight, usePointerWorld, type TileSpec } from "./parts";

export type Orb = TileSpec & { label: string };

/** Tile positions around the screen — a loose cluster, like apps hovering off a display. */
const HOMES: [number, number, number][] = [
  [-1.85, 1.25, 0.9],
  [-2.25, -0.2, 1.3],
  [-1.6, -1.45, 0.7],
  [0.2, -1.65, 1.2],
  [1.95, -1.2, 0.8],
  [2.3, 0.3, 1.3],
  [1.75, 1.5, 0.6],
  [0.1, 1.75, 1.1],
];

function Scene({ orbs, hovered, setHovered, onSelect }: {
  orbs: Orb[];
  hovered: string | null;
  setHovered: (s: string | null) => void;
  onSelect: (slug: string) => void;
}) {
  const rig = useRef<THREE.Group>(null);
  const { viewport, pointer } = useThree();
  const fingertip = usePointerWorld(1.4);
  const homes = useMemo(() => HOMES.map((h) => new THREE.Vector3(...h)), []);
  const scale = Math.min(0.95, viewport.width / 7.6);
  const shift = viewport.width > 6 ? 0.45 : 0;

  useFrame(() => {
    if (!rig.current) return;
    rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, pointer.x * 0.18, 0.04);
    rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, -pointer.y * 0.1, 0.04);
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 6]} intensity={1.1} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2} color="#ff5a64" position={[0, 3, -4]} scale={[8, 1, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#ffffff" position={[-4, 1, 3]} scale={[2, 4, 1]} />
        <Lightformer form="ring" intensity={1.5} color="#d4202e" position={[3, -2, 2]} scale={2} />
      </Environment>

      <Beams opacity={0.14} />
      <Constellation count={viewport.width < 5 ? 90 : 170} />
      <group ref={rig} scale={scale} position={[shift, 0, 0]}>
        <Core position={[0.2, 0.15, -1.4]} />
        <GlassScreen position={[0, 0, 0]} fingertip={fingertip} />
        {orbs.map((o, i) => (
          <GlassTile
            key={o.slug}
            spec={o}
            index={i}
            home={homes[i % homes.length]}
            fingertip={fingertip}
            hovered={hovered === o.slug}
            onHover={setHovered}
            onSelect={onSelect}
            size={0.8}
          />
        ))}
      </group>
      <TouchLight target={fingertip} />

      <EffectComposer multisampling={0}>
        <Bloom intensity={0.6} luminanceThreshold={0.3} luminanceSmoothing={0.3} mipmapBlur radius={0.7} />
        <Vignette eskil={false} offset={0.25} darkness={0.7} />
      </EffectComposer>
    </>
  );
}

export default function HeroScene({ orbs, onHover, onSelect, eventSource }: {
  orbs: Orb[];
  /** Element that drives pointer tracking (defaults to the canvas). */
  eventSource?: React.RefObject<HTMLElement | null>;
  onHover?: (slug: string | null) => void;
  onSelect: (slug: string) => void;
}) {
  const [hovered, setHoveredState] = useState<string | null>(null);
  const [visible, setVisible] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  const setHovered = (s: string | null) => {
    setHoveredState(s);
    onHover?.(s);
  };

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 8], fov: 42 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        eventSource={eventSource as React.RefObject<HTMLElement> | undefined}
        eventPrefix={eventSource ? "client" : "offset"}
      >
        <Scene orbs={orbs} hovered={hovered} setHovered={setHovered} onSelect={onSelect} />
      </Canvas>
    </div>
  );
}
