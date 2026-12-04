import Image from "next/image";
import type { ReactNode } from "react";
import { PaperFrame } from "@/components/shared/paper-frame";
import type { Project } from "@/config/types";

const CHIP =
  "rounded-full border border-dashed px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground";

function Slide({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`relative flex-[0_0_88%] snap-center rounded-2xl border border-dashed bg-card p-3 sm:flex-[0_0_66%] ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl border border-dashed border-line/60"
      />
      <div className="relative">{children}</div>
    </article>
  );
}

export function ProjectCarousel({ project }: { project: Project }) {
  return (
    <div className="space-y-2">
      <div
        role="region"
        aria-label={`${project.title} overview`}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <Slide className="p-2">
          <PaperFrame className="aspect-[16/10] w-full">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 640px) 488px, 88vw"
              className="object-cover object-top"
              priority
            />
            <span aria-hidden="true" className="halftone-overlay" />
          </PaperFrame>
        </Slide>

        <Slide>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Stack
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className={CHIP}>
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-4 text-[13px] leading-6 text-muted-foreground">
            {project.description}
          </p>
        </Slide>

        <Slide>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Details
          </p>
          <dl className="mt-3 space-y-3">
            <div className="flex items-baseline justify-between gap-4 border-b border-line/60 pb-2">
              <dt className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                Year
              </dt>
              <dd className="text-sm text-foreground">{project.year}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-line/60 pb-2">
              <dt className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                Category
              </dt>
              <dd className="text-sm text-foreground">{project.category}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                Status
              </dt>
              <dd className="text-sm capitalize text-foreground">{project.status}</dd>
            </div>
          </dl>
        </Slide>
      </div>
      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/70">
        Swipe or use arrow keys
      </p>
    </div>
  );
}
