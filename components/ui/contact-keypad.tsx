import { FileText, Github, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { socialsConfig } from "@/config/socials";

const github = socialsConfig.find((item) => item.id === "github");

const KEYS = [
  {
    id: "email",
    label: "Email",
    value: "say hi",
    href: `mailto:${siteConfig.personal.email}`,
    external: false,
    Icon: Mail,
  },
  {
    id: "github",
    label: "GitHub",
    value: github?.handle ?? "@Subrat-ojha",
    href: github?.href ?? "https://github.com/Subrat-ojha",
    external: true,
    Icon: Github,
  },
  {
    id: "resume",
    label: "Résumé",
    value: "PDF",
    href: "/resume",
    external: false,
    Icon: FileText,
  },
];

export function ContactKeypad() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {KEYS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noopener noreferrer" : undefined}
          className="group flex min-h-[78px] flex-col items-center justify-center gap-1.5 rounded-xl border border-line bg-card px-2 py-3 text-center shadow-[0_5px_0_var(--line-strong)] transition-all duration-150 hover:-translate-y-0.5 hover:border-gold/50 active:translate-y-1 active:shadow-[0_1px_0_var(--line-strong)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <item.Icon className="size-4 text-muted-foreground transition-colors group-hover:text-gold" />
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
            {item.label}
          </span>
          <span className="max-w-full truncate font-display text-sm leading-none text-foreground">
            {item.value}
          </span>
        </a>
      ))}
    </div>
  );
}
