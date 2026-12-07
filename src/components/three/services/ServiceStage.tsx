"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { PresentationControls } from "@react-three/drei/web";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useRef } from "react";
import * as THREE from "three";
import type { CategorySlug } from "@/lib/services/types";
import type { Quality } from "../core/quality";
import { ParticleField } from "../core/shaders";
import { usePointerWorld } from "../parts";
import { ServiceModel } from "./models";
import { Studio } from "./Studio";

function Tilt({ children }: { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  useFrame(() => {
    if (!g.current) return;
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, pointer.x * 0.3, 0.05);
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -pointer.y * 0.15, 0.05);
  });
  return <group ref={g}>{children}</group>;
}

function Scene({ slug, quality }: { slug: CategorySlug; quality: Quality }) {
  const { viewport } = useThree();
  const mouse = usePointerWorld(1);
  const scale = Math.min(1.12, viewport.width / 5.2);
  return (
    <>
      <Studio shadows={quality === "high"} />
      <ParticleField count={quality === "high" ? 500 : 200} radius={5} mouse={mouse} size={20} />
      <group scale={scale}>
        <PresentationControls global={false} cursor snap polar={[-0.3, 0.3]} azimuth={[-0.6, 0.6]} speed={1.4}>
          <Tilt>
            <ServiceModel slug={slug} />
          </Tilt>
        </PresentationControls>
        <ContactShadows position={[0, -1.75, 0]} opacity={0.7} scale={9} blur={2.4} far={4} resolution={256} frames={quality === "high" ? Infinity : 40} />
      </group>
      <EffectComposer multisampling={0} enableNormalPass={false}>
        <Bloom intensity={0.65} luminanceThreshold={0.4} luminanceSmoothing={0.2} mipmapBlur />
      </EffectComposer>
    </>
  );
}

export default function ServiceStage({ slug, quality, visible }: { slug: CategorySlug; quality: Quality; visible: boolean }) {
  return (
    <Canvas
      shadows={quality === "high"}
      frameloop={visible ? "always" : "never"}
      dpr={quality === "high" ? [1, 1.6] : [1, 1.25]}
      camera={{ position: [0, 0.3, 7], fov: 38 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
    >
      <Scene slug={slug} quality={quality} />
    </Canvas>
  );
}
