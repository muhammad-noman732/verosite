import { Users } from "lucide-react";
import { BOARD_COLUMNS, SAMPLE_BOARD_TASKS } from "@/constants/boards";

export function KanbanBoardPreview() {
  return (
    <div
      className="border"
      style={{
        borderColor: "var(--color-border-dark-strong)",
        backgroundColor: "var(--color-bg-dark-elevated)",
      }}
    >
      {/* Top Board Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4"
        style={{
          borderColor: "var(--color-border-dark)",
          backgroundColor: "var(--color-bg-dark-card)",
        }}
      >
        <div>
          <p
            className="font-mono text-[11px] uppercase tracking-[0.2em]"
            style={{ color: "var(--color-accent-soft)" }}
          >
            LIVE TRADE COORDINATION BOARD
          </p>
          <p
            className="mt-0.5 text-[15px] font-medium"
            style={{ color: "var(--color-ink-light-strong)" }}
          >
            Northbridge Commercial Tower · Week 34 Execution
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span
            className="border px-3 py-1.5"
            style={{
              borderColor: "var(--color-border-dark)",
              color: "var(--color-sand)",
            }}
          >
            8 Active Packages
          </span>
          <span
            className="border px-3 py-1.5"
            style={{
              borderColor: "var(--color-accent)",
              color: "var(--color-accent-soft)",
            }}
          >
            76 Crew Assigned
          </span>
        </div>
      </div>

      {/* 4 Columns */}
      <div
        className="grid gap-px md:grid-cols-2 lg:grid-cols-4"
        style={{ backgroundColor: "var(--color-border-dark)" }}
      >
        {BOARD_COLUMNS.map((col) => {
          const tasks = SAMPLE_BOARD_TASKS.filter((t) => t.status === col.key);

          return (
            <div
              key={col.key}
              className="flex flex-col p-4"
              style={{ backgroundColor: "var(--color-bg-dark-elevated)" }}
            >
              <div
                className="mb-4 flex items-center justify-between border-b pb-3"
                style={{ borderColor: "var(--color-border-dark)" }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: col.accent }}
                  />
                  <span
                    className="text-[12px] font-medium uppercase tracking-[0.16em]"
                    style={{ color: "var(--color-ink-light-strong)" }}
                  >
                    {col.label}
                  </span>
                </div>
                <span
                  className="font-mono text-[11px]"
                  style={{ color: "var(--color-ink-muted-dark)" }}
                >
                  0{tasks.length}
                </span>
              </div>

              <div className="space-y-3">
                {tasks.map((task) => (
                  <article
                    key={task.id}
                    className="border p-4 transition-colors hover:border-[#FF5A1F]"
                    style={{
                      borderColor: "var(--color-border-dark)",
                      backgroundColor: "var(--color-bg-dark)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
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

                    <h4
                      className="mt-2.5 font-sans text-[14px] font-medium leading-snug"
                      style={{ color: "var(--color-ink-light-strong)" }}
                    >
                      {task.title}
                    </h4>

                    <div
                      className="mt-3 flex items-center justify-between border-t pt-2.5 text-[11.5px]"
                      style={{
                        borderColor: "var(--color-border-dark)",
                        color: "var(--color-ink-muted-dark)",
                      }}
                    >
                      <span>{task.zone}</span>
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Users className="h-3 w-3" aria-hidden="true" />
                        {task.crew}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
