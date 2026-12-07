"use client";

import { extend, useFrame, useThree, type ThreeElement } from "@react-three/fiber";
import { shaderMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* Hologram: fresnel rim + moving scanlines + flicker, optional UI map */
/* ------------------------------------------------------------------ */
export const HoloMaterial = shaderMaterial(
  { uTime: 0, uColor: new THREE.Color("#ff4a55"), uOpacity: 1, uMap: null as THREE.Texture | null, uUseMap: 0 },
  /* glsl */ `
    varying vec3 vNormal; varying vec3 vView; varying vec2 vUv; varying float vY;
    void main() {
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vY = wp.y;
      vNormal = normalize(normalMatrix * normal);
      vec4 mv = viewMatrix * wp;
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,
  /* glsl */ `
    uniform float uTime; uniform vec3 uColor; uniform float uOpacity; uniform sampler2D uMap; uniform float uUseMap;
    varying vec3 vNormal; varying vec3 vView; varying vec2 vUv; varying float vY;
    void main() {
      float fres = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.0);
      float scan = smoothstep(0.4, 1.0, sin(vY * 70.0 - uTime * 5.0) * 0.5 + 0.5);
      float flicker = 0.92 + 0.08 * sin(uTime * 23.0);
      vec4 tex = uUseMap > 0.5 ? texture2D(uMap, vUv) : vec4(0.0);
      vec3 col = uColor * (fres * 1.6 + scan * 0.22 + 0.08) + tex.rgb * tex.a * 1.1;
      float a = (fres * 0.9 + scan * 0.18 + 0.06 + tex.a * 0.85) * uOpacity * flicker;
      gl_FragColor = vec4(col, a);
    }`,
);

/* ------------------------------------------------------------------ */
/* Energy core: animated pseudo-noise with a white-hot centre          */
/* ------------------------------------------------------------------ */
export const EnergyMaterial = shaderMaterial(
  { uTime: 0, uColor: new THREE.Color("#d4202e"), uHot: new THREE.Color("#ffd9db") },
  /* glsl */ `
    varying vec3 vNormal; varying vec3 vView; varying vec3 vPos;
    void main() {
      vPos = position;
      vNormal = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,
  /* glsl */ `
    uniform float uTime; uniform vec3 uColor; uniform vec3 uHot;
    varying vec3 vNormal; varying vec3 vView; varying vec3 vPos;
    float n3(vec3 p) { return sin(p.x * 3.1 + uTime) * sin(p.y * 2.7 - uTime * 1.3) * sin(p.z * 3.4 + uTime * 0.7); }
    void main() {
      float n = n3(vPos * 2.0) * 0.5 + n3(vPos * 4.3 + 1.7) * 0.25;
      float facing = abs(dot(normalize(vNormal), normalize(vView)));
      vec3 col = mix(uColor * 0.8, uHot, smoothstep(0.55, 1.0, facing) * 0.85 + n * 0.25);
      col += uColor * pow(1.0 - facing, 3.0) * 1.5;
      gl_FragColor = vec4(col * (1.05 + n * 0.3), 1.0);
    }`,
);

/* ------------------------------------------------------------------ */
/* Particles: swirl around the Y axis and scatter away from the cursor */
/* ------------------------------------------------------------------ */
export const ParticleMaterial = shaderMaterial(
  { uTime: 0, uMouse: new THREE.Vector3(99, 99, 99), uSize: 26, uPixelRatio: 1, uColorA: new THREE.Color("#ffffff"), uColorB: new THREE.Color("#ff4a55"), uScroll: 0 },
  /* glsl */ `
    uniform float uTime; uniform vec3 uMouse; uniform float uSize; uniform float uPixelRatio; uniform float uScroll;
    attribute float aRandom;
    varying float vRandom; varying float vNear;
    void main() {
      vec3 p = position;
      float ang = uTime * (0.03 + aRandom * 0.05) + uScroll * 1.5 * (aRandom - 0.3);
      float c = cos(ang), s = sin(ang);
      p.xz = mat2(c, -s, s, c) * p.xz;
      p.y += sin(uTime * 0.6 + aRandom * 12.0) * 0.12;
      vec3 wp = (modelMatrix * vec4(p, 1.0)).xyz;
      vec3 d = wp - uMouse;
      float dist = length(d);
      float push = smoothstep(1.6, 0.0, dist);
      wp += normalize(d + 0.0001) * push * 0.9;
      vNear = push;
      vRandom = aRandom;
      vec4 mv = viewMatrix * vec4(wp, 1.0);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = uSize * uPixelRatio * (0.35 + aRandom) / -mv.z;
    }`,
  /* glsl */ `
    uniform vec3 uColorA; uniform vec3 uColorB;
    varying float vRandom; varying float vNear;
    void main() {
      float d = length(gl_PointCoord - 0.5);
      float a = smoothstep(0.5, 0.0, d);
      vec3 col = mix(uColorA, uColorB, step(0.55, vRandom) + vNear);
      gl_FragColor = vec4(col, a * (0.55 + vNear * 0.45));
    }`,
);

extend({ HoloMaterial, EnergyMaterial, ParticleMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    holoMaterial: ThreeElement<typeof HoloMaterial>;
    energyMaterial: ThreeElement<typeof EnergyMaterial>;
    particleMaterial: ThreeElement<typeof ParticleMaterial>;
  }
}

type Uniformed = THREE.ShaderMaterial & { uTime: number };

/** Advances `uTime` on any of the materials above. */
export function useShaderTime() {
  const ref = useRef<Uniformed>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.uTime += dt;
  });
  return ref;
}

/** Interactive particle field. `mouse` is a world-space point the particles avoid. */
export function ParticleField({
  count = 1200, radius = 7, mouse, scroll, size = 26, colorB = "#ff4a55",
}: {
  count?: number;
  radius?: number;
  mouse?: React.RefObject<THREE.Vector3>;
  scroll?: React.RefObject<number>;
  size?: number;
  colorB?: string;
}) {
  const mat = useRef<THREE.ShaderMaterial & { uTime: number; uMouse: THREE.Vector3; uPixelRatio: number; uScroll: number }>(null);
  const dpr = useThree((s) => s.viewport.dpr);
  const geo = useMemo(() => {
    let seed = 1337;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const pos = new Float32Array(count * 3);
    const rnd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = radius * Math.cbrt(rand()) + 1.2;
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.55;
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 1.5;
      rnd[i] = rand();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aRandom", new THREE.BufferAttribute(rnd, 1));
    return g;
  }, [count, radius]);
  useFrame((_, dt) => {
    const m = mat.current;
    if (!m) return;
    m.uTime += dt;
    m.uPixelRatio = dpr;
    if (mouse?.current) m.uMouse.lerp(mouse.current, 0.2);
    if (scroll) m.uScroll = scroll.current ?? 0;
  });
  return (
    <points geometry={geo} frustumCulled={false}>
      <particleMaterial ref={mat} transparent depthWrite={false} blending={THREE.AdditiveBlending} uSize={size} uColorB={new THREE.Color(colorB)} />
    </points>
  );
}
