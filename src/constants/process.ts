import type { DailyTimelineItem, FaqItem, ProcessStep } from "@/types/content";

export const PROCESS_HERO = {
  badge: "How VeroSite Works · AI Business Brain",
  line1: "One AI brain.",
  line2: "Every site connected.",
  description:
    "See how VeroSite turns raw daily field activity - crew counts, deliveries, photos, and RFIs - into live trade boards and executive clarity automatically.",
} as const;

export const AI_BRAIN_STAGES = [
  {
    id: "capture",
    step: "01",
    label: "Capture",
    blueprintCode: "BRAIN STAGE 01 · FIELD INGESTION",
    blueprintTitle: "VOICE NOTES · PHOTOS · GATE SLIPS · CREW",
    headline: "Field teams log once, in seconds.",
    description:
      "Superintendents and foremen drop quick notes, site photos, or crew headcounts from any device - no forms or late-night spreadsheets.",
    inputSignal: {
      source: "Superintendent · Level 14",
      raw: "“118 m³ pour done at 11:20, 18 Apex crew on deck. Glazing truck delayed 40 mins.”",
    },
    brainAction: "Extracting zone, crew hours, concrete volume & crane dependency...",
    outputs: [
      { tag: "LOG-419", label: "Daily log stamped with 18°C weather & 18 crew hrs" },
      { tag: "CRANE-02", label: "Glazing offload window flagged for re-sequencing" },
    ],
  },
  {
    id: "structure",
    step: "02",
    label: "Structure",
    blueprintCode: "BRAIN STAGE 02 · KNOWLEDGE GRAPH",
    blueprintTitle: "ZONES · COST CODES · TRADES · TIMESTAMPS",
    headline: "Unstructured updates become clean site records.",
    description:
      "The AI Business Brain links every photo, delivery, and note to the exact floor, trade package, and subcontractor automatically.",
    inputSignal: {
      source: "VeroSite Knowledge Graph",
      raw: "Linking 34 site photos + 12 trade rosters + 11 verified POs across 14 floors.",
    },
    brainAction: "Indexing audit trail across Structural, MEP, Glazing & Safety...",
    outputs: [
      { tag: "STR-412", label: "Level 14 pour linked to Structural QA checklist" },
      { tag: "DEL-882", label: "Nordic Glass PO #882 matched to West Elevation" },
    ],
  },
  {
    id: "reason",
    step: "03",
    label: "Reason",
    blueprintCode: "BRAIN STAGE 03 · RISK & DEPENDENCY ENGINE",
    blueprintTitle: "CRITICAL PATH · RFIS · CRANE COLLISIONS",
    headline: "Catch schedule collisions before crews mobilize.",
    description:
      "VeroSite continuously checks trade dependencies, open RFIs, and delivery ETAs to protect your critical path in real time.",
    inputSignal: {
      source: "Critical Path Radar · Active",
      raw: "Detected crane slot conflict at 14:30 + open RFI-118 due in 4 hours.",
    },
    brainAction: "Simulating zero-idle crane swap & escalating RFI-118 to Structural Lead...",
    outputs: [
      { tag: "0 HRS LOST", label: "Steel offload moved ahead of glazing arrival" },
      { tag: "RFI-118", label: "Priority alert sent with attached Core B photos" },
    ],
  },
  {
    id: "command",
    step: "04",
    label: "Command",
    blueprintCode: "BRAIN STAGE 04 · EXECUTIVE OUTPUT",
    blueprintTitle: "LIVE BOARDS · TRADE ALERTS · 5 PM BRIEF",
    headline: "Everyone sees the truth at the exact same moment.",
    description:
      "Trade boards advance automatically, subcontractors get clear green lights, and directors receive a crisp 5 PM owner-ready brief.",
    inputSignal: {
      source: "Portfolio Command · 17:30 Sync",
      raw: "Compiling verified daily brief across 4 active commercial towers.",
    },
    brainAction: "Generating executive scorecard & owner PDF packet...",
    outputs: [
      { tag: "96.4%", label: "Portfolio schedule velocity verified on critical path" },
      { tag: "PDF SENT", label: "Signed daily brief delivered to directors & owners" },
    ],
  },
] as const;

