"use client";

import * as THREE from "three";

/**
 * Procedural UI textures drawn to canvas — crisp, tiny to ship (no image assets), cached per key.
 */
const cache = new Map<string, THREE.CanvasTexture>();

const RED = "#ff4a55";
const RED_DEEP = "#a3141f";

type Ctx = CanvasRenderingContext2D;

function make(key: string, w: number, h: number, draw: (g: Ctx, w: number, h: number) => void) {
  const hit = cache.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  cache.set(key, t);
  return t;
}

const box = (g: Ctx, x: number, y: number, w: number, h: number, fill: string, r = 14) => {
  g.fillStyle = fill;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
};
const text = (g: Ctx, s: string, x: number, y: number, size: number, color = "#fff", weight = 600) => {
  g.fillStyle = color;
  g.font = `${weight} ${size}px ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif`;
  g.fillText(s, x, y);
};
const line = (g: Ctx, pts: number[][], color: string, width: number) => {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.lineJoin = "round";
  g.lineCap = "round";
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.stroke();
};
const bg = (g: Ctx, w: number, h: number, top = "#1b0b0e", bottom = "#0b0506") => {
  const grd = g.createLinearGradient(0, 0, 0, h);
  grd.addColorStop(0, top);
  grd.addColorStop(1, bottom);
  g.fillStyle = grd;
  g.fillRect(0, 0, w, h);
};

/** SaaS dashboard: sidebar, KPI cards, chart. */
export function dashboardTexture(variant = 0) {
  return make(`dash-${variant}`, 1024, 640, (g, w, h) => {
    bg(g, w, h);
    box(g, 24, 24, 190, h - 48, "rgba(255,255,255,0.05)");
    [0, 1, 2, 3, 4, 5].forEach((i) => box(g, 44, 70 + i * 52, 150, 30, i === variant % 6 ? "rgba(255,74,85,0.35)" : "rgba(255,255,255,0.06)", 8));
    const kpis = [["MRR", "$84.2k"], ["Active", "12,480"], ["Churn", "1.8%"]];
    kpis.forEach(([k, v], i) => {
      box(g, 240 + i * 255, 24, 235, 110, "rgba(255,255,255,0.06)");
      text(g, k, 262 + i * 255, 62, 22, "rgba(255,255,255,0.55)", 500);
      text(g, v, 262 + i * 255, 108, 40, i === 0 ? RED : "#fff");
    });
    box(g, 240, 156, 760, 300, "rgba(255,255,255,0.04)");
    const pts = [400, 380, 390, 330, 345, 290, 270, 230, 240, 190].map((y, i) => [270 + i * 78, y + variant * 6]);
    line(g, pts, RED, 6);
    line(g, pts.map(([x, y]) => [x, y + 60]), "rgba(255,255,255,0.25)", 3);
    [0, 1].forEach((i) => box(g, 240 + i * 385, 478, 375, 138, "rgba(255,255,255,0.05)"));
    [0, 1, 2, 3].forEach((i) => box(g, 640, 500 + i * 26, 60 + i * 50, 12, i === 3 ? RED : "rgba(255,255,255,0.25)", 6));
  });
}

/** Website in a browser: nav, hero, cards. */
export function browserTexture(variant = 0) {
  return make(`browser-${variant}`, 1024, 700, (g, w, h) => {
    bg(g, w, h, "#140709", "#0b0506");
    box(g, 0, 0, w, 54, "rgba(255,255,255,0.06)", 0);
    [0, 1, 2].forEach((i) => {
      g.fillStyle = ["#ff5f57", "#febc2e", "#28c840"][i];
      g.beginPath();
      g.arc(30 + i * 24, 27, 8, 0, Math.PI * 2);
      g.fill();
    });
    box(g, 130, 14, 520, 26, "rgba(255,255,255,0.08)", 13);
    text(g, "multiverse.digital", 150, 34, 17, "rgba(255,255,255,0.6)", 500);
    // nav
    box(g, 48, 84, 120, 22, "#fff", 6);
    [0, 1, 2, 3].forEach((i) => box(g, 560 + i * 90, 88, 66, 14, "rgba(255,255,255,0.3)", 7));
    box(g, 900, 80, 80, 30, RED, 15);
    // hero
    text(g, variant % 2 ? "Built to convert." : "Ship faster.", 48, 220, 72, "#fff", 700);
    text(g, variant % 2 ? "Commerce that scales." : "Grow further.", 48, 300, 72, RED, 700);
    box(g, 48, 340, 380, 16, "rgba(255,255,255,0.25)", 8);
    box(g, 48, 366, 300, 16, "rgba(255,255,255,0.18)", 8);
    box(g, 48, 410, 160, 48, RED, 24);
    box(g, 580, 150, 396, 320, "rgba(255,74,85,0.18)", 20);
    line(g, [[620, 420], [700, 370], [780, 390], [860, 300], [940, 250]], RED, 6);
    // cards
    [0, 1, 2].forEach((i) => {
      box(g, 48 + i * 316, 500, 296, 170, "rgba(255,255,255,0.05)");
      box(g, 72 + i * 316, 524, 48, 48, i === 1 ? RED : "rgba(255,255,255,0.15)", 12);
      box(g, 72 + i * 316, 596, 200, 14, "rgba(255,255,255,0.3)", 7);
      box(g, 72 + i * 316, 622, 150, 12, "rgba(255,255,255,0.15)", 6);
    });
  });
}

