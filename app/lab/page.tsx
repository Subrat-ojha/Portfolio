import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LabViewer } from "@/components/landing/lab-viewer";
import { VintagePhone } from "@/components/ui/vintage-phone";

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

        <Link
          href="/lab/telephone"
          data-phone-hover
          className="group mt-10 flex flex-wrap items-center gap-4 rounded-2xl border border-dashed p-4 transition-colors hover:bg-muted/20 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring sm:flex-nowrap"
        >
          <VintagePhone size={56} className="shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Component study
            </p>
            <p className="mt-1 font-serif text-xl italic">Vintage phone</p>
            <p className="mt-1 max-w-[52ch] text-xs leading-5 text-muted-foreground">
              A little rotary phone for phone number rows, with a heart charm
              and a soft ring every few seconds.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors group-hover:text-foreground">
            Open study
            <ArrowUpRight className="size-3.5" />
          </span>
        </Link>
      </div>
    </main>
  );
}
