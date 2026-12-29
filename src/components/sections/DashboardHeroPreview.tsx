import { Sparkles, CheckCircle2, Clock3, ShieldAlert } from "lucide-react";
import { HOME_HERO } from "@/constants/home";

export function DashboardHeroPreview() {
  const { dashboardPreview } = HOME_HERO;

  return (
    <div
      className="relative border"
      style={{
        backgroundColor: "var(--color-bg-dark-elevated)",
        borderColor: "var(--color-border-dark-strong)",
      }}
    >
      {/* Top Window Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5"
        style={{
          borderColor: "var(--color-border-dark)",
          backgroundColor: "var(--color-bg-dark-card)",
        }}
      >
        <div className="flex items-center gap-3">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: "var(--color-status-ok)" }}
          />
          <div>
            <p
              className="font-mono text-[10.5px] uppercase tracking-[0.18em]"
              style={{ color: "var(--color-accent-soft)" }}
            >
              {dashboardPreview.siteCode}
            </p>
            <p
              className="text-[13.5px] font-medium"
              style={{ color: "var(--color-ink-light-strong)" }}
            >
              {dashboardPreview.projectName}
            </p>
          </div>
        </div>

        <div className="text-right">
          <p
            className="font-mono text-[10.5px] uppercase tracking-[0.14em]"
            style={{ color: "var(--color-sand)" }}
          >
            {dashboardPreview.dateLabel}
          </p>
          <p
            className="text-[11.5px]"
            style={{ color: "var(--color-ink-muted-dark)" }}
          >
            {dashboardPreview.weather}
          </p>
        </div>
      </div>

      {/* KPI Telemetry Strip */}
      <div
        className="grid grid-cols-2 gap-px border-b sm:grid-cols-4"
        style={{
          backgroundColor: "var(--color-border-dark)",
          borderColor: "var(--color-border-dark)",
        }}
      >
        {dashboardPreview.kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="p-4"
            style={{ backgroundColor: "var(--color-bg-dark-elevated)" }}
          >
            <p
              className="text-[10.5px] uppercase tracking-[0.12em]"
              style={{ color: "var(--color-ink-muted-dark)" }}
            >
              {kpi.label}
            </p>
            <p
              className="mt-1.5 font-serif text-[26px] leading-none font-medium"
              style={{ color: "var(--color-ink-light-strong)" }}
            >
              {kpi.value}
            </p>
            <p
              className="mt-1.5 font-mono text-[10.5px]"
              style={{ color: "var(--color-sand)" }}
            >
              {kpi.delta}
            </p>
          </div>
        ))}
      </div>

      {/* AI Daily Site Brief */}
      <div
        className="border-b p-5"
        style={{
          borderColor: "var(--color-border-dark)",
          backgroundColor: "rgba(255, 90, 31, 0.05)",
        }}
      >
        <div className="flex items-center gap-2">
          <Sparkles
            className="h-3.5 w-3.5"
            style={{ color: "var(--color-accent)" }}
            aria-hidden="true"
          />
          <span
            className="font-mono text-[11px] font-medium uppercase tracking-[0.18em]"
            style={{ color: "var(--color-accent-soft)" }}
          >
            {dashboardPreview.aiBriefTitle}
          </span>
        </div>
        <p
          className="mt-2 text-[13.5px] leading-relaxed"
          style={{ color: "var(--color-ink-light)" }}
        >
          {dashboardPreview.aiBriefText}
        </p>
      </div>

      {/* Live Trade Board Rows */}
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <span
            className="font-mono text-[10.5px] uppercase tracking-[0.18em]"
            style={{ color: "var(--color-ink-muted-dark)" }}
          >
            Active Daily Board
          </span>
          <span
            className="font-mono text-[10.5px] uppercase tracking-[0.14em]"
            style={{ color: "var(--color-sand)" }}
          >
            3 Critical Items
          </span>
        </div>

        <div className="space-y-2.5">
          {dashboardPreview.activeTasks.map((task) => (
            <div
              key={task.code}
              className="flex flex-wrap items-center justify-between gap-3 border px-3.5 py-3"
              style={{
                borderColor: "var(--color-border-dark)",
                backgroundColor: "var(--color-bg-dark)",
              }}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className="font-mono text-[10.5px]"
                    style={{ color: "var(--color-accent-soft)" }}
                  >
                    {task.code}
                  </span>
                  <span
                    className="border px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em]"
                    style={{
                      borderColor: "var(--color-border-dark)",
                      color: "var(--color-sand)",
                    }}
                  >
                    {task.trade}
                  </span>
                </div>
                <p
                  className="mt-1 truncate text-[13.5px] font-medium"
                  style={{ color: "var(--color-ink-light-strong)" }}
                >
                  {task.title}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className="inline-flex items-center gap-1.5 text-[11.5px]"
                  style={{ color: "var(--color-ink-muted-dark)" }}
                >
                  {task.status === "Flagged" ? (
                    <ShieldAlert
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--color-status-warn)" }}
                      aria-hidden="true"
                    />
                  ) : task.status === "Verified" ? (
                    <CheckCircle2
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--color-status-ok)" }}
                      aria-hidden="true"
                    />
                  ) : (
                    <Clock3
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--color-status-info)" }}
                      aria-hidden="true"
                    />
                  )}
                  {task.status}
                </span>
                <span
                  className="font-mono text-[12px] font-medium"
                  style={{ color: "var(--color-ink-light)" }}
                >
                  {task.progress}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
