import type { MetricItem, PillarItem, TestimonialItem } from "@/types/content";

export interface WorkflowChatMessage {
  sender: "user" | "ai";
  text: string;
}

export interface WorkflowTabItem {
  id: string;
  label: string;
  blueprintTitle: string;
  blueprintSub: string;
  personaName: string;
  personaRole: string;
  personaInitials: string;
  captionBold: string;
  captionRest: string;
  inputPlaceholder: string;
  messages: WorkflowChatMessage[];
}

export interface ProductTourTab {
  id: string;
  label: string;
  badge: string;
  headline: string;
  description: string;
  metrics: { label: string; value: string; note: string }[];
  rows: {
    code: string;
    title: string;
    owner: string;
    status: string;
    statusTone: "ok" | "warn" | "info";
    meta: string;
  }[];
}

export interface RotatingShowcaseSlide {
  id: string;
  company: string;
  companyMark: string;
  quote: string;
  author: string;
  role: string;
  image: string;
  imageAlt: string;
}

export const HOME_HERO = {
  badge: "AI Business OS for Construction · Powered by Ballast AI",
  titleStart: "Every project, margin & cashflow,",
  titleEmphasis: "completely visible.",
  description:
    "VeroSite deploys Ballast AI - the construction AI Business OS uniting Earned Value Management, Money Leak Detection, 90-day cash runway forecasting, and boardroom PDF/Excel reporting in one live platform.",
  primaryCta: {
    label: "Book a Live Demo",
    href: "/contact",
  },
  secondaryCta: {
    label: "How It Works",
    href: "/process",
  },
  trustNote:
    "Built for general contractors, finance directors, and commercial construction groups.",
  heroImage: {
    src: "/images/site-architecture.jpg",
    alt: "Commercial construction tower site at golden hour dusk",
  },
  dashboardPreview: {
    projectName: "Al Noor Residential Tower - Phase II",
    siteCode: "EVM · LIVE POSTGRESQL SYNC",
    dateLabel: "Executive Dashboard · Active",
    weather: "Health Score: 85 / 100",
    kpis: [
      { label: "Budget Buffer", value: "+3.1M", delta: "CPI 1.04 · Healthy" },
      { label: "Business Health", value: "85/100", delta: "Sovereign Target" },
      { label: "Leak Engine", value: "7 / 7", delta: "Active Audit Scans" },
      { label: "Cash Runway", value: "8.4 mo", delta: "6m+ Comfort Zone" },
    ],
    aiBriefTitle: "Ballast AI · Executive Insight",
    aiBriefText:
      "Al Noor Tower is 4.2% under budget (CPI 1.04) with 148 on-site crew verified. Supplier price drift (+6.8%) flagged on ready-mix concrete - estimated 14,200 KWD/mo recovery opportunity.",
    activeTasks: [
      {
        code: "EVM-01",
        title: "Simulate cashflow if Coastal payment is delayed 45 days",
        trade: "Treasury",
        status: "Verified",
        progress: "8.4 mo",
      },
      {
        code: "LEAK-07",
        title: "Supplier Pricing Drift Audit - Ready-Mix & Steel",
        trade: "Finance",
        status: "Flagged",
        progress: "+6.8%",
      },
      {
        code: "RPT-B08",
        title: "Boardroom Executive Summary Dossier (PDF / Word / Excel)",
        trade: "Reports",
        status: "Ready",
        progress: "85/100",
      },
    ],
  },
} as const;

export const HOME_PRODUCT_TOUR = {
  eyebrow: "Complete Product Visibility",
  title: "One AI Business OS for every commercial & site decision.",
  description:
    "Explore how Ballast AI connects Earned Value tracking, treasury cashflow, payroll intelligence, and automated money leak detection.",
  tabs: [] as ProductTourTab[],
} as const;

