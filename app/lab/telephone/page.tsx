import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { VintagePhone } from "@/components/ui/vintage-phone";

export const metadata: Metadata = {
  title: "Vintage phone",
  description:
    "A little rotary phone with a coral cord and a heart charm, made to sit beside a phone number.",
};

const SIZES = [
  { size: 64, label: "Default", note: "64 px" },
  { size: 48, label: "Inline", note: "48 px" },
  { size: 32, label: "Compact", note: "32 px" },
];

export default function VintagePhonePage() {
  return (
    <main className="min-h-dvh bg-background px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/lab"
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          UI Lab
        </Link>

        <header className="mt-8 border-b border-dashed pb-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Component study / Contact
          </p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
            <div className="min-w-0 flex-1">
              <h1 className="font-serif text-5xl italic leading-none sm:text-6xl">
                Vintage phone
              </h1>
              <p className="mt-4 max-w-[54ch] text-sm leading-6 text-muted-foreground">
                A little rotary phone with a coral cord and a heart charm. Park
                it to the left of a phone number, or let the whole row ring on
                hover.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-dashed px-4 py-2.5">
              <VintagePhone size={44} />
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Ready to ring
              </span>
            </div>
          </div>
        </header>

        <section className="relative mt-10 overflow-hidden rounded-3xl border border-dashed bg-muted/20">
          <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-70" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 44%, rgba(233, 185, 91, 0.18), transparent 58%)",
            }}
          />

          <div className="relative flex min-h-[26rem] flex-col items-center justify-center gap-8 px-6 py-16">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Hover to make it ring
            </p>

            <a
              href="tel:+919876543210"
              data-phone-hover
              className="group flex items-center gap-5 rounded-[1.4rem] border border-border bg-card px-5 py-4 shadow-[0_22px_55px_-34px_rgba(0,0,0,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d9b36a]/60 hover:shadow-[0_26px_60px_-30px_rgba(0,0,0,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <VintagePhone size={88} className="shrink-0" />
              <span className="flex flex-col items-start gap-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Call me
                </span>
                <span className="font-mono text-xl tracking-tight sm:text-2xl">
                  +91 98765 43210
                </span>
              </span>
              <ArrowUpRight className="ml-4 size-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:ml-8" />
            </a>

            <p className="max-w-[46ch] text-center text-xs leading-5 text-muted-foreground">
              It rings softly every nine seconds. The idle loop pauses for
              reduced motion, and the cursor triggers a quicker shake.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-serif text-2xl italic">Pick a size</h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              56 px by default
            </p>
          </div>

          <div className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-dashed bg-border sm:grid-cols-3">
            {SIZES.map((item) => (
              <div
                key={item.size}
                className="bg-background px-5 py-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {item.label} / {item.note}
                </p>
                <a
                  href="tel:+919876543210"
                  data-phone-hover
                  className="mt-4 inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <VintagePhone size={item.size} className="shrink-0" />
                  <span className="font-mono text-xs tracking-tight">
                    +91 98765 43210
                  </span>
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-dashed bg-muted/20 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-2xl italic">Use it</h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              components/ui/vintage-phone.tsx
            </span>
          </div>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#1c1b18] p-4 font-mono text-xs leading-6 text-[#f4efe4]">
            <code>{`<a href="tel:+919876543210" data-phone-hover>
  <VintagePhone size={48} />
  +91 98765 43210
</a>`}</code>
          </pre>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">
            Set{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono">
              animated={`{false}`}
            </code>{" "}
            to keep it still, or pass{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono">
              ringing
            </code>{" "}
            to trigger the shake yourself.
          </p>
        </section>
      </div>
    </main>
  );
}
