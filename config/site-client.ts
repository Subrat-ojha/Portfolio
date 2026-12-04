import type {
  FooterConfig,
  PersonalInfo,
  PortfolioConfig,
  SourceColophonConfig,
} from "@/config/types";

export const siteUrl = "https://subrat-ojha.netlify.app";

export const personalClientConfig: PersonalInfo = {
  fullName: "Subrat Ojha",
  firstName: "Subrat",
  email: "iamsubratojha@gmail.com",
  avatar: {
    src: "/images/avatar.svg",
    alt: "Monogram avatar for Subrat Ojha",
    fallback: "SO",
  },
  location: {
    label: "Hyderabad, India",
    timeZone: "Asia/Kolkata",
  },
  githubUsername: "Subrat-ojha",
};

export const bannerClientConfig: PortfolioConfig["banner"] = {
  imageSrc: "/images/footer-garden-strip.webp",
  imageAlt: "Paper cutout garden strip",
  openSourceUrl: "https://github.com/Subrat-ojha/Portfolio",
  openSourceTooltip: "View this portfolio on GitHub",
  themeToggleLabel: "Toggle theme",
  themeShortcut: "D",
  themeTooltip: "Toggle theme",
  switchAudioSrc: "/switch.mp3",
};

export const footerClientConfig: FooterConfig = {
  quote: "Simplicity is prerequisite for reliability.",
  attribution: "Edsger W. Dijkstra",
  credit: "Built with Next.js, TypeScript, and Tailwind CSS.",
  artwork: {
    src: "/images/footer-garden-strip.webp",
    width: 1264,
    height: 600,
  },
};

export const sourceColophonConfig: SourceColophonConfig = {
  label: "View the source for this portfolio",
  ctaLabel: "View source",
  href: "https://github.com/Subrat-ojha/Portfolio",
};
