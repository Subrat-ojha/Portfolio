"use client";

import { useState } from "react";
import { GlitchToggle } from "@/components/ui/glitch-toggle";
import { skillsConfig, skillsSectionConfig } from "@/config/skills";
import type { SkillIcon, SkillItem } from "@/config/types";
import { cn } from "@/lib/utils";
import {
  Boxes,
  Brain,
  Cloud,
  Code2,
  Coffee,
  Container,
  Database,
  Gauge,
  GitBranch,
  Leaf,
  Network,
  Package,
  Plug,
  Radio,
  Table2,
  TestTube,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";
import type { ComponentType } from "react";

type IconComponent = ComponentType<{ size?: number | string; className?: string }>;

const skillIconMap: Record<SkillIcon, IconComponent> = {
  nextjs: Code2,
  react: Code2,
  typescript: Code2,
  javascript: Code2,
  tailwind: Code2,
  shadcn: Code2,
  "better-auth": Code2,
  "ai-sdk": Brain,
  claude: Brain,
  tanstack: Code2,
  prisma: Database,
  trpc: Webhook,
  cursor: Code2,
  java: Coffee,
  spring: Leaf,
  jpa: Database,
  hibernate: Database,
  rest: Webhook,
  jdbc: Plug,
  maven: Package,
  gradle: Package,
  postgres: Database,
  database: Database,
  redis: Zap,
  kafka: Radio,
  aws: Cloud,
  docker: Container,
  ci: Workflow,
  git: GitBranch,
  junit: TestTube,
  testcontainers: Boxes,
  archunit: Network,
  k6: Gauge,
  ai: Brain,
  rag: Brain,
  mcp: Brain,
  sql: Table2,
  html: Code2,
  css: Code2,
};

const enabledSkills = skillsConfig
  .filter((skill) => skill.enabled !== false)
  .sort((a, b) => a.order - b.order);

function SkillChip({ skill }: { skill: SkillItem }) {
  const Icon = skillIconMap[skill.icon];

  const chipClasses =
    "no-js-visible inline-flex items-center gap-1.5 rounded-lg border border-dashed px-3 py-1 text-sm text-muted-foreground";

  return (
    <div className={chipClasses} aria-label={skill.name}>
      <Icon size="18" />
      <span className="font-medium">{skill.name}</span>
    </div>
  );
}

export function Skills() {
  const [grouped, setGrouped] = useState(true);
  const skills = enabledSkills;
  const categories = skillsSectionConfig.categories;

  return (
    <section className="cv-auto border-t border-dashed pt-6">
      <div className="flex items-center justify-between gap-3 border-y border-dashed bg-muted/20 px-6 py-2">
        <h2 className="text-xl font-semibold">{skillsSectionConfig.title}</h2>
        <GlitchToggle
          checked={grouped}
          onChange={setGrouped}
          label="Grouped"
        />
      </div>

      {grouped ? (
        categories.map((category, groupIndex) => {
          const categorySkills = skills.filter(
            (skill) => skill.category === category.id,
          );

          if (categorySkills.length === 0) return null;

          return (
            <div
              key={category.id}
              className={cn(
                "flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-6 px-6 py-3.5 border-b",
                groupIndex === categories.length - 1 ? "border-none" : "",
              )}
            >
              <span className="shrink-0 w-36 font-mono text-xs tracking-wider text-muted-foreground">
                {`0${groupIndex + 1}`.padStart(2, "0") + " " + category.label}
              </span>

              <div className="flex flex-wrap gap-2 flex-1">
                {categorySkills.map((skill) => (
                  <SkillChip key={skill.id} skill={skill} />
                ))}
              </div>
            </div>
          );
        })
      ) : (
        <div className="flex flex-wrap gap-2 px-6 py-4">
          {skills.map((skill) => (
            <SkillChip key={skill.id} skill={skill} />
          ))}
        </div>
      )}
    </section>
  );
}
