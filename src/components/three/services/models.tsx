"use client";

import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { CategorySlug } from "@/lib/services/types";
import { useShaderTime } from "../core/shaders";
import { analyticsTexture, appTexture, browserTexture, dashboardTexture } from "../core/textures";
import { seeded } from "../parts";

/**
 * One self-contained 3D model per service category. Each fits roughly a 5 × 3.5 box around the origin,
 * so the same component can sit in a page header stage or along the home page scroll journey.
 * Everything is procedural: primitives, canvas textures and small shaders. No model files to download.
 */

const CHROME = { color: "#e4e4ea", metalness: 1, roughness: 0.14 } as const;
const DARK_METAL = { color: "#1a0d10", metalness: 0.85, roughness: 0.3 } as const;
const HOT = "#ff3b47";

type ModelProps = { hover?: boolean };

/* ---------------------------------------------------------------- */
/* Shared bits                                                       */
/* ---------------------------------------------------------------- */

/** Thin device-like slab with a glowing UI screen on its front. */
function Screen({ tex, w, h, depth = 0.06, bezel = 0.05, radius = 0.04 }: { tex: THREE.Texture; w: number; h: number; depth?: number; bezel?: number; radius?: number }) {
  return (
    <group>
      <RoundedBox args={[w + bezel * 2, h + bezel * 2, depth]} radius={radius} smoothness={3} castShadow>
        <meshStandardMaterial {...DARK_METAL} />
      </RoundedBox>
      <mesh position={[0, 0, depth / 2 + 0.002]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

function HoloCard({ w = 0.8, h = 0.5, tex }: { w?: number; h?: number; tex?: THREE.Texture }) {
  const mat = useShaderTime();
  return (
    <mesh>
      <planeGeometry args={[w, h]} />
      <holoMaterial ref={mat} uMap={tex ?? null} uUseMap={tex ? 1 : 0} transparent depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} toneMapped={false} uOpacity={0.8} />
    </mesh>
  );
}

/** Smoothly approaches a target each frame; returns the ref holding the current value. */
function useSpring(target: number, speed = 0.08) {
  const v = useRef(target);
  useFrame(() => {
    v.current += (target - v.current) * speed;
  });
  return v;
}

/* ---------------------------------------------------------------- */
/* AI — neural network around a glowing core                        */
/* ---------------------------------------------------------------- */

function AIModel({ hover }: ModelProps) {
  const NODES = 46;
  const PULSES = 36;
  const { nodes, edges, edgeGeo } = useMemo(() => {
    const rand = seeded(7);
    const pts: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < NODES; i++) {
      const y = 1 - (i / (NODES - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      const rad = 1.45 + rand() * 0.45;
      pts.push(new THREE.Vector3(Math.cos(th) * r * rad * 1.25, y * rad * 0.95, Math.sin(th) * r * rad));
    }
    const e: [number, number][] = [];
    pts.forEach((a, i) => {
      const near = pts
        .map((b, j) => ({ j, d: a.distanceTo(b) }))
        .filter((x) => x.j > i)
        .sort((x, y) => x.d - y.d)
        .slice(0, 3);
      near.forEach((n) => e.push([i, n.j]));
    });
    // A few spokes into the core
    for (let i = 0; i < NODES; i += 5) e.push([i, -1]);
    const seg: number[] = [];
    e.forEach(([a, b]) => {
      const pa = pts[a];
      const pb = b < 0 ? new THREE.Vector3() : pts[b];
      seg.push(pa.x, pa.y, pa.z, pb.x, pb.y, pb.z);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    return { nodes: pts, edges: e, edgeGeo: g };
  }, []);

  const nodeMesh = useRef<THREE.InstancedMesh>(null);
  const pulseMesh = useRef<THREE.InstancedMesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const group = useRef<THREE.Group>(null);
  const core = useShaderTime();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pulses = useMemo(() => Array.from({ length: PULSES }, (_, i) => ({ edge: (i * 7) % edges.length, t: (i / PULSES) % 1, speed: 0.35 + ((i * 37) % 10) / 20 })), [edges.length]);
  const energy = useSpring(hover ? 1 : 0);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const origin = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }, dt) => {
    const t = clock.getElapsedTime();
    if (group.current) group.current.rotation.y += dt * (0.12 + energy.current * 0.25);
    if (shell.current) {
      shell.current.rotation.x += dt * 0.2;
      shell.current.rotation.y -= dt * 0.15;
    }
    if (nodeMesh.current) {
      nodes.forEach((p, i) => {
        dummy.position.copy(p);
        dummy.scale.setScalar(1 + Math.sin(t * 2 + i) * 0.25 + energy.current * 0.4);
        dummy.updateMatrix();
        nodeMesh.current!.setMatrixAt(i, dummy.matrix);
      });
      nodeMesh.current.instanceMatrix.needsUpdate = true;
    }
    if (pulseMesh.current) {
      pulses.forEach((p, i) => {
        p.t += dt * p.speed * (1 + energy.current * 1.5);
        if (p.t > 1) {
          p.t = 0;
          p.edge = (p.edge + 11 + i) % edges.length;
        }
        const [a, b] = edges[p.edge];
        tmp.copy(nodes[a]).lerp(b < 0 ? origin : nodes[b], p.t);
        dummy.position.copy(tmp);
        dummy.scale.setScalar(Math.sin(p.t * Math.PI));
        dummy.updateMatrix();
        pulseMesh.current!.setMatrixAt(i, dummy.matrix);
      });
      pulseMesh.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[0.5, 48, 48]} />
        <energyMaterial ref={core} toneMapped={false} />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[0.82, 1]} />
        <meshBasicMaterial color="#ff8088" wireframe transparent opacity={0.35} toneMapped={false} />
      </mesh>
      <lineSegments geometry={edgeGeo}>
        <lineBasicMaterial color="#c0303b" transparent opacity={0.4} />
      </lineSegments>
      <instancedMesh ref={nodeMesh} args={[undefined, undefined, NODES]} castShadow>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshStandardMaterial {...CHROME} emissive="#ffffff" emissiveIntensity={0.25} />
      </instancedMesh>
      <instancedMesh ref={pulseMesh} args={[undefined, undefined, PULSES]}>
        <sphereGeometry args={[0.035, 10, 10]} />
        <meshBasicMaterial color={HOT} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/* ---------------------------------------------------------------- */
/* SaaS — floating, stacked dashboards                              */
/* ---------------------------------------------------------------- */

function SaaSModel({ hover }: ModelProps) {
  const texes = useMemo(() => [dashboardTexture(1), dashboardTexture(0), dashboardTexture(2)], []);
  const spread = useSpring(hover ? 1 : 0);
  const refs = [useRef<THREE.Group>(null), useRef<THREE.Group>(null), useRef<THREE.Group>(null)];
  const base: [number, number, number][] = [[-0.55, 0.55, -0.9], [0, 0, 0], [0.55, -0.55, 0.9]];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.forEach((r, i) => {
      if (!r.current) return;
      const s = 1 + spread.current * 0.6;
      r.current.position.set(base[i][0] * s, base[i][1] * s + Math.sin(t * 0.9 + i) * 0.06, base[i][2] * s);
    });
  });
  return (
    <group rotation={[0.12, -0.45, 0.02]}>
      {texes.map((tex, i) => (
        <group key={i} ref={refs[i]}>
          <Screen tex={tex} w={2.4} h={1.5} />
        </group>
      ))}
      <Float speed={2} floatIntensity={0.6} rotationIntensity={0.3}>
        <group position={[1.75, 0.95, 1.3]}>
          <HoloCard w={0.9} h={0.55} />
        </group>
      </Float>
      <Float speed={1.6} floatIntensity={0.5} rotationIntensity={0.3}>
        <group position={[-1.8, -0.9, 1.1]}>
          <HoloCard w={0.7} h={0.45} />
        </group>
      </Float>
    </group>
  );
}

/* ---------------------------------------------------------------- */
/* Web — 3D browser windows + a chrome cursor                        */
/* ---------------------------------------------------------------- */

function Cursor() {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(0, -0.62);
    s.lineTo(0.15, -0.48);
    s.lineTo(0.27, -0.74);
    s.lineTo(0.37, -0.69);
    s.lineTo(0.25, -0.44);
    s.lineTo(0.45, -0.44);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 });
  }, []);
  return (
    <mesh geometry={geo} castShadow>
      <meshStandardMaterial {...CHROME} roughness={0.08} />
    </mesh>
  );
}

