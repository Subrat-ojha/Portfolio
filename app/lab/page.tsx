import type { Metadata } from "next";
import Link from "next/link";
import { LabViewer } from "@/components/landing/lab-viewer";

export const metadata: Metadata = {
  title: "UI Lab",
  description:
    "Interactive UI experiments from Subrat Ojha's component collection: motion, SVG filters, canvas, and scroll effects.",
};

export default function LabPage() {
  return (
    <main className="min-h-dvh bg-background px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          Experiments / UI-COMPONENTS
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-4xl italic leading-none sm:text-5xl">
              UI Lab
            </h1>
            <p className="mt-3 max-w-[58ch] text-sm leading-6 text-muted-foreground">
              Standalone interaction studies, motion tests, and SVG filter
              experiments. Some demos load external assets; the rest of the
              portfolio stays fast.
            </p>
          </div>
          <Link
            href="/"
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Back home
          </Link>
        </div>

        <div className="mt-10 border-t border-dashed pt-8">
          <LabViewer />
        </div>
      </div>
    </main>
  );
}
