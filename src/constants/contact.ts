import type { ContactChannel } from "@/types/content";

export const CONTACT_HERO = {
  eyebrow: "Contact & Demo",
  title: "Let’s configure your site command center.",
  description:
    "Tell us about your active projects and daily reporting workflow. Our team will prepare a tailored live walkthrough of VeroSite within one business day.",
} as const;

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    label: "Operations & Demos",
    value: "hello@verosite.io",
    href: "mailto:hello@verosite.io",
  },
  {
    label: "Direct Studio Line",
    value: "+1 (415) 555-0194",
    href: "tel:+14155550194",
  },
  {
    label: "Studio Headquarters",
    value: "Dubai · London · New York (Global Remote Delivery)",
  },
  {
    label: "Response SLA",
    value: "Within 1 business day for all demo & enterprise inquiries",
  },
];

export const CONTACT_NEXT_STEPS = [
  {
    step: "01",
    title: "20-minute workflow discovery",
    detail: "We review your current daily logs, trade boards, and number of active sites.",
  },
  {
    step: "02",
    title: "Tailored live dashboard walkthrough",
    detail: "See VeroSite pre-loaded with sample trade packages matching your build type.",
  },
  {
    step: "03",
    title: "Pilot launch roadmap",
    detail: "Receive a clear two-week rollout plan and transparent pricing.",
  },
] as const;

export const CONTACT_FORM_OPTIONS = {
  siteCounts: [
    "1–3 Active Jobsites",
    "4–10 Active Jobsites",
    "11–25 Active Jobsites",
    "25+ Enterprise Portfolio",
  ],
  interests: [
    "Live Product Demo - Full VeroSite Platform",
    "Daily Site Logs & AI Executive Briefs",
    "Trade Coordination & Kanban Boards",
    "Custom Construction Workflow / ERP Integration",
    "Enterprise Multi-Site Rollout",
  ],
} as const;

export const CONTACT_CLOSING = {
  title: "Every well-run jobsite starts with one clear conversation.",
  subtitle: "We look forward to seeing what your team is building next.",
} as const;