function WebModel({ hover }: ModelProps) {
  const texes = useMemo(() => [browserTexture(1), browserTexture(0), browserTexture(2)], []);
  const fan = useSpring(hover ? 1 : 0);
  const refs = [useRef<THREE.Group>(null), useRef<THREE.Group>(null), useRef<THREE.Group>(null)];
  const cursor = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.forEach((r, i) => {
      if (!r.current) return;
      const side = i - 1;
      const f = 1 + fan.current * 0.35;
      r.current.position.set(side * 1.55 * f, Math.sin(t * 0.8 + i * 1.3) * 0.07, -Math.abs(side) * 0.7 * f);
      r.current.rotation.y = -side * (0.55 + fan.current * 0.12);
    });
    if (cursor.current) {
      cursor.current.position.set(0.55 + Math.sin(t * 0.7) * 0.5, -0.2 + Math.cos(t * 0.9) * 0.3, 0.75);
      cursor.current.rotation.set(0.2, -0.3 + Math.sin(t) * 0.1, 0.15);
    }
  });
  return (
    <group>
      {texes.map((tex, i) => (
        <group key={i} ref={refs[i]}>
          <Screen tex={tex} w={2.05} h={1.4} />
        </group>
      ))}
      <group ref={cursor}>
        <Cursor />
      </group>
    </group>
  );
}

