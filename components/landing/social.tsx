import Image from "next/image";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { socialSectionConfig, socialsConfig } from "@/config/socials";
import type { SocialIcon, SocialLink } from "@/config/types";
import Gmail from "@/public/stacks/gmail";
import { FaGithub, FaLinkedin, FaReddit } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FileText } from "lucide-react";

const sortedSocials = socialsConfig
  .filter((item) => item.enabled !== false)
  .sort((a, b) => a.order - b.order);

function SocialIconNode({
  icon,
  size = 18,
}: {
  icon: SocialIcon;
  size?: number;
}) {
  switch (icon) {
    case "github":
      return <FaGithub size={size} />;
    case "linkedin":
      return <FaLinkedin size={size} className="fill-[#0A66C2]" />;
    case "leetcode":
      return <SiLeetcode size={size} className="fill-[#FFA116]" />;
    case "gmail":
      return <Gmail size={String(size)} />;
    case "resume":
      return <FileText size={size} />;
    case "reddit":
      return <FaReddit size={size} className="fill-orange-500" />;
    case "discord":
      return (
        <Image src="/discord.svg" alt="Discord" width={size} height={size} />
      );
    default:
      return null;
  }
}

function SocialCell({ social }: { social: SocialLink }) {
  return (
    <a
      href={social.href ?? "#"}
      target={social.action === "external" ? "_blank" : undefined}
      rel={social.action === "external" ? "noopener noreferrer" : undefined}
      className="group micro-press block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20 focus-visible:ring-offset-0"
    >
      <div className="micro-transition relative no-js-visible flex items-center gap-3 overflow-hidden p-4 max-sm:border-r-0 group-hover:bg-muted/10 group-focus-visible:bg-muted/10">
        <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-45 micro-transition group-hover:opacity-100 group-focus-visible:opacity-100" />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-muted-foreground/5 micro-transition group-hover:ring-muted-foreground/10 group-focus-visible:ring-muted-foreground/10" />

        <div className="relative z-10 flex w-full items-center gap-3">
          <div className="micro-transition relative flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-background text-muted-foreground group-hover:text-foreground group-focus-visible:text-foreground group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5">
            <SocialIconNode icon={social.icon} size={18} />
            <div className="pointer-events-none absolute inset-0 rounded-sm ring-1 ring-inset ring-muted-foreground/5" />
          </div>

          <div className="flex min-w-0 flex-col">
            <span className="text-sm font-medium leading-none">
              {social.platform}
            </span>
            <span className="mt-1 truncate font-mono text-xs text-muted-foreground">
              {social.handle}
            </span>
          </div>

          <ArrowUpRight className="ml-auto size-3.5 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 text-muted-foreground/30 micro-transition group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-primary group-focus-visible:translate-x-0.5 group-focus-visible:translate-y-0.5 group-focus-visible:text-primary" />
        </div>
      </div>
    </a>
  );
}

export default function Social() {
  return (
    <section className="cv-auto no-js-visible border-t border-dashed pt-6">
      <h2 className="section-heading">{socialSectionConfig.title}</h2>

      <div className="grid grid-cols-2 -mb-px overflow-hidden max-sm:grid-cols-1">
        {sortedSocials.map((social) => (
          <SocialCell key={social.id} social={social} />
        ))}
      </div>
    </section>
  );
}