export const DAY_ON_SITE_TIMELINE: (DailyTimelineItem & {
  accent: string;
  bgTint: string;
})[] = [
  {
    time: "06:45",
    phase: "Mobilize",
    title: "Crew & Crane Readiness",
    description:
      "Subcontractors check in by trade. The AI Brain verifies weather, crane windows, and open permits.",
    output: "Live manpower roster",
    accent: "#1664FF",
    bgTint: "linear-gradient(180deg, #EEF4FF 0%, #FFFFFF 100%)",
  },
  {
    time: "11:15",
    phase: "Execute",
    title: "Gate Deliveries & Boards",
    description:
      "Inbound steel and glazing match POs at the gate. Completed pours advance straight to Inspection.",
    output: "Zero idle hand-offs",
    accent: "#4F46E5",
    bgTint: "linear-gradient(180deg, #F3F0FF 0%, #FFFFFF 100%)",
  },
  {
    time: "15:30",
    phase: "Inspect",
    title: "Safety Walks & RFIs",
    description:
      "QA engineers sign off Level 14 readiness while open RFIs and snags route directly to owners.",
    output: "Timestamped audit trail",
    accent: "#0284C7",
    bgTint: "linear-gradient(180deg, #ECF8FF 0%, #FFFFFF 100%)",
  },
  {
    time: "17:30",
    phase: "Command",
    title: "AI Executive Brief",
    description:
      "VeroSite distills the day’s logs, photos, and risks into one clean brief for directors and owners.",
    output: "Signed daily PDF brief",
    accent: "#EA580C",
    bgTint: "linear-gradient(180deg, #FFF4EE 0%, #FFFFFF 100%)",
  },
];

export const DEPLOYMENT_STEPS: (ProcessStep & {
  accent: string;
  bgTint: string;
})[] = [
  {
    number: "01",
    title: "Site Audit & Architecture",
    duration: "Days 1–3",
    summary:
      "We map your active projects, trade packages, cost codes, and approval chains into VeroSite.",
    deliverables: [
      "Project & zone hierarchy blueprint",
      "Custom trade & cost-code taxonomy",
      "Role permissions (Field, PM, Executive)",
    ],
    accent: "#1664FF",
    bgTint: "linear-gradient(155deg, #EEF4FF 0%, #FFFFFF 65%)",
  },
  {
    number: "02",
    title: "Workspace & AI Calibration",
    duration: "Days 4–7",
    summary:
      "We configure your Kanban boards, daily log templates, delivery gates, and AI brief rules.",
    deliverables: [
      "Pre-loaded trade & inspection boards",
      "Branded owner PDF brief templates",
      "ERP & spreadsheet export mapping",
    ],
    accent: "#4F46E5",
    bgTint: "linear-gradient(155deg, #F3F0FF 0%, #FFFFFF 65%)",
  },
  {
    number: "03",
    title: "Field Rollout & Pilot",
    duration: "Days 8–12",
    summary:
      "Fast 30-minute sessions with superintendents so daily field capture clicks on day one.",
    deliverables: [
      "Live jobsite pilot with studio support",
      "Subcontractor quick-start guides",
      "Dedicated launch channel",
    ],
    accent: "#0284C7",
    bgTint: "linear-gradient(155deg, #ECF8FF 0%, #FFFFFF 65%)",
  },
  {
    number: "04",
    title: "Continuous AI Evolution",
    duration: "Ongoing",
    summary:
      "As builds move from structure to fit-out, we tune alerts, scorecards, and custom integrations.",
    deliverables: [
      "Weekly executive health calibration",
      "Custom workflow & ERP extensions",
      "Priority engineering SLA",
    ],
    accent: "#EA580C",
    bgTint: "linear-gradient(155deg, #FFF4EE 0%, #FFFFFF 65%)",
  },
];

export const PROCESS_FAQS: FaqItem[] = [
  {
    question: "How does Ballast AI query our live construction database safely?",
    answer:
      "Ballast AI connects directly to your operational PostgreSQL ledger with read-verified queries and executive authorization guardrails - so high-value payment postings or contract changes always require approval before writing.",
  },
  {
    question: "What documents can we upload into the AI Business Brain?",
    answer:
      "You can attach BOQ Excel spreadsheets, PDF supplier quotes, CSV schedules, invoices, and site photos. Ballast AI extracts unit rates, quantities, and financial variance automatically.",
  },
  {
    question: "How does Money Leak Detection spot margin overruns?",
    answer:
      "Seven automated financial audit heuristics continuously scan vendor pricing drift (>5% over baseline), department overtime exposure, and subcontractor cost variance across every active contract.",
  },
  {
    question: "What formats does the Executive Report Center export?",
    answer:
      "Export Boardroom Executive Summaries, CFO Financial Audits, Cash Flow Statements, and Active Project Dossiers in PDF, Word (.docx), and Excel (.xlsx) with 3-decimal KWD Fils precision.",
  },
];
