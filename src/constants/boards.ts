import type { BoardTask, ModuleItem, RoleViewItem } from "@/types/content";

export const BOARDS_HERO = {
  eyebrow: "Platform & Boards",
  title: "Six operational boards, one live site record.",
  description:
    "Every daily jobsite routine - from morning crew sign-in to structural inspections, material deliveries, and executive reporting - runs cleanly inside VeroSite.",
} as const;

export const SITE_MODULES: ModuleItem[] = [
  {
    id: "daily-logs",
    icon: "clipboard",
    category: "Field Reporting",
    title: "Daily Site Logs & AI Briefs",
    summary:
      "Turn quick site notes, photos, weather conditions, and trade updates into standardized, audit-ready daily construction reports.",
    problemSolved:
      "Manual end-of-day paperwork and inconsistent logs scattered across emails and messaging apps.",
    highlights: [
      "Automated weather & site condition stamping",
      "Photo evidence linked directly to zones and cost codes",
      "One-click AI executive summary for owners & directors",
    ],
    metric: { value: "< 5 min", label: "Average daily closeout" },
  },
  {
    id: "trade-boards",
    icon: "kanban",
    category: "Execution",
    title: "Trade Coordination Boards",
    summary:
      "Visual Kanban and zone-based work boards that track every package from Scheduled and In Progress to Inspection and Signed Off.",
    problemSolved:
      "Subcontractors arriving to unready floors and hidden hand-off bottlenecks between trades.",
    highlights: [
      "Zone, floor, and trade-package filtering",
      "Dependency alerts before crew mobilization",
      "Clear ownership for every open task and punch item",
    ],
    metric: { value: "3.2x", label: "Faster blocker resolution" },
  },
  {
    id: "crew-attendance",
    icon: "users",
    category: "Workforce",
    title: "Crew & Subcontractor Attendance",
    summary:
      "Track daily headcount by trade, subcontractor firm, shift hours, and active work zones with instant variance alerts.",
    problemSolved:
      "Paper sign-in sheets and inaccurate manpower counts during progress billing or delay claims.",
    highlights: [
      "Live headcount roll-up across all active subcontractors",
      "Planned vs. actual labor variance tracking",
      "Exportable manpower history for payment applications",
    ],
    metric: { value: "100%", label: "Verified daily headcount" },
  },
  {
    id: "materials-logistics",
    icon: "truck",
    category: "Logistics",
    title: "Materials, Deliveries & Hoist Slots",
    summary:
      "Schedule inbound deliveries, verify purchase orders at the gate, and coordinate crane and hoist windows without site congestion.",
    problemSolved:
      "Unannounced truck arrivals, missing packing slips, and idle crews waiting on delayed materials.",
    highlights: [
      "Gate verification with photo proof of delivery",
      "Crane & loading bay slot conflict detection",
      "Shortage and backorder escalation alerts",
    ],
    metric: { value: "-38%", label: "Site congestion delays" },
  },
  {
    id: "safety-rfis",
    icon: "shield",
    category: "Compliance",
    title: "Safety Inspections, RFIs & Punch Lists",
    summary:
      "Run toolbox talks, site safety walks, formal RFIs, and deficiency punch lists with timestamped sign-offs and visual accountability.",
    problemSolved:
      "Unresolved safety observations and slow RFI turnaround stalling structural sign-offs.",
    highlights: [
      "Standardized OSHA / ISO daily safety checklists",
      "RFI status tracking with due-date reminders",
      "Room-by-room deficiency closeout before handover",
    ],
    metric: { value: "0", label: "Missed compliance audits" },
  },
  {
    id: "executive-health",
    icon: "chart",
    category: "Intelligence",
    title: "Schedule & Cost Health Telemetry",
    summary:
      "Portfolio-wide executive dashboards surfacing schedule velocity, labor burn, open risk items, and weekly trend lines across every site.",
    problemSolved:
      "Leadership discovering schedule slippage and cost overruns weeks after they occurred.",
    highlights: [
      "Multi-site health index updated from live field logs",
      "Automated weekly owner-ready PDF briefings",
      "Early warning flags on critical-path tasks",
    ],
    metric: { value: "Real-Time", label: "Portfolio visibility" },
  },
];

