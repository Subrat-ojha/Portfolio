"use client";

import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { ContactKeypad } from "@/components/ui/contact-keypad";
import actionStyles from "@/components/shared/primary-action.module.css";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { motion } from "motion/react";

export function CTA() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="no-js-visible relative isolate overflow-hidden border-t border-dashed pt-6 pb-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-25"
      >
        <iframe
          src="/lab/liquid-effect/embed.html"
          title="Liquid background"
          loading="lazy"
          tabIndex={-1}
          className="pointer-events-none h-full w-full scale-125"
        />
      </div>

      <div className="relative z-10">
        <h2 className="section-heading mb-3">{siteConfig.contact.title}</h2>
        <div>
          <p className="px-6 text-sm text-muted-foreground mb-4">
            {siteConfig.contact.description}
          </p>
          <div className="px-6 mb-6">
            <Button
              asChild
              size="lg"
              className={`w-fit ${actionStyles.primaryAction}`}
            >
              <a href={`mailto:${siteConfig.personal.email}`}>
                Say hello
                <ArrowUpRight data-icon="inline-end" className="size-4" />
              </a>
            </Button>
          </div>

          <div className="px-6">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Quick keys
              </p>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/60">
                Email / GitHub / Résumé
              </p>
            </div>
            <ContactKeypad />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
