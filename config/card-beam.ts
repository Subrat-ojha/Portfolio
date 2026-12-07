import { experienceConfig } from "@/config/experience";
import { projectsConfig } from "@/config/projects";
import { personalClientConfig } from "@/config/site-client";
import { skillsConfig } from "@/config/skills";

export type CardBeamCard = {
  id: string;
  eyebrow: string;
  title: string;
  note: string;
  scan: string[];
};

const currentRole = experienceConfig.find(
  (item) => item.enabled && item.id === "ibaseit",
);

const featuredProjectIds = ["danni", "shipcommerce", "resumexpert"];

const featuredProjects = featuredProjectIds
  .map((id) =>
    projectsConfig.find((project) => project.enabled && project.id === id),
  )
  .filter(
    (project): project is (typeof projectsConfig)[number] => Boolean(project),
  );

const skillName = (id: string) =>
  skillsConfig.find((skill) => skill.enabled && skill.id === id)?.name ?? id;

const primaryStack = [
  skillName("java"),
  skillName("spring-boot"),
  skillName("kafka"),
];

const supportingStack = [
  skillName("postgresql"),
  skillName("redis"),
  skillName("spring-ai"),
];

export const cardBeamBannerConfig = {
  label:
    "A moving card stream with Subrat's focus, current role, stack, projects, contact, and profiles.",
  cards: [
    {
      id: "focus",
      eyebrow: "Focus",
      title: "Backend systems",
      note: "REST APIs, event-driven flows, and calm production.",
      scan: [
        "const focus = {",
        '  apis: "REST",',
        '  flows: "events",',
        '  mode: "calm"',
        "};",
      ],
    },
    {
      id: "now",
      eyebrow: "Now",
      title: currentRole?.role ?? "Software Developer",
      note: currentRole
        ? `${currentRole.company}. ${currentRole.period}.`
        : personalClientConfig.location.label,
      scan: [
        'role: "developer",',
        'team: "ibaseit",',
        'since: "2025.04",',
        "stack: [",
        '  "java", "spring",',
        '  "kafka"],',
      ],
    },
    {
      id: "stack",
      eyebrow: "Stack",
      title: primaryStack.join(", "),
      note: supportingStack.join(", "),
      scan: [
        "java: 21,",
        'spring: "boot",',
        "kafka: true,",
        "postgres: 16,",
        'ai: "spring-ai",',
      ],
    },
    {
      id: "work",
      eyebrow: "Work",
      title: featuredProjects.map((project) => project.title).join(", "),
      note: "Insurance, commerce, and AI products.",
      scan: [
        "projects: [",
        '  "danni",',
        '  "shipcommerce",',
        '  "resumexpert",',
        "],",
      ],
    },
    {
      id: "contact",
      eyebrow: "Contact",
      title: personalClientConfig.email,
      note: `${personalClientConfig.location.label}. Email is the fastest way to reach me.`,
      scan: [
        "mailto:",
        '  "iamsubratojha@',
        '   gmail.com",',
        'loc: "hyderabad",',
        'tz: "asia/kolkata",',
      ],
    },
    {
      id: "elsewhere",
      eyebrow: "Elsewhere",
      title: "GitHub, LinkedIn, LeetCode",
      note: "Code, notes, and practice.",
      scan: [
        'github: "Subrat-ojha",',
        'linkedin: "subratojha",',
        "leetcode:",
        '  "Subrat_ojha",',
        'mode: "building",',
      ],
    },
  ] satisfies CardBeamCard[],
};