/** Phone app screen. */
export function appTexture(variant = 0) {
  return make(`app-${variant}`, 512, 1040, (g, w, h) => {
    bg(g, w, h, "#1c0a0e", "#0b0506");
    text(g, "9:41", 40, 52, 24, "#fff", 600);
    box(g, 196, 20, 120, 34, "#000", 17);
    const titles = ["Good morning", "Your workouts", "Portfolio"];
    text(g, titles[variant % 3], 40, 140, 44, "#fff", 700);
    const grd = g.createLinearGradient(40, 180, 472, 420);
    grd.addColorStop(0, RED);
    grd.addColorStop(1, RED_DEEP);
    g.fillStyle = grd;
    g.beginPath();
    g.roundRect(40, 180, 432, 240, 32);
    g.fill();
    text(g, variant % 3 === 2 ? "$24,810" : "86%", 72, 290, 68, "#fff", 700);
    text(g, variant % 3 === 2 ? "+4.2% today" : "Weekly goal", 72, 340, 26, "rgba(255,255,255,0.8)", 500);
    line(g, [[72, 390], [150, 370], [230, 380], [310, 350], [440, 330]], "rgba(255,255,255,0.85)", 5);
    [0, 1, 2, 3].forEach((i) => {
      box(g, 40, 460 + i * 118, 432, 98, "rgba(255,255,255,0.06)", 24);
      box(g, 64, 484 + i * 118, 50, 50, i === 0 ? RED : "rgba(255,255,255,0.14)", 14);
      box(g, 134, 492 + i * 118, 200, 16, "rgba(255,255,255,0.4)", 8);
      box(g, 134, 518 + i * 118, 130, 12, "rgba(255,255,255,0.18)", 6);
    });
    box(g, 40, 940, 432, 76, "rgba(255,255,255,0.07)", 38);
    [0, 1, 2, 3].forEach((i) => box(g, 84 + i * 104, 966, 26, 26, i === 0 ? RED : "rgba(255,255,255,0.3)", 8));
  });
}

/** Analytics card (SEO / marketing). */
export function analyticsTexture(kind: "seo" | "campaign") {
  return make(`analytics-${kind}`, 768, 512, (g, w, h) => {
    bg(g, w, h, "#1a090c", "#0d0607");
    text(g, kind === "seo" ? "Organic sessions" : "Campaign ROAS", 36, 62, 30, "rgba(255,255,255,0.7)", 500);
    text(g, kind === "seo" ? "+212%" : "4.6x", 36, 140, 76, RED, 700);
    const pts = (kind === "seo" ? [420, 410, 400, 380, 360, 330, 300, 250, 220, 180] : [400, 350, 380, 300, 320, 260, 280, 220, 200, 170]).map((y, i) => [36 + i * 77, y]);
    g.fillStyle = "rgba(255,74,85,0.15)";
    g.beginPath();
    g.moveTo(36, 480);
    pts.forEach(([x, y]) => g.lineTo(x, y));
    g.lineTo(729, 480);
    g.fill();
    line(g, pts, RED, 6);
    [0, 1, 2].forEach((i) => box(g, 520, 40 + i * 40, 210 - i * 40, 22, i ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.45)", 11));
  });
}

/** Screen for a portfolio project, styled by its cover type. */
export function projectTexture(slug: string, cover: string, hue: number) {
  if (cover === "mobile") return appTexture(slug.length % 3);
  if (cover === "dashboard") return dashboardTexture(slug.length % 6);
  if (cover === "commerce") return browserTexture(1);
  return make(`project-${slug}`, 1024, 640, (g, w, h) => {
    bg(g, w, h, `hsl(${hue} 60% 12%)`, "#0b0506");
    if (cover === "chat") {
      text(g, "Dispatch Copilot", 40, 64, 34, "#fff", 700);
      const rows: [number, number, boolean][] = [[40, 520, false], [460, 520, true], [40, 600, false], [520, 460, true]];
      rows.forEach(([x, bw, me], i) => {
        box(g, x, 110 + i * 118, bw, 92, me ? RED : "rgba(255,255,255,0.08)", 30);
        box(g, x + 30, 140 + i * 118, bw * 0.6, 14, me ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.4)", 7);
        box(g, x + 30, 166 + i * 118, bw * 0.4, 12, me ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.2)", 6);
      });
    } else if (cover === "brand") {
      g.strokeStyle = RED;
      g.lineWidth = 26;
      g.beginPath();
      g.arc(w / 2, h / 2, 150, 0, Math.PI * 2);
      g.stroke();
      g.strokeStyle = "rgba(255,255,255,0.25)";
      g.lineWidth = 2;
      [220, 280].forEach((r) => {
        g.beginPath();
        g.arc(w / 2, h / 2, r, 0, Math.PI * 2);
        g.stroke();
      });
      box(g, w / 2 - 13, 60, 26, 160, RED, 4);
    } else {
      [90, 150, 120, 210, 180, 260, 320].forEach((v, i) => box(g, 90 + i * 125, 560 - v, 80, v, i === 6 ? RED : `rgba(255,255,255,${0.08 + i * 0.03})`, 10));
      text(g, "Weekly performance", 90, 90, 34, "#fff", 700);
    }
  });
}
