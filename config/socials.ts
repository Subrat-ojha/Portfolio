import type { SocialLink } from "@/config/types";

export const socialSectionConfig = {
  title: "Elsewhere",
};

export const socialsConfig: SocialLink[] = [
  {
    id: "github",
    platform: "GitHub",
    handle: "@Subrat-ojha",
    href: "https://github.com/Subrat-ojha",
    icon: "github",
    action: "external",
    order: 1,
    enabled: true,
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: "in/subratojha",
    href: "https://linkedin.com/in/subratojha",
    icon: "linkedin",
    action: "external",
    order: 2,
    enabled: true,
  },
  {
    id: "leetcode",
    platform: "LeetCode",
    handle: "@Subrat_ojha",
    href: "https://leetcode.com/u/Subrat_ojha/",
    icon: "leetcode",
    action: "external",
    order: 3,
    enabled: true,
  },
  {
    id: "email",
    platform: "Email",
    handle: "iamsubratojha@gmail.com",
    href: "mailto:iamsubratojha@gmail.com",
    icon: "gmail",
    action: "mailto",
    tooltipDefault: "Send email",
    order: 4,
    enabled: true,
  },
  {
    id: "resume",
    platform: "Résumé",
    handle: "PDF",
    href: "/Subrat_Ojha_Resume.pdf",
    icon: "resume",
    action: "external",
    tooltipDefault: "Download résumé",
    order: 5,
    enabled: true,
  },
];
