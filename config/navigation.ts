import type { SiteNavigationItem } from "@/config/types";

export const navigationConfig = {
  label: "Site navigation",
  menu: "Menu",
  close: "Close navigation",
  search: "Search",
  backToTop: "Back to top",
  githubLabel: "View this portfolio on GitHub (opens in a new tab)",
};

export const navigationItems: SiteNavigationItem[] = [
  { id: "home", label: "Home", href: "/", icon: "home", order: 0 },
  { id: "work", label: "Work", href: "/#projects", icon: "stack", order: 1 },
  { id: "about", label: "About", href: "/#about", icon: "testimonial", order: 2 },
  { id: "lab", label: "Lab", href: "/lab", icon: "stack", order: 3 },
  {
    id: "resume",
    label: "Résumé",
    href: "/resume",
    icon: "sparkles",
    order: 4,
  },
];