export const HOME_AI_WORKFLOW = {
  eyebrow: "Ballast AI Business Brain",
  titleLine1: "Construction finance is complex,",
  titleGradient: "let Ballast AI run it.",
  description:
    "Ask plain-language questions against your live operational database, upload BOQ Excel sheets or PDF invoices, detect hidden margin leaks, and export certified boardroom reports in seconds.",
  ctaLabel: "Book a live walkthrough",
  ctaHref: "/contact",
  tabs: [
    {
      id: "ai-brain",
      label: "AI Business Brain",
      blueprintTitle: "LIVE OPERATIONAL DATABASE",
      blueprintSub: "BALLAST AI · MULTI-TURN QUERY · BOQ & TREASURY INTELLIGENCE",
      personaName: "Al Kout Group",
      personaRole: "Finance Manager",
      personaInitials: "AK",
      captionBold:
        "Query your entire construction ledger, BOQs, and cashflow in plain English.",
      captionRest:
        " Upload Excel, PDF, or CSV quotes and execute governed payment or project actions with executive confirmation.",
      inputPlaceholder:
        "Simulate cashflow if Coastal payment is delayed 45 days...",
      messages: [
        {
          sender: "user",
          text: "Simulate cashflow if Coastal Commercial Hub payment is delayed 45 days.",
        },
        {
          sender: "ai",
          text: "Treasury working capital stays positive at 6.8 months runway (above your 6m comfort buffer). Peak outflow dip hits in Week 6 - recommend deferring non-critical plant spend by 14 days.",
        },
        {
          sender: "user",
          text: "We paid 9,400 KWD to Gulf Cement Co. today for Al Noor Residential Tower. Log it.",
        },
        {
          sender: "ai",
          text: "Ready to post 9,400.000 KWD to Al Noor Tower (Cost Code 03-3000) and update CPI to 1.04. Confirm executive authorization to write to live ledger?",
        },
      ],
    },
    {
      id: "leak-audit",
      label: "Leak & EVM Audit",
      blueprintTitle: "7-HEURISTIC AUDIT PIPELINE",
      blueprintSub: "MONEY LEAK DETECTION · SUPPLIER DRIFT & OVERTIME SCAN",
      personaName: "Zenith Group",
      personaRole: "Commercial Director",
      personaInitials: "ZG",
      captionBold:
        "Automatically surface margin overruns, contractor waste, and supplier price drift.",
      captionRest:
        " Seven continuous financial heuristics scan payroll, vendor invoices, and earned value indices every 5 minutes.",
      inputPlaceholder: "Scan supplier price drift > 5% across active jobs...",
      messages: [],
    },
    {
      id: "health-forecast",
      label: "Health & Forecast",
      blueprintTitle: "BUSINESS HEALTH ENGINE · 85 / 100",
      blueprintSub: "90-DAY MONTE CARLO CASH RUNWAY · 6-DIMENSIONAL SCORING",
      personaName: "Tariq Al-Mansoor",
      personaRole: "Managing Partner",
      personaInitials: "TA",
      captionBold:
        "Live 6-dimensional enterprise health scoring and 90-day statistical forecasting.",
      captionRest:
        " Track Financial, Workforce, Project, Risk, Cash Flow, and Operational health with one-click Word, Excel, and PDF boardroom dossiers.",
      inputPlaceholder: "Export Q2 Boardroom Executive Summary PDF...",
      messages: [],
    },
  ] as WorkflowTabItem[],
} as const;

export const HOME_ROTATING_SHOWCASE = {
  eyebrow: "Proven across construction groups",
  title: "Built for executives and project controls teams.",
  slides: [
    {
      id: "slide-1",
      company: "Al Kout Construction",
      companyMark: "AK",
      quote:
        "Ballast AI uncovered 6.8% supplier price drift on our concrete and steel packages in the first week. Our Finance Manager now runs live 90-day cashflow simulations and exports board-ready KWD statements in one click.",
      author: "Faisal Al-Harbi",
      role: "Group Finance Director · Multi-Tower Commercial Portfolio",
      image: "/images/showcase-wave-blue.jpg",
      imageAlt: "Abstract 3D cobalt and coral glass waves representing connected intelligence",
    },
    {
      id: "slide-2",
      company: "Zenith Civil & Build",
      companyMark: "ZC",
      quote:
        "Having Earned Value Management (CPI, SPI, S-Curve) and an AI Business Brain connected directly to our live database changed how we run weekly director reviews. Zero manual Excel consolidation.",
      author: "Elena Rostova",
      role: "Head of Project Controls · 14 Active Contracts",
      image: "/images/showcase-wave-amber.jpg",
      imageAlt: "Abstract 3D metallic slate and warm amber architectural curves",
    },
    {
      id: "slide-3",
      company: "Khorasan Infrastructure",
      companyMark: "KI",
      quote:
        "The Business Health Engine keeps us locked above our 85/100 sovereign tendering benchmark across finance, workforce, and schedule risk. Every board packet is certified and ready in seconds.",
      author: "Tariq Al-Mansoor",
      role: "Managing Partner · Regional Commercial & Civic Builds",
      image: "/images/site-architecture.jpg",
      imageAlt: "Commercial construction tower illuminated at dusk",
    },
  ] as RotatingShowcaseSlide[],
} as const;

export const HOME_METRICS: MetricItem[] = [
  {
    value: "85/100",
    label: "Business Health Score",
    detail: "Live 6-dimensional rating across finance, risk, and operations.",
  },
  {
    value: "7 / 7",
    label: "Money Leak Heuristics",
    detail: "Automated scans catching vendor price drift & overtime waste.",
  },
  {
    value: "90 Days",
    label: "Cash Runway Forecast",
    detail: "Monte Carlo regression modeling inflows, burn, and EAC.",
  },
  {
    value: "1-Click",
    label: "Boardroom Dossiers",
    detail: "Export certified PDF, Word (.docx), and Excel (.xlsx) reports.",
  },
];

export const HOME_FINAL_CTA = {
  eyebrow: "Ready to deploy",
  titleLine1: "Ready to put Ballast AI on your portfolio?",
  titleLine2: "Let’s talk.",
  primaryCta: {
    label: "Book a Live Demo",
    href: "/contact",
  },
  secondaryCta: {
    label: "Explore How It Works",
    href: "/process",
  },
} as const;

export const HOME_STUDIO_INTRO = {
  eyebrow: "The platform",
  title: "Built for the pace of active construction.",
  lead: "VeroSite deploys Ballast AI to unify project controls, treasury cashflow, and field operations.",
  body: "Every BOQ, invoice, payroll sheet, and milestone feeds one live AI Business OS.",
  image: {
    src: "/images/site-architecture.jpg",
    alt: "Modern commercial steel and concrete construction site at dusk",
    caption: "Multi-site financial and operational visibility.",
  },
} as const;

export const HOME_PROCESS_PREVIEW = {
  pillars: [] as PillarItem[],
};

export const HOME_TESTIMONIALS = {
  items: [] as TestimonialItem[],
};
