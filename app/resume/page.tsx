import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé for ${siteConfig.personal.fullName}, software developer in Hyderabad.`,
};

export default function ResumePage() {
  return (
    <main className="min-h-dvh bg-background px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          {siteConfig.personal.fullName} / Résumé
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-serif text-4xl italic">Résumé</h1>
          <a
            href="/Subrat_Ojha_Resume.pdf"
            download
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-80"
          >
            Download PDF
          </a>
        </div>
        <div className="mt-8 overflow-hidden rounded-xl border border-dashed bg-muted/20">
          <iframe
            src="/Subrat_Ojha_Resume.pdf"
            title={`${siteConfig.personal.fullName} résumé`}
            className="h-[75vh] w-full"
          />
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Prefer the rest of the site?{" "}
          <Link href="/" className="text-foreground underline underline-offset-4">
            Go back home
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