/* ---------------------------------------------------------------- */
/* Mobile — floating smartphones with app UIs                       */
/* ---------------------------------------------------------------- */

export function Phone({ tex }: { tex: THREE.Texture }) {
  return (
    <group>
      <RoundedBox args={[0.98, 1.98, 0.1]} radius={0.12} smoothness={4} castShadow>
        <meshStandardMaterial {...CHROME} roughness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.92, 1.92, 0.104]} radius={0.1} smoothness={4}>
        <meshStandardMaterial color="#050203" metalness={0.4} roughness={0.2} />
      </RoundedBox>
      <mesh position={[0, 0, 0.054]}>
        <planeGeometry args={[0.86, 1.75]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

function MobileModel({ hover }: ModelProps) {
  const texes = useMemo(() => [appTexture(1), appTexture(0), appTexture(2)], []);
  const fan = useSpring(hover ? 1 : 0);
  const refs = [useRef<THREE.Group>(null), useRef<THREE.Group>(null), useRef<THREE.Group>(null)];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.forEach((r, i) => {
      if (!r.current) return;
      const side = i - 1;
      const f = 1 + fan.current * 0.4;
      r.current.position.set(side * 1.15 * f, Math.sin(t * 1.1 + i * 2) * 0.09 - Math.abs(side) * 0.15, -Math.abs(side) * 0.55);
      r.current.rotation.set(0.05, -side * 0.42, side * -0.06 * f);
    });
  });
  return (
    <group>
      {texes.map((tex, i) => (
        <group key={i} ref={refs[i]}>
          <Phone tex={tex} />
        </group>
      ))}
      <Float speed={2.2} floatIntensity={0.8}>
        <group position={[0.95, 1.05, 0.6]}>
          <HoloCard w={0.75} h={0.22} />
        </group>
      </Float>
      <Float speed={1.8} floatIntensity={0.7}>
        <mesh position={[-1.05, -0.95, 0.7]} castShadow>
          <torusGeometry args={[0.13, 0.045, 16, 48]} />
          <meshStandardMaterial color="#b3121f" emissive={HOT} emissiveIntensity={0.6} metalness={0.5} roughness={0.25} />
        </mesh>
      </Float>
    </group>
  );
}

