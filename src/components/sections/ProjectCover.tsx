import type { Project } from "@/lib/work";

/** Generative cover art — each project gets a distinct, on-brand visual without stock imagery. */
export function ProjectCover({ project, className = "" }: { project: Project; className?: string }) {
  const h = project.hue;
  const a = `hsl(${h} 95% 58%)`;
  const b = `hsl(${(h + 340) % 360} 80% 22%)`;
  const id = project.slug;
  return (
    <div className={`overflow-hidden bg-ink-3 ${className}`}>
      <svg viewBox="0 0 800 560" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <radialGradient id={`g1-${id}`} cx="75%" cy="20%" r="80%">
            <stop offset="0%" stopColor={a} stopOpacity="0.9" />
            <stop offset="45%" stopColor={b} stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0b0506" stopOpacity="1" />
          </radialGradient>
          <linearGradient id={`g2-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.03" />
          </linearGradient>
          <pattern id={`p-${id}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="#fff" strokeOpacity="0.05" />
          </pattern>
        </defs>
        <rect width="800" height="560" fill={`url(#g1-${id})`} />
        <rect width="800" height="560" fill={`url(#p-${id})`} />
        {project.cover === "mobile" && (
          <g>
            {[0, 1].map((i) => (
              <g key={i} transform={`translate(${250 + i * 170} ${110 + i * 40}) rotate(${i ? 8 : -6})`}>
                <rect width="160" height="330" rx="28" fill="#0b0b10" stroke={`url(#g2-${id})`} strokeWidth="2" />
                <rect x="14" y="40" width="132" height="70" rx="12" fill={a} fillOpacity={i ? 0.25 : 0.85} />
                {[0, 1, 2, 3].map((r) => (
                  <rect key={r} x="14" y={126 + r * 42} width="132" height="30" rx="8" fill="#fff" fillOpacity="0.07" />
                ))}
                <rect x="60" y="14" width="40" height="8" rx="4" fill="#fff" fillOpacity="0.2" />
              </g>
            ))}
          </g>
        )}
        {(project.cover === "dashboard" || project.cover === "commerce") && (
          <g transform="translate(110 90)">
            <rect width="580" height="380" rx="18" fill="#0b0b10" fillOpacity="0.9" stroke={`url(#g2-${id})`} strokeWidth="2" />
            {[0, 1, 2].map((i) => <circle key={i} cx={22 + i * 16} cy="22" r="5" fill="#fff" fillOpacity="0.2" />)}
            {project.cover === "dashboard" ? (
              <>
                <rect x="20" y="50" width="120" height="310" rx="10" fill="#fff" fillOpacity="0.04" />
                {[0, 1, 2].map((i) => (
                  <rect key={i} x={160 + i * 135} y="50" width="120" height="70" rx="10" fill="#fff" fillOpacity={i === 0 ? 0 : 0.05} stroke={i === 0 ? a : "none"} />
                ))}
                <polyline points="170,320 230,280 290,295 350,230 410,250 470,180 540,150" fill="none" stroke={a} strokeWidth="4" strokeLinecap="round" />
                <polyline points="170,330 230,315 290,320 350,290 410,300 470,270 540,260" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" />
              </>
            ) : (
              <>
                {[0, 1, 2, 3].map((i) => (
                  <g key={i} transform={`translate(${20 + i * 138} 60)`}>
                    <rect width="124" height="150" rx="10" fill={i === 1 ? a : "#fff"} fillOpacity={i === 1 ? 0.7 : 0.06} />
                    <rect y="162" width="90" height="10" rx="5" fill="#fff" fillOpacity="0.3" />
                    <rect y="180" width="50" height="10" rx="5" fill={a} fillOpacity="0.8" />
                  </g>
                ))}
                <rect x="20" y="290" width="200" height="50" rx="25" fill={a} />
              </>
            )}
          </g>
        )}
        {project.cover === "chat" && (
          <g transform="translate(170 80)">
            {[
              [0, 280, 0.08],
              [180, 260, 0.85],
              [0, 320, 0.08],
              [220, 220, 0.85],
              [0, 240, 0.08],
            ].map(([x, w, o], i) => (
              <rect key={i} x={x} y={i * 78} width={w} height="58" rx="22" fill={o > 0.5 ? a : "#fff"} fillOpacity={o} />
            ))}
            <circle cx="470" cy="-20" r="40" fill={a} fillOpacity="0.3" />
          </g>
        )}
        {project.cover === "brand" && (
          <g transform="translate(400 280)">
            {[160, 120, 80].map((r, i) => (
              <circle key={r} r={r} fill="none" stroke={i === 2 ? a : "#fff"} strokeOpacity={i === 2 ? 1 : 0.2} strokeWidth={i === 2 ? 22 : 2} />
            ))}
            <rect x="-11" y="-200" width="22" height="120" fill={a} />
          </g>
        )}
        {project.cover === "chart" && (
          <g transform="translate(120 110)">
            {[90, 150, 120, 210, 180, 260, 300].map((v, i) => (
              <rect key={i} x={i * 80} y={330 - v} width="52" height={v} rx="8" fill={i === 6 ? a : "#fff"} fillOpacity={i === 6 ? 0.95 : 0.08 + i * 0.03} />
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
