"use client";

import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Edges, RoundedBox } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

export const RED = new THREE.Color("#d4202e");
export const RED_HOT = new THREE.Color("#ff4a55");

/** Deterministic PRNG so scenes are identical on every render (and lint-pure). */
export function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function radialTexture(inner: string, outer: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, inner);
  grd.addColorStop(1, outer);
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function glyphTexture(glyph: string) {
  const s = 256;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, s, s);
  g.beginPath();
  g.arc(s / 2, s / 2, 70, 0, Math.PI * 2);
  g.strokeStyle = "#ff4a55";
  g.lineWidth = 6;
  g.stroke();
  g.fillStyle = "#ffffff";
  g.font = "600 52px ui-monospace, Menlo, monospace";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(glyph, s / 2, s / 2 + 3);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** A dashboard-like UI drawn to canvas, shown on the floating glass screen. */
function screenTexture() {
  const w = 1024;
  const h = 720;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, w, h);
  const card = (x: number, y: number, cw: number, ch: number, a = 0.07) => {
    g.fillStyle = `rgba(255,255,255,${a})`;
    g.beginPath();
    g.roundRect(x, y, cw, ch, 18);
    g.fill();
  };
  // chrome
  [0, 1, 2].forEach((i) => {
    g.fillStyle = "rgba(255,255,255,0.35)";
    g.beginPath();
    g.arc(46 + i * 26, 44, 8, 0, Math.PI * 2);
    g.fill();
  });
  card(40, 80, 220, 600, 0.05);
  [0, 1, 2, 3, 4, 5].forEach((i) => card(60, 110 + i * 56, 180, 34, i === 1 ? 0.18 : 0.06));
  // KPI cards
  [0, 1, 2].forEach((i) => {
    card(290 + i * 236, 80, 216, 120, i === 0 ? 0.12 : 0.06);
    g.fillStyle = i === 0 ? "#ff4a55" : "rgba(255,255,255,0.85)";
    g.font = "600 44px ui-sans-serif, system-ui";
    g.fillText(["+71%", "2.4s", "96%"][i], 312 + i * 236, 160);
  });
  // chart
  card(290, 224, 688, 300, 0.05);
  g.strokeStyle = "#ff4a55";
  g.lineWidth = 6;
  g.lineJoin = "round";
  g.beginPath();
  [470, 430, 450, 380, 400, 330, 300, 270].forEach((y, i) => (i ? g.lineTo(320 + i * 90, y) : g.moveTo(320, y)));
  g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.3)";
  g.lineWidth = 3;
  g.beginPath();
  [490, 480, 470, 455, 460, 430, 420, 410].forEach((y, i) => (i ? g.lineTo(320 + i * 90, y) : g.moveTo(320, y)));
  g.stroke();
  // rows
  [0, 1].forEach((i) => card(290 + i * 350, 548, 338, 132, 0.06));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function Beams({ count = 14, opacity = 0.28, z = -3 }: { count?: number; opacity?: number; z?: number }) {
  const group = useRef<THREE.Group>(null);
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 16;
    c.height = 256;
    const g = c.getContext("2d")!;
    const grd = g.createLinearGradient(0, 0, 0, 256);
    grd.addColorStop(0, "rgba(200,30,44,0)");
    grd.addColorStop(0.75, "rgba(200,30,44,0.35)");
    grd.addColorStop(1, "rgba(240,120,128,0.7)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 16, 256);
    return new THREE.CanvasTexture(c);
  }, []);
  const beams = useMemo(() => {
    const rand = seeded(11);
    return Array.from({ length: count }, (_, i) => ({
      angle: (i / count) * Math.PI * 2 + rand() * 0.3,
      len: 7 + rand() * 6,
      w: 0.08 + rand() * 0.35,
    }));
  }, [count]);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.z += dt * 0.03;
  });
  return (
    <group ref={group} position={[0, 0, z]}>
      {beams.map((b, i) => (
        <group key={i} rotation={[0, 0, b.angle]}>
          <mesh position={[0, b.len / 2, 0]}>
            <planeGeometry args={[b.w, b.len]} />
            <meshBasicMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={opacity} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Constellation({ count = 160, spread = 1, seed = 42 }: { count?: number; spread?: number; seed?: number }) {
  const ref = useRef<THREE.Group>(null);
  const nodes = useRef<THREE.Points>(null);
  const { points, lines } = useMemo(() => {
    const rand = seeded(seed);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const r = (4 + rand() * 5) * spread;
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      pts.push(new THREE.Vector3(r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th) * 0.7, r * Math.cos(ph) - 2));
    }
    const seg: number[] = [];
    pts.forEach((a, i) => {
      let links = 0;
      for (let j = i + 1; j < pts.length && links < 2; j++) {
        if (a.distanceTo(pts[j]) < 1.9 * spread) {
          seg.push(a.x, a.y, a.z, pts[j].x, pts[j].y, pts[j].z);
          links++;
        }
      }
    });
    const pGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    return { points: pGeo, lines: lGeo };
  }, [count, spread, seed]);
  const dot = useMemo(() => radialTexture("rgba(255,255,255,1)", "rgba(255,255,255,0)"), []);
  useFrame(({ clock }, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.02;
    const m = nodes.current?.material as THREE.PointsMaterial | undefined;
    if (m) m.size = 0.13 + Math.sin(clock.getElapsedTime() * 1.6) * 0.025;
  });
  return (
    <group ref={ref}>
      <points ref={nodes} geometry={points}>
        <pointsMaterial map={dot} size={0.13} transparent depthWrite={false} blending={THREE.AdditiveBlending} color="#f0b8bc" toneMapped={false} />
      </points>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#a8323b" transparent opacity={0.18} />
      </lineSegments>
    </group>
  );
}

/** Shared pointer position projected onto a plane in front of the camera — the "fingertip". */
export function usePointerWorld(z = 1.2) {
  const target = useRef(new THREE.Vector3(0, 0, z));
  const { camera, pointer } = useThree();
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    tmp.set(pointer.x, pointer.y, 0.5).unproject(camera);
    const dir = tmp.sub(camera.position).normalize();
    const dist = (z - camera.position.z) / dir.z;
    target.current.copy(camera.position).add(dir.multiplyScalar(dist));
  });
  return target;
}

