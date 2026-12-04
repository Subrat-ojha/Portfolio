"use client";

import { siteConfig } from "@/config/site";
import type { SocialIcon } from "@/config/types";
import Gmail from "@/public/stacks/gmail";
import { Button } from "@/components/ui/button";
import actionStyles from "@/components/shared/primary-action.module.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { motion } from "motion/react";

const contactChannels = siteConfig.contact.channels
  .filter((item) => item.enabled !== false)
  .sort((a, b) => a.order - b.order);

function ContactIcon({ icon }: { icon: SocialIcon }) {
  if (icon === "gmail") return <Gmail size="18" />;
  if (icon === "linkedin") return <FaLinkedin size={18} />;
  if (icon === "github") return <FaGithub size={18} />;
  return null;
}

export function CTA() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="no-js-visible border-t border-dashed pt-6 pb-6"
    >
      <h2 className="section-heading mb-3">{siteConfig.contact.title}</h2>
      <div>
        <p className="px-6 text-sm text-muted-foreground mb-4">
          {siteConfig.contact.description}
        </p>
        <div className="px-6 mb-6">
          <Button asChild size="lg" className={`w-fit ${actionStyles.primaryAction}`}>
            <a href={`mailto:${siteConfig.personal.email}`}>
              Say hello
              <ArrowUpRight data-icon="inline-end" className="size-4" />
            </a>
          </Button>
        </div>

        <div className="grid border-t border-b border-dashed grid-cols-3 max-sm:grid-cols-1 overflow-hidden">
          {contactChannels.map((channel) => (
            <a
              key={channel.id}
              href={channel.href ?? "#"}
              target={channel.action === "external" ? "_blank" : undefined}
              rel={channel.action === "external" ? "noopener noreferrer" : undefined}
              className="group relative flex items-center gap-3 p-4 border-b border-r border-dashed max-sm:border-r-0 transition-colors hover:bg-muted/10 overflow-hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20"
            >
              <div className="absolute inset-0 blueprint-bg opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <div className="absolute inset-0 ring-1 ring-inset ring-muted-foreground/5 group-hover:ring-muted-foreground/10 transition-colors pointer-events-none" />

              <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-muted-foreground group-hover:text-foreground transition-colors bg-background">
                <ContactIcon icon={channel.icon} />
                <div className="absolute inset-0 ring-1 ring-inset ring-muted-foreground/5 pointer-events-none rounded-sm" />
              </div>
              <div className="relative z-10 flex flex-col min-w-0">
                <span className="text-sm font-medium leading-none">
                  {channel.platform}
                </span>
                <span className="text-xs text-muted-foreground mt-1 truncate">
                  {channel.handle}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