/* ---------------------------------------------------------------- */
/* SEO — 3D analytics with a growth curve and a search lens         */
/* ---------------------------------------------------------------- */

function SEOModel({ hover }: ModelProps) {
  const HEIGHTS = [0.35, 0.55, 0.5, 0.8, 1.0, 1.35, 1.85];
  const bars = useRef<(THREE.Mesh | null)[]>([]);
  const grow = useSpring(hover ? 1.15 : 1, 0.06);
  const lens = useRef<THREE.Group>(null);
  const { curve, tube } = useMemo(() => {
    const pts = HEIGHTS.map((h, i) => new THREE.Vector3((i - 3) * 0.45, h + 0.25 - 0.9, 0));
    pts.push(new THREE.Vector3(1.75, 1.35, 0));
    const c = new THREE.CatmullRomCurve3(pts);
    return { curve: c, tube: new THREE.TubeGeometry(c, 120, 0.025, 10, false) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const tip = useMemo(() => curve.getPointAt(1), [curve]);
  const tipDir = useMemo(() => curve.getTangentAt(1), [curve]);
  const tipQuat = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tipDir), [tipDir]);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    bars.current.forEach((b, i) => {
      if (!b) return;
      const h = HEIGHTS[i] * grow.current * (0.92 + Math.sin(t * 1.3 + i * 0.7) * 0.08);
      b.scale.y = h;
      b.position.y = -0.9 + h / 2;
    });
    if (lens.current) {
      lens.current.position.set(-1.3 + Math.sin(t * 0.6) * 0.25, 0.95 + Math.sin(t * 1.1) * 0.08, 0.6);
      lens.current.rotation.set(0.2, 0.4 + Math.sin(t * 0.5) * 0.2, -0.5);
    }
  });
  const ana = useMemo(() => analyticsTexture("seo"), []);
  return (
    <group rotation={[0.18, -0.4, 0]}>
      <RoundedBox args={[3.6, 0.08, 1.4]} radius={0.04} position={[0, -0.95, 0]} receiveShadow>
        <meshStandardMaterial {...DARK_METAL} />
      </RoundedBox>
      {HEIGHTS.map((_, i) => (
        <mesh key={i} ref={(m) => { bars.current[i] = m; }} position={[(i - 3) * 0.45, 0, 0]} castShadow>
          <boxGeometry args={[0.28, 1, 0.28]} />
          {i === HEIGHTS.length - 1 ? (
            <meshStandardMaterial color="#d4202e" emissive="#d4202e" emissiveIntensity={0.7} metalness={0.4} roughness={0.3} />
          ) : (
            <meshStandardMaterial {...CHROME} roughness={0.22} />
          )}
        </mesh>
      ))}
      <mesh geometry={tube}>
        <meshBasicMaterial color={HOT} toneMapped={false} />
      </mesh>
      <mesh position={tip} quaternion={tipQuat}>
        <coneGeometry args={[0.08, 0.22, 24]} />
        <meshBasicMaterial color={HOT} toneMapped={false} />
      </mesh>
      <group ref={lens}>
        <mesh castShadow>
          <torusGeometry args={[0.32, 0.05, 20, 64]} />
          <meshStandardMaterial {...CHROME} />
        </mesh>
        <mesh>
          <circleGeometry args={[0.3, 48]} />
          <meshPhysicalMaterial color="#ffd5d8" transparent opacity={0.18} roughness={0} metalness={0} />
        </mesh>
        <mesh position={[0.32, -0.32, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
          <cylinderGeometry args={[0.045, 0.06, 0.45, 16]} />
          <meshStandardMaterial {...CHROME} />
        </mesh>
      </group>
      <Float speed={1.5} floatIntensity={0.5} rotationIntensity={0.2}>
        <group position={[0.9, 1.25, -0.6]}>
          <HoloCard w={1.3} h={0.75} tex={ana} />
        </group>
      </Float>
    </group>
  );
}

/* ---------------------------------------------------------------- */
/* Marketing — funnel, particles flowing through, a target           */
/* ---------------------------------------------------------------- */

function MarketingModel({ hover }: ModelProps) {
  const COUNT = 260;
  const flow = useSpring(hover ? 2.2 : 1);
  const points = useRef<THREE.Points>(null);
  const target = useRef<THREE.Group>(null);
  const seeds = useMemo(() => {
    const rand = seeded(19);
    return Array.from({ length: COUNT }, () => ({ a: rand() * Math.PI * 2, t: rand(), s: 0.12 + rand() * 0.18 }));
  }, []);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(COUNT * 3), 3));
    return g;
  }, []);
  const RINGS = [1.25, 1.02, 0.8, 0.6, 0.42, 0.28];
  useFrame(({ clock }, dt) => {
    if (!points.current) return;
    const pos = points.current.geometry.attributes.position as THREE.BufferAttribute;
    seeds.forEach((p, i) => {
      p.t += dt * p.s * flow.current;
      if (p.t > 1) p.t -= 1;
      const y = 1.25 - p.t * 2.6;
      const r = Math.max(0.05, THREE.MathUtils.lerp(1.3, 0.12, Math.min(1, p.t * 1.15)));
      const a = p.a + p.t * 6;
      pos.setXYZ(i, Math.cos(a) * r - 0.6, y, Math.sin(a) * r);
    });
    pos.needsUpdate = true;
    if (target.current) target.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.6) * 0.35 - 0.5;
  });
  const campaign = useMemo(() => analyticsTexture("campaign"), []);
  return (
    <group rotation={[0.1, 0, 0]}>
      <group position={[-0.6, 0, 0]}>
        {RINGS.map((r, i) => (
          <mesh key={i} position={[0, 1.05 - i * 0.38, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[r, i === RINGS.length - 1 ? 0.03 : 0.018, 16, 96]} />
            {i === RINGS.length - 1 ? <meshBasicMaterial color={HOT} toneMapped={false} /> : <meshStandardMaterial {...CHROME} />}
          </mesh>
        ))}
      </group>
      <points ref={points} geometry={geo}>
        <pointsMaterial size={0.045} color="#ff6b74" transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </points>
      <group ref={target} position={[1.45, 0.1, -0.2]}>
        {[0.75, 0.55, 0.35, 0.15].map((r, i) => (
          <mesh key={r} position={[0, 0, i * 0.03]}>
            <ringGeometry args={[r - 0.1, r, 64]} />
            <meshStandardMaterial color={i % 2 ? "#f2f2f4" : "#c01a27"} emissive={i % 2 ? "#000" : "#d4202e"} emissiveIntensity={0.35} metalness={0.3} roughness={0.35} side={THREE.DoubleSide} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.35]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.7, 12]} />
          <meshStandardMaterial {...CHROME} />
        </mesh>
      </group>
      <Float speed={1.4} floatIntensity={0.6} rotationIntensity={0.25}>
        <group position={[1.4, 1.25, 0.4]}>
          <HoloCard w={1.2} h={0.7} tex={campaign} />
        </group>
      </Float>
    </group>
  );
}

