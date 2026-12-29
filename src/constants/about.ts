import type { PillarItem } from "@/types/content";

export const ABOUT_HERO = {
  badge: "About VeroSite Studio",
  line1: "Built by engineers.",
  line2: "Shaped by the jobsite.",
  description:
    "We are a product, design, and AI engineering studio building calm, dependable operations software for the teams constructing the modern world.",
  stats: [
    { value: "140+", label: "Active commercial sites" },
    { value: "4", label: "Global delivery regions" },
    { value: "14 Days", label: "Average site rollout" },
    { value: "99.98%", label: "Field-to-office sync" },
  ],
} as const;

export const ABOUT_STORY = {
  eyebrow: "Our Story",
  title: "Construction runs with precision. Its software should too.",
  lead: "Teams manage hundred-million-dollar builds with extraordinary physical craft - yet still rely on fractured spreadsheets, WhatsApp threads, and late-night paperwork to coordinate every day.",
  body: "We built VeroSite to close that gap. By pairing design engineering with practical AI, we give superintendents, project managers, and executives one live command center that feels effortless from day one.",
  image: {
    src: "/images/studio-field.jpg",
    alt: "VeroSite architectural engineering studio with blueprints and dark analytics display",
    caption: "Design engineering & field systems · Dubai · London · New York",
  },
} as const;

export const ABOUT_PHILOSOPHY_TABS = [
  {
    id: "mission",
    label: "Mission",
    blueprintCode: "STUDIO MANDATE · 01",
    blueprintTitle: "OPERATIONAL CLARITY FOR ACTIVE BUILDS",
    headline: "Turn daily field complexity into calm, reliable visibility.",
    description:
      "Every pour, headcount, delivery, and inspection should flow automatically from the trailer to the boardroom without manual chasing.",
    commitments: [
      { code: "01", text: "Sub-5-minute daily log closeout for every superintendent" },
      { code: "02", text: "Zero unverified subcontractor hand-offs across floors" },
      { code: "03", text: "Audit-ready timestamped records on every single project" },
    ],
  },
  {
    id: "vision",
    label: "Vision",
    blueprintCode: "LONG-TERM HORIZON · 02",
    blueprintTitle: "THE OPERATING BACKBONE OF MODERN BUILDERS",
    headline: "The quiet system behind the world’s most ambitious builds.",
    description:
      "We envision a construction industry where schedule drift, crane collisions, and missing RFIs are caught hours before crews ever mobilize.",
    commitments: [
      { code: "01", text: "Unified visibility from single towers to 50-site portfolios" },
      { code: "02", text: "Proactive AI risk radar grounded strictly in verified field logs" },
      { code: "03", text: "Open exports and live sync with every major construction ERP" },
    ],
  },
  {
    id: "philosophy",
    label: "Philosophy",
    blueprintCode: "ENGINEERING STANDARD · 03",
    blueprintTitle: "PRACTICAL AI · ZERO BLOAT · FIELD RESPECT",
    headline: "Use AI only where it saves real hours on site.",
    description:
      "We never ship gimmicks. Every screen is shaped by shadowing morning site briefings and stripping away everything a foreman doesn't need.",
    commitments: [
      { code: "01", text: "High-contrast, fast interfaces built for real jobsite light" },
      { code: "02", text: "Plain-language executive summaries linked to source logs" },
      { code: "03", text: "Direct partnership with the engineers who build your tools" },
    ],
  },
] as const;

export const ABOUT_PRINCIPLES: (PillarItem & {
  index: string;
  tag: string;
  accent: string;
  bgTint: string;
})[] = [
  {
    index: "01",
    tag: "Clarity",
    title: "Remove noise, surface decisions.",
    description: "Every board highlights what needs action today - never buried in menus.",
    accent: "#1664FF",
    bgTint: "linear-gradient(155deg, #EEF4FF 0%, #FFFFFF 65%)",
  },
  {
    index: "02",
    tag: "Craft",
    title: "Design engineering discipline.",
    description: "We treat typography, speed, and spacing like architectural detailing.",
    accent: "#4F46E5",
    bgTint: "linear-gradient(155deg, #F3F0FF 0%, #FFFFFF 65%)",
  },
  {
    index: "03",
    tag: "Field-First",
    title: "Tested in the site trailer.",
    description: "Built alongside superintendents so daily capture takes seconds, not hours.",
    accent: "#0284C7",
    bgTint: "linear-gradient(155deg, #ECF8FF 0%, #FFFFFF 65%)",
  },
  {
    index: "04",
    tag: "Practical AI",
    title: "Intelligence that earns its keep.",
    description: "Grounded strictly in verified logs, deliveries, and RFI timestamps.",
    accent: "#EA580C",
    bgTint: "linear-gradient(155deg, #FFF4EE 0%, #FFFFFF 65%)",
  },
  {
    index: "05",
    tag: "Candour",
    title: "Honest scope, zero fluff.",
    description: "Clear two-week rollouts and direct access to the team shipping your build.",
    accent: "#059669",
    bgTint: "linear-gradient(155deg, #ECFDF5 0%, #FFFFFF 65%)",
  },
  {
    index: "06",
    tag: "Longevity",
    title: "Built for multi-year portfolios.",
    description: "Clean data ownership, structured exports, and dependable uptime.",
    accent: "#7C3AED",
    bgTint: "linear-gradient(155deg, #F5F3FF 0%, #FFFFFF 65%)",
  },
];

export const ABOUT_LEADERSHIP = {
  eyebrow: "Studio Note",
  quote:
    "Great construction software should feel like a clear set of structural drawings - nothing missing, nothing superfluous, and immediately understood by everyone on site.",
  author: "VeroSite Engineering Studio",
  role: "Product, Design & Construction Systems",
  hubs: [
    { city: "Dubai", region: "MENA Operations" },
    { city: "London", region: "UK & Europe" },
    { city: "New York", region: "North America" },
    { city: "Toronto", region: "Field Engineering" },
  ],
} as const;

export const ABOUT_MISSION_VISION = {
  mission: {
    eyebrow: "Mission",
    statement: ABOUT_PHILOSOPHY_TABS[0].headline,
  },
  vision: {
    eyebrow: "Vision",
    statement: ABOUT_PHILOSOPHY_TABS[1].headline,
  },
} as const;
