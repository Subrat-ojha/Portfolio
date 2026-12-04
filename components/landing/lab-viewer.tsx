"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useState } from "react";

type Demo = {
  id: string;
  title: string;
  category: string;
  description: string;
  href?: string;
  sourceOnly?: boolean;
  sourceLinks?: Array<{ label: string; href: string }>;
};

const DEMOS: Demo[] = [
  {
    id: "card-beam",
    title: "Card beam",
    category: "Motion",
    description:
      "A horizontal card stream with a scanner beam and particle canvas.",
    href: "/lab/card-beam/index.html",
  },
  {
    id: "deconstructed-carousel",
    title: "Deconstructed carousel",
    category: "Cards",
    description:
      "Layered editorial cards that pull apart and settle as you move through the carousel.",
    href: "/lab/deconstructed-carousel/index.html",
  },
  {
    id: "svg-filter-sticker",
    title: "SVG sticker filter",
    category: "SVG",
    description:
      "A hand-drawn sticker outline built from turbulence, morphology, and specular lighting.",
    href: "/lab/svg-filter-sticker/index.html",
  },
  {
    id: "svg-halftone-filter",
    title: "SVG halftone filter",
    category: "SVG",
    description:
      "Live image preview with switchable halftone filters and a color picker.",
    href: "/lab/svg-halftone-filter/index.html",
  },
  {
    id: "ascii-art-generator",
    title: "ASCII art generator",
    category: "Canvas",
    description:
      "Turn an image into monospace ASCII art with density, theme, and contrast controls.",
    href: "/lab/ascii-art-generator/index.html",
  },
  {
    id: "ascii-glitch-ripple",
    title: "ASCII glitch ripple",
    category: "Hover",
    description:
      "A hover ripple made from layered ASCII characters and staggered transforms.",
    href: "/lab/ascii-glitch-ripple/index.html",
  },
  {
    id: "curved-scrollbars",
    title: "Curved scrollbars",
    category: "Scroll",
    description:
      "Custom curved scrollbars with drag physics and synchronized content.",
    href: "/lab/curved-scrollbars/index.html",
  },
  {
    id: "gsap-checkboxes",
    title: "GSAP checkboxes",
    category: "Forms",
    description:
      "Glitchy animated toggles with elastic SVG movement and gradient fills.",
    href: "/lab/gsap-checkboxes/index.html",
  },
  {
    id: "interactive-keypad",
    title: "Interactive keypad",
    category: "Interaction",
    description:
      "A tactile keypad with key recording, synthesized sound, and press states.",
    href: "/lab/interactive-keypad/index.html",
  },
  {
    id: "liquid-effect",
    title: "Liquid effect",
    category: "Canvas",
    description:
      "A fluid WebGL background that reacts to movement and pointer input.",
    href: "/lab/liquid-effect/index.html",
  },
  {
    id: "outlined-mobile-cards",
    title: "Outlined mobile cards",
    category: "Source",
    description:
      "A Pug and SCSS study of outlined mobile cards with layered shadows and rotation.",
    sourceOnly: true,
    sourceLinks: [
      {
        label: "View index.pug",
        href: "/lab/outlined-mobile-cards/index.pug",
      },
      {
        label: "View style.scss",
        href: "/lab/outlined-mobile-cards/style.scss",
      },
    ],
  },
];

export function LabViewer() {
  const [activeId, setActiveId] = useState(DEMOS[0].id);
  const active = DEMOS.find((demo) => demo.id === activeId) ?? DEMOS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[15rem_1fr]">
      <nav aria-label="UI experiments" className="flex flex-col gap-1">
        {DEMOS.map((demo) => {
          const isActive = demo.id === active.id;
          return (
            <button
              key={demo.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveId(demo.id)}
              className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                isActive
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
              }`}
            >
              <span className="min-w-0">
                <span className="block truncate font-medium">{demo.title}</span>
                <span
                  className={`mt-0.5 block font-mono text-[9px] uppercase tracking-[0.14em] ${
                    isActive ? "text-background/60" : "text-muted-foreground/60"
                  }`}
                >
                  {demo.category}
                </span>
              </span>
              <ArrowUpRight className="size-3.5 shrink-0 opacity-50" />
            </button>
          );
        })}
      </nav>

      <div className="min-w-0">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl italic">{active.title}</h2>
            <p className="mt-1 max-w-[52ch] text-sm leading-6 text-muted-foreground">
              {active.description}
            </p>
          </div>
          {active.href ? (
            <a
              href={active.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-dashed px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-gold hover:text-foreground"
            >
              Open full screen
              <ExternalLink className="size-3" />
            </a>
          ) : null}
        </div>

        {active.sourceOnly ? (
          <div className="flex min-h-[28rem] flex-col items-start justify-center gap-4 rounded-xl border border-dashed bg-muted/20 p-8">
            <p className="max-w-[46ch] text-sm leading-6 text-muted-foreground">
              This experiment is source-only. Open the Pug and SCSS files to see
              how the outlined cards are built.
            </p>
            <div className="flex flex-wrap gap-2">
              {active.sourceLinks?.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-dashed px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-gold hover:text-foreground"
                >
                  {link.label}
                  <ExternalLink className="size-3" />
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-dashed bg-background">
            <iframe
              key={active.id}
              src={active.href}
              title={active.title}
              loading="lazy"
              className="h-[min(70vh,640px)] min-h-[420px] w-full"
            />
          </div>
        )}
      </div>
    </div>
  );
}
