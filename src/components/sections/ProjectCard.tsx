import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { projectHref, type Project } from "@/lib/work";
import { ProjectCover } from "./ProjectCover";
import { Tilt } from "@/components/motion/Tilt";

export function ProjectCard({ project, large, light, reveal = true }: { project: Project; large?: boolean; light?: boolean; reveal?: boolean }) {
  return (
    <Link href={projectHref(project)} id={project.slug} className="group block scroll-mt-32" data-reveal={reveal ? "up" : undefined}>
      <Tilt className="rounded-3xl">
      <div className={clsx("relative overflow-hidden rounded-3xl", large ? "aspect-[16/10]" : "aspect-[4/3]")}>
        <ProjectCover project={project} className="absolute inset-0 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
      </div>
      {/* Overlay layers sit outside the clipped cover so they can float above it in 3D while the card tilts. */}
      <div className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out-expo [transform:translateZ(0px)] group-hover:[transform:translateZ(46px)]">
        <div className="absolute left-5 top-5 flex flex-wrap gap-2">
          {project.services.slice(0, 2).map((s) => (
            <span key={s} className="glass rounded-full px-3 py-1 text-[11px] text-white/85">{s}</span>
          ))}
        </div>
        <div className="glass absolute bottom-5 left-5 rounded-2xl px-4 py-3">
          <p className="text-2xl font-semibold tracking-tight text-white">{project.metric.value}</p>
          <p className="text-xs text-white/60">{project.metric.label}</p>
        </div>
        <span className="absolute bottom-5 right-5 grid h-12 w-12 scale-75 place-items-center btn-3d rounded-full text-white opacity-0 transition-all duration-500 ease-out-expo group-hover:scale-100 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      </Tilt>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className={clsx("font-mono text-[11px] uppercase tracking-[0.2em]", light ? "text-black/45" : "text-white/40")}>
            {project.client} · {project.industry} · {project.year}
          </p>
          <h3 className={clsx("mt-2 font-semibold tracking-tight transition-colors group-hover:text-red", large ? "text-2xl sm:text-3xl" : "text-xl")}>
            {project.title}
          </h3>
        </div>
        {project.caseStudy && (
          <span className={clsx("shrink-0 rounded-full border px-3 py-1 text-[11px]", light ? "border-black/15 text-black/60" : "border-white/15 text-white/60")}>Case study</span>
        )}
      </div>
    </Link>
  );
}
