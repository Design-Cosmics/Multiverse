"use client";

import { Environment, Lightformer } from "@react-three/drei";

/** Shared studio lighting: a red/white light-former environment for chrome and glass, plus a key light for shadows. */
export function Studio({ shadows = true }: { shadows?: boolean }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <spotLight position={[3, 6, 5]} angle={0.45} penumbra={1} intensity={70} castShadow={shadows} shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-4, -1, 3]} color="#ff3b47" intensity={10} distance={10} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, -6]} scale={[12, 1.2, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffffff" position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 1, 1]} />
        <Lightformer form="rect" intensity={1.8} color="#ff4a55" position={[6, -1, 1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="ring" intensity={2.2} color="#d4202e" position={[0, -4, 3]} scale={3} />
      </Environment>
    </>
  );
}