/** Glowing fingertip light that follows the cursor; tiles react to it. */
export function TouchLight({ target }: { target: React.RefObject<THREE.Vector3> }) {
  const group = useRef<THREE.Group>(null);
  const halo = useMemo(() => radialTexture("rgba(255,120,128,0.9)", "rgba(212,32,46,0)"), []);
  // Only devices with a real cursor get the fingertip; on touch screens it would sit in the middle.
  const [hasCursor] = useState(() => window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  useFrame(() => {
    if (group.current) group.current.position.lerp(target.current, 0.18);
  });
  if (!hasCursor) return null;
  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[0.05, 24, 24]} />
        <meshBasicMaterial color="#ffe2e4" toneMapped={false} />
      </mesh>
      <sprite scale={[0.6, 0.6, 1]}>
        <spriteMaterial map={halo} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.45} />
      </sprite>
      <pointLight color="#ff4a55" intensity={4} distance={3.5} />
    </group>
  );
}

export type TileSpec = { slug: string; glyph: string };

/** Glass app tile. Floats, glows and moves aside when the fingertip comes close. */
export function GlassTile({
  spec, home, index, fingertip, hovered, onHover, onSelect, size = 0.95,
}: {
  spec: TileSpec;
  home: THREE.Vector3;
  index: number;
  fingertip?: React.RefObject<THREE.Vector3>;
  hovered?: boolean;
  onHover?: (slug: string | null) => void;
  onSelect?: (slug: string) => void;
  size?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshPhysicalMaterial>(null);
  const map = useMemo(() => glyphTexture(spec.glyph), [spec.glyph]);
  const offset = useMemo(() => new THREE.Vector3(), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }) => {
    const g = ref.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    // float
    tmp.set(home.x + Math.sin(t * 0.6 + index) * 0.12, home.y + Math.sin(t * 0.9 + index * 1.7) * 0.18, home.z);
    // push away from fingertip
    let near = 0;
    if (fingertip) {
      const d = tmp.distanceTo(fingertip.current);
      near = Math.max(0, 1 - d / 1.6);
      offset.copy(tmp).sub(fingertip.current).setZ(0).normalize().multiplyScalar(near * 0.55);
    }
    g.position.lerp(tmp.add(offset), 0.12);
    g.rotation.y = Math.sin(t * 0.5 + index) * 0.35 + (fingertip ? fingertip.current.x * -0.08 : 0);
    g.rotation.x = Math.sin(t * 0.4 + index) * 0.2;
    const s = hovered ? 1.25 : 1 + near * 0.15;
    g.scale.lerp(tmp.set(s, s, s), 0.15);
    if (mat.current) mat.current.emissiveIntensity = THREE.MathUtils.lerp(mat.current.emissiveIntensity, hovered ? 0.9 : 0.06 + near * 0.8, 0.15);
  });
  return (
    <group
      ref={ref}
      position={home}
      onPointerOver={onHover ? (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); onHover(spec.slug); document.body.style.cursor = "pointer"; } : undefined}
      onPointerOut={onHover ? () => { onHover(null); document.body.style.cursor = ""; } : undefined}
      onClick={onSelect ? (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelect(spec.slug); } : undefined}
    >
      <RoundedBox args={[size, size, 0.14]} radius={0.16} smoothness={4}>
        <meshPhysicalMaterial
          ref={mat}
          color="#1a0a0d"
          metalness={0.3}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.08}
          emissive={RED}
          emissiveIntensity={0.06}
          transparent
          opacity={0.92}
        />
        <Edges color="#ff4a55" threshold={20} />
      </RoundedBox>
      <mesh position={[0, 0, 0.075]}>
        <planeGeometry args={[size * 0.82, size * 0.82]} />
        <meshBasicMaterial map={map} transparent toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.075]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[size * 0.82, size * 0.82]} />
        <meshBasicMaterial map={map} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Large floating glass screen with a glowing frame and dashboard UI. */
