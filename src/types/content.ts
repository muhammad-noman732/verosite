export interface NavItem {
  label: string;
  href: string;
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface ModuleItem {
  id: string;
  icon: "clipboard" | "kanban" | "users" | "truck" | "shield" | "chart";
  category: string;
  title: string;
  summary: string;
  problemSolved: string;
  highlights: string[];
  metric: {
    value: string;
    label: string;
  };
}

export interface BoardTask {
  id: string;
  code: string;
  title: string;
  trade: string;
  zone: string;
  crew: number;
  priority: "high" | "medium" | "normal";
  status: "scheduled" | "in_progress" | "inspection" | "signed_off";
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
}

export interface DailyTimelineItem {
  time: string;
  phase: string;
  title: string;
  description: string;
  output: string;
}

export interface PillarItem {
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  projectScale: string;
}

export interface RoleViewItem {
  role: string;
  focus: string;
  description: string;
  capabilities: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  href?: string;
}
