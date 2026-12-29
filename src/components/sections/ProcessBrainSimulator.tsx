"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const STAGES = [
  {
    step: "01",
    label: "Capture",
    title: "Log the field in under 5 minutes.",
    description:
      "Superintendents enter crew headcounts, pours, weather, and photos once from mobile or tablet - no evening spreadsheets.",
    badge: "Field Input · 11:20 AM",
    items: [
      { label: "Zone", value: "Level 14 · Core B" },
      { label: "Concrete Placed", value: "118 m³ · Verified" },
      { label: "Manpower", value: "18 Apex Structural" },
      { label: "Delivery Update", value: "Glazing Batch #7 (+40m)" },
    ],
  },
  {
    step: "02",
    label: "Structure",
    title: "Every update linked automatically.",
    description:
      "VeroSite connects each log, photo, and delivery slip to the exact floor, trade package, and cost code in one searchable record.",
    badge: "Auto-Linked · 4 Records",
    items: [
      { label: "Trade Package", value: "STR-412 Structural Pour" },
      { label: "Purchase Order", value: "PO #882 · Nordic Glass" },
      { label: "Equipment", value: "Crane Slot #2" },
      { label: "Cost Code", value: "03-3000 Concrete" },
    ],
  },
  {
    step: "03",
    label: "Resolve",
    title: "Catch collisions before crews wait.",
    description:
      "When a delivery shifts or an RFI stalls, VeroSite flags the impact and helps re-sequence crane slots or trade hand-offs immediately.",
    badge: "Conflict Mitigated · 0h Lost",
    items: [
      { label: "Detected", value: "Glazing delayed 40 min" },
      { label: "Action", value: "Steel moved to 11:30 slot" },
      { label: "Glazing Slot", value: "Re-assigned to 14:30" },
      { label: "Crew Impact", value: "0 idle hours" },
    ],
  },
  {
    step: "04",
    label: "Brief",
    title: "One calm brief at 5:30 PM.",
    description:
      "Directors and owners receive a verified daily summary covering progress, labor, safety, and tomorrow's critical path.",
    badge: "Daily Brief · Sent 17:30",
    items: [
      { label: "Schedule Velocity", value: "96.4% On Path" },
      { label: "Active Crew", value: "148 across 12 trades" },
      { label: "Safety Incidents", value: "0 Open Hazards" },
      { label: "Attachments", value: "34 Photos · Owner PDF" },
    ],
  },
] as const;

export function ProcessBrainSimulator() {
  const [active, setActive] = useState(0);
  const current = STAGES[active];

  return (
    <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_16px_48px_-24px_rgba(15,23,42,0.12)]">
      {/* Clean 4-Tab Header */}
      <div className="grid grid-cols-2 border-b border-black/[0.08] sm:grid-cols-4">
        {STAGES.map((stage, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActive(idx)}
              className="relative flex cursor-pointer items-center gap-2.5 px-5 py-4 text-left transition-colors hover:bg-[#F8F9FB]"
              style={{
                backgroundColor: isActive ? "#F8FAFF" : "transparent",
              }}
            >
              <span
                className="font-mono text-[11px] font-semibold"
                style={{ color: isActive ? "#1664FF" : "#9CA3AF" }}
              >
                {stage.step}
              </span>
              <span
                className="text-[14px] font-medium"
                style={{ color: isActive ? "#0F1117" : "#6B7280" }}
              >
                {stage.label}
              </span>
              {isActive ? (
                <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#1664FF]" />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Clean Spacious Stage Content */}
      <div
        key={current.step}
        className="animate-reveal grid items-center gap-10 p-8 sm:p-10 lg:grid-cols-[0.95fr_1.05fr] lg:p-12"
      >
        {/* Left: Calm Editorial Explanation */}
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#1664FF]">
            Step {current.step} · {current.label}
          </p>
          <h2 className="mt-3 text-[26px] leading-snug font-semibold tracking-[-0.025em] text-[#0F1117] sm:text-[30px]">
            {current.title}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#525866]">
            {current.description}
          </p>
        </div>

        {/* Right: Single Crisp Dark Product Preview */}
        <div className="rounded-xl border border-black/10 bg-[#14161D] p-6 text-white">
          <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
            <span className="font-mono text-[11px] text-white/75">
              {current.badge}
            </span>
            <CheckCircle2
              className="h-4 w-4 text-emerald-400"
              aria-hidden="true"
            />
          </div>

          <div className="mt-4 divide-y divide-white/[0.07]">
            {current.items.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-4 py-3 text-[13.5px]"
              >
                <span className="text-white/55">{item.label}</span>
                <span className="font-medium text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
