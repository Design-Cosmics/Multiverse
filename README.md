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
| `/` | Home: 3D hero, interactive services showcase, tech stack, featured work, pinned process scroller, why us, testimonials, CTA |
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
- **Logo** — `public/brand/logo-white.png` and `logo-dark.png` (transparent versions of the supplied logo)
- **Services** — `src/lib/services/*.ts`, one file per discipline (shape in `types.ts`)
- **Projects, case studies, testimonials** — `src/lib/work.ts`
- **Process, reasons, tech stack** — `src/lib/process.ts`

> Clients, testimonials, case studies, team members and statistics are **placeholder content** written to show the layout. Replace them with real material before launch.

## Contact form

`src/app/api/contact/route.ts` validates submissions (with a honeypot). Set `CONTACT_WEBHOOK_URL` to forward briefs to Slack, Zapier, n8n or a CRM; without it they are logged on the server. Set `NEXT_PUBLIC_SITE_URL` for canonical URLs and the sitemap.

## Motion system

- `src/components/motion/ScrollAnimations.tsx` — Lenis smooth scroll plus GSAP ScrollTrigger. Server components opt in with `data-reveal="up|fade|scale|left"`, `data-split` (via `SplitHeading`) and `data-parallax`. It waits for React hydration before touching the DOM and respects `prefers-reduced-motion`.
- `src/components/three/HeroScene.tsx` — the 3D hero. It is lazy-loaded, pauses when off-screen, and its tiles link to each discipline.
- Framer Motion handles the mega menu, mobile menu, services showcase, filters, accordions, testimonials and form steps.
