# Multiverse Digital — company website

Marketing site for Multiverse Digital, a technology and digital solutions partner. Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4, GSAP, Framer Motion and Three.js (React Three Fiber).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages (69 prerendered routes)

| Route | What it is |
| --- | --- |
| `/` | Home: 3D hero, pinned 3D services journey (desktop), tech stack, 3D device showcase for featured work, pinned process scroller, why us, testimonials, CTA |
| `/about` | Mission, values, timeline, leadership |
| `/services` | All 8 disciplines and 32 services |
| `/services/[category]` | 8 discipline hubs |
| `/services/[category]/[service]` | 32 service landing pages: intro, problems, solutions, features, process, tech, related work, FAQs, CTA |
| `/work` | Filterable portfolio |
| `/case-studies`, `/case-studies/[slug]` | Case study index and deep dives |
| `/process` | Six-phase delivery model, engagement models, FAQs |
| `/contact` | Three-step project brief form → `POST /api/contact` |

Also: `sitemap.xml`, `robots.txt`, generated Open Graph image, JSON-LD (Organization, BreadcrumbList, Service, FAQPage), 404 page.

## Where to edit content

- **Brand, contact details, nav** — `src/lib/site.ts` (change `name` to rebrand everywhere)
- **Logo** — the header and footer use `public/brand/logo-animated.webp` (the supplied animated logo as a transparent 8-second loop; `logo-animated-static.png` is its first frame, shown first and kept for reduced motion). `logo-white.png` / `logo-dark.png` are still versions, used for the social share image and light backgrounds.
- **Services** — `src/lib/services/*.ts`, one file per discipline (shape in `types.ts`)
- **Projects, case studies, testimonials** — `src/lib/work.ts`
- **Process, reasons, tech stack** — `src/lib/process.ts`

> Clients, testimonials, case studies, team members and statistics are **placeholder content** written to show the layout. Replace them with real material before launch.

## Contact form

`src/app/api/contact/route.ts` validates submissions (with a honeypot). Set `CONTACT_WEBHOOK_URL` to forward briefs to Slack, Zapier, n8n or a CRM; without it they are logged on the server. Set `NEXT_PUBLIC_SITE_URL` for canonical URLs and the sitemap.

## Motion system

- `src/components/motion/ScrollAnimations.tsx` — Lenis smooth scroll plus GSAP ScrollTrigger. Server components opt in with `data-reveal="up|fade|scale|left|tilt"`, `data-split` (via `SplitHeading`), `data-parallax` and `data-depth` (scrubbed perspective entrance). It waits for React hydration before touching the DOM and respects `prefers-reduced-motion`.
- `.glass-anim` adds a slow light sweep around a glass panel's border.

## 3D system (`src/components/three/`)

Everything is procedural (primitives, canvas-drawn UI textures, small GLSL shaders); there are no model or image files to download.

- `core/quality.ts` — picks a tier per device: `off` (no WebGL or reduced motion → static fallback), `low` (touch, < 1024px, ≤ 4 GB or ≤ 4 cores → fewer particles, no glass transmission or depth of field), `high`. `useNearViewport` mounts a scene only when it nears the viewport and pauses rendering when it leaves.
- `core/shaders.tsx` — hologram, energy-core and interactive particle materials. `core/textures.ts` — dashboard, browser, app, analytics and project screens drawn to canvas.
- `hero/HeroScene.tsx` — glass icosahedron with an energy core, chrome rings, holographic panels, particles that part around the cursor, contact shadows, bloom and depth of field. The camera follows the pointer and dollies in on scroll; click the core to energise it.
- `services/models.tsx` — one model per category (neural network, stacked dashboards, browser windows, phones, analytics, funnel, extruded type, workflow). `ServiceVisual` shows it in the header of each category and service page, where it can be dragged.
- `journey/JourneyScene.tsx` + `home/ServicesJourney.tsx` — the home page services section on desktop: a pinned scroll where the camera flies through all eight models. Mobile and reduced motion get the interactive list instead.
- `portfolio/DeviceScene.tsx` + `home/WorkShowcase.tsx` — laptop and phone mockup for featured projects; choosing a project closes the lid and reopens it on the new screen.
- `NetworkScene.tsx` — the contact page backdrop.

Each scene is code-split with `next/dynamic` (`ssr: false`), so three.js never blocks the first render.
- Framer Motion handles the mega menu, mobile menu, services showcase, filters, accordions, testimonials and form steps.