export const BOARD_COLUMNS = [
  { key: "scheduled", label: "Scheduled", accent: "var(--color-ink-muted-dark)" },
  { key: "in_progress", label: "In Progress", accent: "var(--color-status-info)" },
  { key: "inspection", label: "Inspection", accent: "var(--color-status-warn)" },
  { key: "signed_off", label: "Signed Off", accent: "var(--color-status-ok)" },
] as const;

export const SAMPLE_BOARD_TASKS: BoardTask[] = [
  {
    id: "t1",
    code: "LOG-104",
    title: "Curtain Wall Batch #7 Crane Unload",
    trade: "Glazing",
    zone: "West Elevation",
    crew: 8,
    priority: "high",
    status: "scheduled",
  },
  {
    id: "t2",
    code: "ELC-319",
    title: "Main Switchgear Room Tray Framing",
    trade: "Electrical",
    zone: "Basement B1",
    crew: 6,
    priority: "normal",
    status: "scheduled",
  },
  {
    id: "t3",
    code: "MEP-208",
    title: "Chilled Water Riser Pressure Test",
    trade: "Mechanical",
    zone: "Core B · L09–L14",
    crew: 10,
    priority: "high",
    status: "in_progress",
  },
  {
    id: "t4",
    code: "ARC-112",
    title: "Acoustic Partition Framing - East Wing",
    trade: "Interiors",
    zone: "Level 08",
    crew: 14,
    priority: "normal",
    status: "in_progress",
  },
  {
    id: "t5",
    code: "STR-412",
    title: "Level 14 Post-Tension Slab Inspection",
    trade: "Structural",
    zone: "Level 14 Deck",
    crew: 18,
    priority: "high",
    status: "inspection",
  },
  {
    id: "t6",
    code: "SAF-041",
    title: "Perimeter Edge Protection Audit",
    trade: "Safety",
    zone: "Levels 12–14",
    crew: 3,
    priority: "medium",
    status: "inspection",
  },
  {
    id: "t7",
    code: "STR-398",
    title: "Core A Shear Wall Curing Sign-Off",
    trade: "Structural",
    zone: "Level 13",
    crew: 12,
    priority: "normal",
    status: "signed_off",
  },
  {
    id: "t8",
    code: "PLM-175",
    title: "Stormwater Retention Vault Commissioning",
    trade: "Plumbing",
    zone: "Podium North",
    crew: 5,
    priority: "normal",
    status: "signed_off",
  },
];

export const ROLE_VIEWS: RoleViewItem[] = [
  {
    role: "Site Superintendent",
    focus: "Daily execution & field control",
    description:
      "Start the morning with one clear board of active crews, gate deliveries, and inspections - and close your daily log before leaving the trailer.",
    capabilities: [
      "5-minute structured daily site log",
      "Real-time subcontractor headcount check",
      "Instant photo snag & safety flagging",
    ],
  },
  {
    role: "Project Manager",
    focus: "Coordination, RFIs & schedule integrity",
    description:
      "Track trade hand-offs, resolve open RFIs faster, and verify field progress against planned milestones without chasing phone calls.",
    capabilities: [
      "Cross-trade dependency & blocker board",
      "Verified delivery & manpower audit trail",
      "Automated weekly progress packets",
    ],
  },
  {
    role: "Executive & Owner",
    focus: "Portfolio health & risk foresight",
    description:
      "Monitor every active build from a calm executive dashboard with AI-distilled daily briefs highlighting only what requires leadership attention.",
    capabilities: [
      "Multi-site schedule & safety scorecards",
      "AI-generated daily operational summaries",
      "Clean, boardroom-ready PDF exports",
    ],
  },
];
