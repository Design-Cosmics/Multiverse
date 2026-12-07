import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — AI, software & digital growth partner`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/logo-white.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "radial-gradient(circle at 80% 30%, #7a0b14 0%, #0b0506 55%)", color: "white" }}>
        <img src={logoSrc} width={274} height={80} alt="" />
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, letterSpacing: -4, lineHeight: 0.95 }}>
          <span>We engineer the systems</span>
          <span style={{ color: "#d4202e" }}>your growth runs on.</span>
        </div>
        <div style={{ fontSize: 26, color: "rgba(255,255,255,0.6)" }}>AI · SaaS · Web · Mobile · SEO · Marketing · Branding · Operations</div>
      </div>
    ),
    size,
  );
}
