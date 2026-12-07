"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Constellation, GlassTile, TouchLight, usePointerWorld } from "./parts";

const TILES = [
  { slug: "ai", glyph: "AI", home: [-3.9, -1.6, 0.6] },
  { slug: "web", glyph: "</>", home: [-2.8, -2.6, 1.1] },
  { slug: "app", glyph: "APP", home: [-4.6, -2.9, 0.2] },
  { slug: "seo", glyph: "SEO", home: [4.3, 2.4, 0.4] },
  { slug: "ux", glyph: "UX", home: [3.4, 3.0, 1.0] },
  { slug: "ads", glyph: "ADS", home: [4.8, -2.6, 0.5] },
] as const;

function Scene() {
  const group = useRef<THREE.Group>(null);
  const { pointer, viewport } = useThree();
  const fingertip = usePointerWorld(1.2);
  const homes = useMemo(() => TILES.map((t) => new THREE.Vector3(...t.home)), []);
  const scale = Math.min(1, viewport.width / 11);
  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.12, 0.04);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.08, 0.04);
  });
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 6]} intensity={1} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={2} color="#ff5a64" position={[0, 3, -4]} scale={[8, 1, 1]} />
        <Lightformer form="rect" intensity={1} color="#ffffff" position={[-4, 1, 3]} scale={[2, 4, 1]} />
      </Environment>
      <group ref={group}>
        <Constellation count={viewport.width < 6 ? 110 : 240} spread={1.35} seed={7} />
        <group scale={scale}>
          {TILES.map((t, i) => (
            <GlassTile key={t.slug} spec={t} index={i} home={homes[i]} fingertip={fingertip} size={0.85} />
          ))}
        </group>
      </group>
      <TouchLight target={fingertip} />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.6} luminanceThreshold={0.3} mipmapBlur radius={0.7} />
        <Vignette eskil={false} offset={0.2} darkness={0.75} />
      </EffectComposer>
    </>
  );
}

/** Full-bleed constellation network with floating glass tiles; pointer acts as a glowing fingertip. */
export default function NetworkScene({ eventSource }: { eventSource: React.RefObject<HTMLElement | null> }) {
  const [visible, setVisible] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        eventSource={eventSource as React.RefObject<HTMLElement>}
        eventPrefix="client"
      >
        <Scene />
      </Canvas>
    </div>
  );
}
