import type { Metadata } from "next";
import { SITE_CONFIG } from "./site";

export const DEFAULT_SEO: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.brandName} - ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "construction management dashboard",
    "daily site log software",
    "construction operations platform",
    "field to office construction software",
    "trade coordination boards",
    "AI construction daily reports",
    "site superintendent dashboard",
  ],
  authors: [{ name: SITE_CONFIG.legalName }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} - ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} - ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const PAGE_SEO = {
  home: {
    title: `${SITE_CONFIG.brandName} - ${SITE_CONFIG.tagline}`,
    description:
      "Unify daily site logs, trade Kanban boards, crew attendance, material deliveries, safety inspections, and AI operational briefs inside one architectural construction dashboard.",
  },
  boards: {
    title: "Site Boards & Dashboard Modules",
    description:
      "Explore every operational board inside VeroSite: AI daily field logs, trade coordination boards, crew attendance, delivery tracking, safety RFIs, and live schedule health.",
  },
  process: {
    title: "How It Works & Deployment Process",
    description:
      "See how VeroSite moves your construction projects from fragmented spreadsheets and WhatsApp threads to a live, AI-assisted site command center in under two weeks.",
  },
  about: {
    title: "About Our Studio",
    description:
      "Meet the product and engineering studio behind VeroSite - building clear, dependable field-first software and practical AI for modern construction teams.",
  },
  contact: {
    title: "Book a Live Demo & Contact",
    description:
      "Schedule a tailored walkthrough of the VeroSite construction operations dashboard for your jobsites or discuss a custom deployment with our engineering team.",
  },
} as const;
