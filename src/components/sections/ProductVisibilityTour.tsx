"use client";

import { useState } from "react";
import { CheckCircle2, Clock3, ShieldAlert, Sparkles } from "lucide-react";
import { HOME_PRODUCT_TOUR } from "@/constants/home";

export function ProductVisibilityTour() {
  const [activeId, setActiveId] = useState<string>(HOME_PRODUCT_TOUR.tabs[0].id);
  const activeTab =
    HOME_PRODUCT_TOUR.tabs.find((t) => t.id === activeId) ??
    HOME_PRODUCT_TOUR.tabs[0];

  return (
    <div>
      {/* Interactive Module Selector Pills */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2.5">
        {HOME_PRODUCT_TOUR.tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className="cursor-pointer rounded-full px-5 py-2.5 text-[13.5px] font-medium transition-all"
              style={{
                backgroundColor: isActive ? "var(--color-brand)" : "#FFFFFF",
                color: isActive ? "#FFFFFF" : "var(--color-ink-muted-light)",
                border: isActive
                  ? "1px solid var(--color-brand)"
                  : "1px solid var(--color-border-light-strong)",
                boxShadow: isActive
                  ? "0 8px 20px -6px rgba(22, 100, 255, 0.45)"
                  : "0 1px 3px rgba(15, 17, 23, 0.04)",
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Live Interactive Product Stage */}
      <div
        key={activeTab.id}
        className="animate-reveal overflow-hidden rounded-2xl border bg-white shadow-[0_24px_70px_-24px_rgba(15,23,42,0.14)]"
        style={{ borderColor: "var(--color-border-light-strong)" }}
      >
        <div className="grid lg:grid-cols-[0.88fr_1.12fr]">
          {/* Left Explanation Panel */}
          <div
            className="flex flex-col justify-between border-b p-8 lg:border-r lg:border-b-0 lg:p-10"
            style={{
              backgroundColor: "var(--color-canvas-subtle)",
              borderColor: "var(--color-border-light)",
            }}
          >
            <div>
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em]"
                style={{
                  borderColor: "rgba(22, 100, 255, 0.25)",
                  backgroundColor: "rgba(22, 100, 255, 0.06)",
                  color: "var(--color-brand)",
                }}
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {activeTab.badge}
              </span>

              <h3
                className="mt-5 text-[26px] leading-snug font-semibold tracking-[-0.025em]"
                style={{ color: "var(--color-ink-dark)" }}
              >
                {activeTab.headline}
              </h3>

              <p
                className="mt-3.5 text-[15.5px] leading-relaxed"
                style={{ color: "var(--color-ink-muted-light)" }}
              >
                {activeTab.description}
              </p>
            </div>

            {/* Module Metrics Strip */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t pt-6" style={{ borderColor: "var(--color-border-light)" }}>
              {activeTab.metrics.map((m) => (
                <div key={m.label}>
                  <p
                    className="text-[22px] font-semibold tracking-[-0.02em]"
                    style={{ color: "var(--color-ink-dark)" }}
                  >
                    {m.value}
                  </p>
                  <p
                    className="mt-0.5 text-[11.5px] font-medium"
                    style={{ color: "var(--color-ink-muted-light)" }}
                  >
                    {m.label}
                  </p>
                  <p
                    className="mt-0.5 font-mono text-[10.5px]"
                    style={{ color: "var(--color-brand)" }}
                  >
                    {m.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Live Data Table / Feed Preview */}
          <div className="p-6 lg:p-8">
            <div
              className="mb-5 flex items-center justify-between border-b pb-4"
              style={{ borderColor: "var(--color-border-light)" }}
            >
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
                <span
                  className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em]"
                  style={{ color: "var(--color-ink-dark)" }}
                >
                  Live Workspace · {activeTab.label}
                </span>
              </div>
              <span
                className="rounded-md px-2.5 py-1 font-mono text-[11px]"
                style={{
                  backgroundColor: "var(--color-canvas-subtle)",
                  color: "var(--color-ink-muted-light)",
                }}
              >
                Synced 2s ago
              </span>
            </div>

            <div className="space-y-3">
              {activeTab.rows.map((row) => (
                <div
                  key={row.code}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4 transition-all hover:border-[#1664FF]/40 hover:shadow-sm"
                  style={{
                    borderColor: "var(--color-border-light)",
                    backgroundColor: "#FFFFFF",
                  }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="font-mono text-[11px] font-medium"
                        style={{ color: "var(--color-brand)" }}
                      >
                        {row.code}
                      </span>
                      <span
                        className="text-[12px]"
                        style={{ color: "var(--color-ink-muted-light)" }}
                      >
                        · {row.owner}
                      </span>
                    </div>
                    <p
                      className="mt-1 text-[14.5px] font-medium"
                      style={{ color: "var(--color-ink-dark)" }}
                    >
                      {row.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium"
                      style={{
                        backgroundColor:
                          row.statusTone === "ok"
                            ? "rgba(34, 197, 94, 0.1)"
                            : row.statusTone === "warn"
                              ? "rgba(245, 158, 11, 0.12)"
                              : "rgba(22, 100, 255, 0.1)",
                        color:
                          row.statusTone === "ok"
                            ? "#15803D"
                            : row.statusTone === "warn"
                              ? "#B45309"
                              : "#1664FF",
                      }}
                    >
                      {row.statusTone === "ok" ? (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : row.statusTone === "warn" ? (
                        <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {row.status}
                    </span>
                    <span
                      className="font-mono text-[12px]"
                      style={{ color: "var(--color-ink-muted-light)" }}
                    >
                      {row.meta}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
