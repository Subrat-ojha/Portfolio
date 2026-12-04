import type { ExperienceItem } from "@/config/types";

export const experienceSectionConfig = {
  title: "Experience & education",
};

export const experienceConfig: ExperienceItem[] = [
  {
    id: "ibaseit",
    role: "Software Developer",
    company: "IbaseIT, Hyderabad",
    period: "Apr 2025 - Present",
    summary:
      "Building vehicle-insurance workflows on the Danni platform, with a focus on dependable APIs and repeatable client setup.",
    highlights: [
      "Built REST APIs for instalment plans, quote generation, policy purchase, and renewal.",
      "Delivered MBI, GAP, and SMART product setups for client implementations.",
      "Carried a third-party AJR upgrade across eleven modules.",
      "Built an AI-assisted RAG pipeline for reusable configuration and API artifacts.",
    ],
    order: 1,
    enabled: true,
  },
  {
    id: "mca",
    role: "MCA, Computer Applications",
    company: "Krupajal Engineering College, Bhubaneswar",
    period: "2022 - 2024",
    summary: "CGPA 8.0",
    highlights: [
      "Built the foundations in Java, databases, and software engineering.",
    ],
    order: 2,
    enabled: true,
  },
  {
    id: "bca",
    role: "BCA, Computer Applications",
    company: "Bhadrak Autonomous College, Bhadrak",
    period: "2017 - 2020",
    summary: "73%",
    highlights: [],
    order: 3,
    enabled: true,
  },
];