export function GlassScreen({ position = [0, 0, 0] as [number, number, number], fingertip }: { position?: [number, number, number]; fingertip?: React.RefObject<THREE.Vector3> }) {
  const ref = useRef<THREE.Group>(null);
  const ui = useMemo(() => screenTexture(), []);
  const glow = useMemo(() => radialTexture("rgba(212,32,46,0.75)", "rgba(212,32,46,0)"), []);
  useFrame(({ clock }) => {
    const g = ref.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    const fx = fingertip ? fingertip.current.x * 0.06 : 0;
    const fy = fingertip ? fingertip.current.y * 0.05 : 0;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, -0.32 + fx, 0.05);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.06 - fy, 0.05);
    g.position.y = position[1] + Math.sin(t * 0.7) * 0.08;
  });
  return (
    <group ref={ref} position={position}>
      <sprite position={[0, 0, -0.6]} scale={[5.5, 4.2, 1]}>
        <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.55} />
      </sprite>
      <RoundedBox args={[2.9, 2.05, 0.06]} radius={0.12} smoothness={4}>
        <meshPhysicalMaterial color="#1c0b0e" metalness={0.1} roughness={0.12} transmission={0.6} thickness={0.4} clearcoat={1} transparent opacity={0.85} />
        <Edges color="#ff6b74" threshold={20} />
      </RoundedBox>
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={[2.7, 1.9]} />
        <meshBasicMaterial map={ui} transparent toneMapped={false} opacity={0.95} />
      </mesh>
    </group>
  );
}

export function Core({ position = [0, 0, 0] as [number, number, number], scale = 1 }: { position?: [number, number, number]; scale?: number }) {
  const wire = useRef<THREE.Mesh>(null);
  const glow = useMemo(() => radialTexture("rgba(200,30,44,0.9)", "rgba(212,32,46,0)"), []);
  useFrame((_, dt) => {
    if (wire.current) {
      wire.current.rotation.y += dt * 0.15;
      wire.current.rotation.x += dt * 0.05;
    }
  });
  return (
    <group position={position} scale={scale}>
      <mesh>
        <icosahedronGeometry args={[0.55, 5]} />
        <meshPhysicalMaterial color="#2a0306" emissive={RED} emissiveIntensity={0.7} roughness={0.2} metalness={0.4} clearcoat={1} />
      </mesh>
      <mesh ref={wire}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial color="#b3303a" wireframe transparent opacity={0.3} />
      </mesh>
      <sprite scale={[3.6, 3.6, 1]}>
        <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.4} />
      </sprite>
    </group>
  );
}