/* ---------------------------------------------------------------- */
/* Creative — extruded typography + geometric objects               */
/* ---------------------------------------------------------------- */

function CreativeModel({ hover }: ModelProps) {
  const letter = useMemo(() => {
    const s = new THREE.Shape();
    const pts: [number, number][] = [[0, 0], [0.32, 0], [0.32, 0.92], [0.8, 0.38], [1.28, 0.92], [1.28, 0], [1.6, 0], [1.6, 1.45], [1.3, 1.45], [0.8, 0.86], [0.3, 1.45], [0, 1.45]];
    pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.38, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.04, bevelSegments: 4 });
    g.center();
    return g;
  }, []);
  const pen = useMemo(() => {
    const c = new THREE.CubicBezierCurve3(new THREE.Vector3(-1.9, -0.9, 0.3), new THREE.Vector3(-1.2, 0.9, 0.6), new THREE.Vector3(1.2, -1.6, 0.4), new THREE.Vector3(2.0, 0.2, 0.2));
    return { c, geo: new THREE.TubeGeometry(c, 100, 0.012, 8, false) };
  }, []);
  const m = useRef<THREE.Mesh>(null);
  const spin = useSpring(hover ? 1 : 0);
  useFrame(({ clock }) => {
    if (m.current) m.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.45 + spin.current * Math.PI * 0.25;
  });
  return (
    <group>
      <mesh ref={m} geometry={letter} castShadow>
        <meshPhysicalMaterial color="#c4111f" metalness={0.35} roughness={0.18} clearcoat={1} clearcoatRoughness={0.05} emissive="#4a0308" />
      </mesh>
      <mesh geometry={pen.geo}>
        <meshBasicMaterial color="#ffb3b8" toneMapped={false} transparent opacity={0.8} />
      </mesh>
      {[pen.c.v0, pen.c.v3].map((p, i) => (
        <mesh key={i} position={p}>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      ))}
      <Float speed={1.6} rotationIntensity={1.4} floatIntensity={1.1}>
        <mesh position={[-1.65, 0.95, -0.3]} castShadow>
          <sphereGeometry args={[0.36, 48, 48]} />
          <meshStandardMaterial {...CHROME} roughness={0.05} />
        </mesh>
      </Float>
      <Float speed={1.3} rotationIntensity={1.6} floatIntensity={0.9}>
        <mesh position={[1.7, 0.95, -0.2]} castShadow>
          <torusGeometry args={[0.32, 0.13, 32, 64]} />
          <meshPhysicalMaterial color="#ffffff" transmission={0.9} thickness={0.6} roughness={0.05} ior={1.4} transparent />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={2} floatIntensity={1}>
        <mesh position={[1.55, -0.95, 0.5]} castShadow>
          <coneGeometry args={[0.28, 0.5, 4]} />
          <meshStandardMaterial {...CHROME} />
        </mesh>
      </Float>
      <Float speed={1.4} rotationIntensity={1} floatIntensity={0.8}>
        <mesh position={[-1.4, -1.0, 0.6]}>
          <dodecahedronGeometry args={[0.3, 0]} />
          <meshBasicMaterial color={HOT} wireframe toneMapped={false} />
        </mesh>
      </Float>
    </group>
  );
}

