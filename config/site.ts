import {
  bannerClientConfig,
  footerClientConfig,
  personalClientConfig,
  siteUrl,
  sourceColophonConfig as sourceColophon,
} from "@/config/site-client";
import { socialsConfig } from "@/config/socials";
import type {
  AboutGreetings,
  AboutItem,
  FooterConfig,
  PortfolioConfig,
  SourceColophonConfig,
} from "@/config/types";

export const aboutGreetings: AboutGreetings = {
  morning: "Good morning !",
  afternoon: "Good afternoon !",
  evening: "Good evening !",
};

export const aboutItems: AboutItem[] = [
  {
    id: "build",
    lead: "I'm Subrat. I build backend systems",
    illustration: "browser",
    body: "with Java and Spring Boot: insurance workflows, commerce platforms, and the APIs that connect them.",
  },
  {
    id: "care",
    lead: "I care about correctness",
    illustration: "notebook",
    body: "idempotent writes, clear contracts, event-driven flows, and tests that fail for the right reason.",
  },
  {
    id: "learn",
    lead: "Right now I'm building",
    illustration: "plane",
    body: "Danni at IbaseIT and ShipCommerce on the side, while exploring applied AI with Spring AI and LangChain4j.",
  },
];

export const footerConfig: FooterConfig = footerClientConfig;

export const sourceColophonConfig: SourceColophonConfig = sourceColophon;

export const siteConfig: PortfolioConfig = {
  meta: {
    url: siteUrl,
    title: "Subrat Ojha - Software Developer",
    titleTemplate: "%s | Subrat Ojha",
    shortTitle: "Subrat Ojha",
    description:
      "Subrat Ojha is a software developer in Hyderabad building dependable backend systems and AI-powered applications with Java, Spring Boot, and Kafka.",
    keywords: [
      "Subrat Ojha",
      "Software Developer",
      "Backend Developer",
      "Java",
      "Spring Boot",
      "Kafka",
      "PostgreSQL",
      "REST APIs",
      "Hyderabad",
      "IbaseIT",
      "ShipCommerce",
      "ResumeXpert",
    ],
    authors: [{ name: "Subrat Ojha", url: siteUrl }],
    creator: "Subrat Ojha",
    publisher: "Subrat Ojha",
    classification: "Portfolio",
    category: "technology",
    locale: "en_US",
    ogImage: {
      url: "/opengraph-image?v=1",
      width: 1200,
      height: 630,
      alt: "Subrat Ojha, software developer in Hyderabad",
    },
    twitterCreator: "",
    icon: "/favicon.svg",
    appleIcon: "/favicon.svg",
    googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    manifest: {
      name: "Subrat Ojha - Software Developer",
      short_name: "Subrat",
      description:
        "Backend systems and AI-powered applications by Subrat Ojha.",
      start_url: "/",
      display: "standalone",
      background_color: "#fafafa",
      theme_color: "#18181b",
      icons: [
        {
          src: "/favicon.svg",
          sizes: "any",
          type: "image/svg+xml",
        },
      ],
    },
    robots: {
      rules: {
        userAgent: "*",
        allow: "/",
      },
      sitemap: `${siteUrl}/sitemap.xml`,
    },
    sitemap: [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }],
  },
  personal: personalClientConfig,
  sectionOrder: [
    "projects",
    "experience",
    "skills",
    "about",
    "bookshelf",
    "contact",
    "socials",
    "github",
  ],
  sectionFlags: {
    socials: true,
    skills: true,
    components: false,
    about: true,
    testimonials: false,
    projects: true,
    experience: true,
    services: false,
    workflow: false,
    github: true,
    bookmarks: false,
    bookshelf: true,
    certifications: false,
    insights: false,
    sponsors: false,
    contact: true,
  },
  banner: bannerClientConfig,
  about: {
    title: "Hello there !",
    body: aboutItems.map(({ lead, body }) => `${lead} ${body}`).join(" "),
  },
  services: {
    title: "What I work on",
    items: [
      "Backend APIs for insurance and commerce workflows.",
      "Event-driven systems with Kafka and transactional messaging.",
      "Applied AI features with Spring AI and LangChain4j.",
    ],
  },
  workflow: {
    title: "How I work",
    items: [
      {
        label: "Understand",
        description:
          "Start from the workflow and the failure cases, not the demo path.",
        icon: "scope",
      },
      {
        label: "Build",
        description:
          "Keep the design small, the contracts clear, and the tests close to the risk.",
        icon: "communication",
      },
      {
        label: "Verify",
        description:
          "Validate the unhappy path before calling the feature done.",
        icon: "handoff",
      },
    ],
  },
  contact: {
    title: "Let's talk",
    description:
      "I'm open to backend engineering roles and thoughtful systems work. Email is the fastest way to reach me.",
    pricing: [],
    channels: socialsConfig.filter((item) =>
      ["email", "linkedin", "github"].includes(item.id),
    ),
  },
  bookmarks: {
    title: "Bookmarks",
    items: [],
  },
  certifications: {
    title: "Certificates",
    items: [],
  },
};
