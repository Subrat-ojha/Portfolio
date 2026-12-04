import Link from "next/link";
import { ArrowUpRight } from "@/components/shared/site-icons";

const FEATURED = [
  {
    id: "card-beam",
    title: "Card beam",
    category: "Motion",
    description:
      "A scanner beam and card stream, adapted into the project hover treatment.",
  },
  {
    id: "svg-filter-sticker",
    title: "Sticker filter",
    category: "SVG",
    description:
      "Turbulence, outline, and specular lighting applied to the About mascots.",
  },
  {
    id: "liquid-effect",
    title: "Liquid canvas",
    category: "Canvas",
    description:
      "A fluid WebGL background, available in the lab alongside the other experiments.",
  },
];

export function LabTeaser() {
  return (
    <section className="border-t border-dashed pt-6">
      <div className="flex flex-wrap items-end justify-between gap-4 px-6">
        <div>
          <p className="eyebrow">UI Lab</p>
          <h2 className="section-heading mt-1">Interaction studies</h2>
        </div>
        <Link
          href="/lab"
          className="group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
        >
          Open the lab
          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="mt-4 grid gap-3 px-6 sm:grid-cols-3">
        {FEATURED.map((demo) => (
          <Link
            key={demo.id}
            href="/lab"
            className="group relative flex flex-col rounded-xl border border-dashed p-4 transition-colors hover:border-gold/60 hover:bg-muted/20"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              {demo.category}
            </span>
            <span className="mt-2 font-display text-lg leading-tight text-foreground">
              {demo.title}
            </span>
            <span className="mt-2 text-[12.5px] leading-5 text-muted-foreground">
              {demo.description}
            </span>
            <span className="mt-3 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/70">
              View demo
              <ArrowUpRight className="size-3" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