/* ---------------------------------------------------------------- */
/* Operations — workflow nodes, pipes, packets                       */
/* ---------------------------------------------------------------- */

function OpsModel({ hover }: ModelProps) {
  const NODES: [number, number, number][] = [[-2, 0.7, 0], [-2, -0.7, 0], [-0.7, 0, 0.3], [0.6, 0.75, 0], [0.6, -0.75, 0], [1.95, 0, 0.2]];
  const EDGES: [number, number][] = [[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5]];
  const curves = useMemo(
    () =>
      EDGES.map(([a, b]) => {
        const pa = new THREE.Vector3(...NODES[a]).add(new THREE.Vector3(0.38, 0, 0));
        const pb = new THREE.Vector3(...NODES[b]).add(new THREE.Vector3(-0.38, 0, 0));
        const mid = (pb.x - pa.x) / 2;
        return new THREE.CubicBezierCurve3(pa, new THREE.Vector3(pa.x + mid, pa.y, pa.z), new THREE.Vector3(pb.x - mid, pb.y, pb.z), pb);
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const tubes = useMemo(() => curves.map((c) => new THREE.TubeGeometry(c, 48, 0.014, 8, false)), [curves]);
  const packets = useRef<THREE.InstancedMesh>(null);
  const gear = useRef<THREE.Group>(null);
  const speed = useSpring(hover ? 2.4 : 1);
  const phase = useRef(0);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const PER = 3;
  useFrame((_, dt) => {
    phase.current += dt * 0.35 * speed.current;
    if (packets.current) {
      curves.forEach((c, i) => {
        for (let k = 0; k < PER; k++) {
          const t = (phase.current + k / PER + i * 0.13) % 1;
          dummy.position.copy(c.getPointAt(t));
          dummy.scale.setScalar(0.6 + Math.sin(t * Math.PI) * 0.6);
          dummy.updateMatrix();
          packets.current!.setMatrixAt(i * PER + k, dummy.matrix);
        }
      });
      packets.current.instanceMatrix.needsUpdate = true;
    }
    if (gear.current) gear.current.rotation.z -= dt * 0.8 * speed.current;
  });
  return (
    <group rotation={[0.2, -0.3, 0]}>
      {NODES.map((p, i) => (
        <group key={i} position={p}>
          <RoundedBox args={[0.76, 0.46, 0.18]} radius={0.07} smoothness={3} castShadow>
            <meshStandardMaterial {...(i === 2 ? CHROME : DARK_METAL)} />
          </RoundedBox>
          <mesh position={[-0.22, 0, 0.092]}>
            <circleGeometry args={[0.06, 24]} />
            <meshBasicMaterial color={i === 5 ? "#ffffff" : HOT} toneMapped={false} />
          </mesh>
          <mesh position={[0.08, 0.05, 0.092]}>
            <planeGeometry args={[0.32, 0.05]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.55} />
          </mesh>
          <mesh position={[0.03, -0.06, 0.092]}>
            <planeGeometry args={[0.22, 0.04]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.25} />
          </mesh>
        </group>
      ))}
      {tubes.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial color="#8c1a24" emissive="#5a0a12" metalness={0.6} roughness={0.35} />
        </mesh>
      ))}
      <instancedMesh ref={packets} args={[undefined, undefined, EDGES.length * PER]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshBasicMaterial color={HOT} toneMapped={false} />
      </instancedMesh>
      <group ref={gear} position={[-0.7, 0, -0.45]}>
        <mesh>
          <torusGeometry args={[0.55, 0.06, 12, 64]} />
          <meshStandardMaterial {...CHROME} />
        </mesh>
        {Array.from({ length: 12 }, (_, i) => (
          <mesh key={i} position={[Math.cos((i / 12) * Math.PI * 2) * 0.64, Math.sin((i / 12) * Math.PI * 2) * 0.64, 0]} rotation={[0, 0, (i / 12) * Math.PI * 2]}>
            <boxGeometry args={[0.12, 0.09, 0.1]} />
            <meshStandardMaterial {...CHROME} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------------------------------------------------------------- */

const MODELS: Record<CategorySlug, (p: ModelProps) => React.JSX.Element> = {
  "ai-solutions": AIModel,
  "saas-products": SaaSModel,
  "website-development": WebModel,
  "mobile-app-development": MobileModel,
  "seo-services": SEOModel,
  "digital-marketing": MarketingModel,
  "creative-branding": CreativeModel,
  operations: OpsModel,
};

/** A category model that tilts toward the pointer and reacts on hover. */
export function ServiceModel({ slug, interactive = true }: { slug: CategorySlug; interactive?: boolean }) {
  const Model = MODELS[slug];
  const [hover, setHover] = useState(false);
  return (
    <group
      onPointerOver={interactive ? (e) => { e.stopPropagation(); setHover(true); } : undefined}
      onPointerOut={interactive ? () => setHover(false) : undefined}
    >
      <Model hover={hover} />
    </group>
  );
}
