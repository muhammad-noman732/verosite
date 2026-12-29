import type { NavItem } from "@/types/content";

export const SITE_CONFIG = {
  brandName: "VEROSITE",
  legalName: "VeroSite Systems",
  tagline: "Construction Operations & Site Intelligence",
  url: "https://verosite.io",
  description:
    "VeroSite is a construction management dashboard and operations platform that unites daily field logs, trade boards, crew attendance, material deliveries, and AI site summaries in one clear workspace.",
  ctaPrimary: {
    label: "Book a Demo",
    href: "/contact",
  },
  ctaSecondary: {
    label: "How It Works",
    href: "/process",
  },
  copyright: "© 2026 VeroSite Systems. All rights reserved.",
  regions:
    "Built for general contractors, civil engineers, and commercial developers across North America, Europe, the UK, and the Middle East.",
} as const;

export const MAIN_NAVIGATION: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Book a Demo", href: "/contact" },
];

export const FOOTER_COLUMNS = {
  platform: [
    { label: "Home", href: "/" },
    { label: "How It Works", href: "/process" },
    { label: "Trade Boards", href: "/process#step-02" },
  ],
  company: [
    { label: "About the Studio", href: "/about" },
    { label: "Book a Live Demo", href: "/contact" },
  ],
} as const;
