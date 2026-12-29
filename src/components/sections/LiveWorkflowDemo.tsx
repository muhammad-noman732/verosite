"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Check, Sparkles, Zap } from "lucide-react";
import { HOME_AI_WORKFLOW } from "@/constants/home";

const TRADE_SYNC_STEPS = [
  { id: "trigger", label: "Every 5 minutes · 7/7 Scans", kind: "trigger" as const },
  { id: "fields", label: "Ingest BOQ, payroll & invoices", kind: "main" as const },
  { id: "check", label: "Compute EVM (CPI / SPI / EAC)", kind: "main" as const },
  { id: "cond", label: "If supplier price drift > 5%", kind: "main" as const },
  {
    id: "branch-a",
    label: "Flag Money Leak & recovery KWD",
    kind: "branch" as const,
  },
  { id: "branch-b", label: "Update 90-day cash runway", kind: "branch" as const },
  { id: "log", label: "Certify Boardroom Report", kind: "main" as const },
];

const MONITOR_BARS = [
  68, 86, 86, 30, 56, 42, 68, 92, 22, 98, 42, 58, 22, 60, 18, 30, 66, 50, 42,
  92, 48, 88, 16, 20, 92, 34, 52,
];

const MONITOR_STATS = [
  { label: "Health Score", value: "85/100" },
  { label: "Cost Index (CPI)", value: "1.04" },
  { label: "Cash Runway", value: "8.4m" },
];

const MONITOR_TASKS = [
  "Compute 6-dimensional Enterprise Health Engine",
  "Run 90-day Monte Carlo Cash Flow & EAC regression",
  "Generate Boardroom PDF, Word & Excel dossiers",
];

export function LiveWorkflowDemo() {
  const tabs = HOME_AI_WORKFLOW.tabs;
  const [activeIndex, setActiveIndex] = useState(0);

  // Tab 1 (Daily Logs) state
  const [visibleCount, setVisibleCount] = useState(1);
  const [customInput, setCustomInput] = useState("");
  const [customMessages, setCustomMessages] = useState<
    { sender: "user" | "ai"; text: string }[]
  >([]);

  // Tab 2 (Trade Sync) progressive top-to-bottom step runner
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);

  // Tab 3 (Executive Brief) sweeping highlight bar index
  const [activeBarIndex, setActiveBarIndex] = useState(14);

  const activeTab = tabs[activeIndex];
  const allMessages = [
    ...activeTab.messages.slice(0, visibleCount),
    ...customMessages,
  ];
  const isTyping =
    activeIndex === 0 &&
    visibleCount < activeTab.messages.length &&
    customMessages.length === 0;

  // Manage per-tab animations + smooth auto-advance (7.5s per tab)
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    let intervalId: ReturnType<typeof setInterval> | null = null;

    if (activeIndex === 0) {
      setVisibleCount(1);
      setCustomMessages([]);
      activeTab.messages.forEach((_, idx) => {
        if (idx === 0) return;
        timers.push(setTimeout(() => setVisibleCount(idx + 1), idx * 1100));
      });
    } else if (activeIndex === 1) {
      setActiveWorkflowStep(0);
      TRADE_SYNC_STEPS.forEach((_, idx) => {
        if (idx === 0) return;
        timers.push(
          setTimeout(() => setActiveWorkflowStep(idx), idx * 620)
        );
      });
    } else if (activeIndex === 2) {
      setActiveBarIndex(10);
      intervalId = setInterval(() => {
        setActiveBarIndex((prev) => (prev + 1) % MONITOR_BARS.length);
      }, 420);
    }

    const nextTabTimer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % tabs.length);
    }, 7500);

    return () => {
      timers.forEach(clearTimeout);
      if (intervalId) clearInterval(intervalId);
      clearTimeout(nextTabTimer);
    };
  }, [activeIndex, activeTab.messages, tabs.length]);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;
    setCustomInput("");
    setVisibleCount(activeTab.messages.length);
    setCustomMessages((prev) => [
      ...prev,
      { sender: "user", text: trimmed },
      {
        sender: "ai",
        text: `Logged "${trimmed}" to Site-04 live workspace. Trade leads and today's 17:30 executive brief have been updated automatically.`,
      },
    ]);
  }

  const workflowReady = activeWorkflowStep >= TRADE_SYNC_STEPS.length - 1;

  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: "#212227", color: "#E5E7EB" }}
    >
      <div className="mx-auto max-w-[1160px]">
        <div
          className="grid items-stretch border-x border-dashed lg:grid-cols-2"
          style={{ borderColor: "rgba(255, 255, 255, 0.1)" }}
        >
          {/* ==============================================================
              LEFT COLUMN: Clean Solid Dark Surface (No Grid) + Full-Height Border
             ============================================================== */}
          <div className="flex flex-col justify-between px-8 py-20 sm:px-12 lg:px-14 lg:py-28">
            <div>
              <p className="text-[12.5px] font-medium text-[#9CA3AF]">
                {HOME_AI_WORKFLOW.eyebrow}
              </p>

              <h2 className="section-title mt-4 text-white">
                {HOME_AI_WORKFLOW.titleLine1}
                <br />
                <span className="gradient-text-luminous">
                  {HOME_AI_WORKFLOW.titleGradient}
                </span>
              </h2>

              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#9CA3AF]">
                {HOME_AI_WORKFLOW.description}
              </p>

              <div className="mt-7">
                <Link
                  href={HOME_AI_WORKFLOW.ctaHref}
                  className="inline-flex items-center justify-center rounded-lg border px-4 py-2 text-[13px] font-medium text-white transition-all hover:bg-white/15"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    borderColor: "rgba(255, 255, 255, 0.14)",
                  }}
                >
                  {HOME_AI_WORKFLOW.ctaLabel}
                </Link>
              </div>
            </div>

            {/* Bottom 3 Tabs with Animated Gradient Progress Line */}
            <div className="mt-16 lg:mt-24">
              <div
                className="flex items-center gap-7 border-b"
                style={{ borderColor: "rgba(255, 255, 255, 0.1)" }}
              >
                {tabs.map((tab, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="relative cursor-pointer pb-3 text-[13.5px] font-medium transition-colors"
                      style={{
                        color: isActive ? "#FFFFFF" : "#8B919E",
                      }}
                    >
                      {tab.label}
                      {isActive ? (
                        <span
                          key={`bar-${activeIndex}`}
                          className="animate-progress-6s absolute right-0 bottom-0 left-0 h-[2px]"
                          style={{
                            background: "var(--gradient-brand-bar)",
                            animationDuration: "7.5s",
                          }}
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <p
                key={`cap-${activeTab.id}`}
                className="animate-reveal mt-5 max-w-md text-[14px] leading-relaxed text-[#8B919E]"
              >
                <strong className="font-medium text-white">
                  {activeTab.captionBold}
                </strong>
                {activeTab.captionRest}
              </p>
            </div>
          </div>

          {/* ==============================================================
              RIGHT COLUMN: Subtle Blueprint Grid ONLY Here + Full-Height Dashed Border
             ============================================================== */}
          <div
            className="relative flex flex-col justify-between overflow-hidden border-t border-dashed px-8 py-20 sm:px-12 lg:border-t-0 lg:border-l lg:px-14 lg:py-28"
            style={{
              borderColor: "rgba(255, 255, 255, 0.1)",
              backgroundImage:
                "linear-gradient(to right, rgba(255, 255, 255, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.032) 1px, transparent 1px)",
              backgroundSize: "96px 96px",
            }}
          >
            {/* Subtle Ambient Radial Glow Behind Persona & Top of Card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full opacity-30 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(246,168,138,0.4) 0%, rgba(96,165,250,0.45) 55%, transparent 100%)",
              }}
            />

            {/* Subtle Geometric Line Watermark in Bottom-Right (Screenshot 5) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 280 180"
              fill="none"
              className="pointer-events-none absolute right-2 bottom-2 h-36 w-auto opacity-[0.07]"
            >
              <path
                d="M16 155L68 62C78 44 104 44 114 62L142 114L170 62C180 44 206 44 216 62L264 148"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Top Monospace Blueprint Metadata */}
            <div className="relative z-10 mb-8">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/35">
                {activeTab.blueprintTitle}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
                {activeTab.blueprintSub}
              </p>
            </div>

            {/* Center Persona Header + Dynamic Visual Card */}
            <div className="relative z-10 mx-auto w-full max-w-[440px]">
              {/* Persona Chip */}
              <div className="mb-4 flex items-center justify-center gap-2.5 text-[12.5px]">
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-full font-mono text-[10px] font-semibold text-white"
                  style={{ background: "var(--gradient-brand-bar)" }}
                >
                  {activeTab.personaInitials}
                </span>
                <span className="font-medium text-white">
                  {activeTab.personaName}
                </span>
                <span className="text-[#8B919E]">· {activeTab.personaRole}</span>
              </div>

              {/* ---------------- TAB 1: DAILY LOGS LIVE CHAT ---------------- */}
              {activeIndex === 0 ? (
                <div
                  key="panel-chat"
                  className="animate-reveal overflow-hidden rounded-2xl border shadow-[0_28px_80px_-20px_rgba(0,0,0,0.75)]"
                  style={{
                    backgroundColor: "rgba(33, 34, 40, 0.94)",
                    borderColor: "rgba(255, 255, 255, 0.11)",
                  }}
                >
                  <div className="flex min-h-[330px] flex-col justify-end gap-3 p-5">
                    {allMessages.map((msg, i) => {
                      const isUser = msg.sender === "user";
                      return (
                        <div
                          key={`chat-${i}`}
                          className={`animate-chat-in flex ${isUser ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className="max-w-[85%] rounded-xl border px-4 py-3 text-[13px] leading-relaxed"
                            style={{
                              backgroundColor: isUser
                                ? "rgba(255, 255, 255, 0.08)"
                                : "rgba(22, 100, 255, 0.14)",
                              borderColor: isUser
                                ? "rgba(255, 255, 255, 0.12)"
                                : "rgba(96, 165, 250, 0.28)",
                              color: "#F3F4F6",
                            }}
                          >
                            {!isUser ? (
                              <span className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-blue-300">
                                <Sparkles className="h-3 w-3" aria-hidden="true" />
                                VeroSite AI
                              </span>
                            ) : null}
                            {msg.text}
                          </div>
                        </div>
                      );
                    })}

                    {isTyping ? (
                      <div className="flex items-center gap-1.5 px-2 py-1">
                        <span
                          className="typing-dot h-1.5 w-1.5 rounded-full bg-blue-400"
                          style={{ animationDelay: "0ms" }}
                        />
                        <span
                          className="typing-dot h-1.5 w-1.5 rounded-full bg-blue-400"
                          style={{ animationDelay: "180ms" }}
                        />
                        <span
                          className="typing-dot h-1.5 w-1.5 rounded-full bg-blue-400"
                          style={{ animationDelay: "360ms" }}
                        />
                      </div>
                    ) : null}
                  </div>

                  <form
                    onSubmit={handleSend}
                    className="flex items-center gap-3 border-t px-4 py-3.5"
                    style={{
                      borderColor: "rgba(255, 255, 255, 0.09)",
                      backgroundColor: "rgba(22, 23, 28, 0.9)",
                    }}
                  >
                    <input
                      type="text"
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      placeholder={activeTab.inputPlaceholder}
                      className="w-full bg-transparent text-[13px] text-white placeholder-[#6B7280] outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Send demo message"
                      className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-[#1664FF]"
                    >
                      <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                </div>
              ) : null}

              {/* -------- TAB 2: TRADE SYNC TOP-TO-BOTTOM WORKFLOW TREE -------- */}
              {activeIndex === 1 ? (
                <div
                  key="panel-workflow"
                  className="animate-reveal relative min-h-[390px] overflow-hidden rounded-2xl border p-6 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.75)]"
                  style={{
                    backgroundColor: "rgba(38, 39, 45, 0.94)",
                    borderColor: "rgba(255, 255, 255, 0.11)",
                  }}
                >
                  {/* Top-Right Status Pill ("Generating workflow..." -> "✓ Workflow ready") */}
                  <div className="mb-4 flex justify-end">
                    <span
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[12px] font-medium transition-all"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.06)",
                        borderColor: "rgba(255, 255, 255, 0.12)",
                        color: workflowReady ? "#FFFFFF" : "#A1A7B5",
                      }}
                    >
                      {workflowReady ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                          Workflow ready
                        </>
                      ) : (
                        <>
                          <span
                            className="h-3.5 w-3.5 animate-spin rounded-full"
                            style={{
                              background:
                                "conic-gradient(from 0deg, #F6A88A, #A78BFA, #38BDF8, #F6A88A)",
                            }}
                          />
                          Generating workflow...
                        </>
                      )}
                    </span>
                  </div>

                  {/* Vertical Node Spine Running Top-to-Bottom */}
                  <div className="relative pl-10">
                    {/* Background Spine Line */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 bottom-0 left-[15px] w-[1.5px] bg-white/15"
                    />
                    {/* Animated Active Spine Fill Sweeping Top-to-Bottom */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-[15px] w-[1.5px] bg-white/55 transition-all duration-500 ease-out"
                      style={{
                        height: `${Math.min(
                          100,
                          ((activeWorkflowStep + 1) / TRADE_SYNC_STEPS.length) * 100
                        )}%`,
                      }}
                    />

                    <div className="space-y-5 py-2">
                      {TRADE_SYNC_STEPS.map((step, idx) => {
                        const isReached = idx <= activeWorkflowStep;
                        const isBranch = step.kind === "branch";

                        return (
                          <div
                            key={step.id}
                            className={`relative flex items-center transition-all duration-500 ${
                              isBranch ? "pl-8" : ""
                            }`}
                            style={{ opacity: isReached ? 1 : 0.28 }}
                          >
                            {/* Curved SVG Branch Connector for Indented Sub-Nodes */}
                            {isBranch ? (
                              <svg
                                aria-hidden="true"
                                viewBox="0 0 36 28"
                                fill="none"
                                className="pointer-events-none absolute -top-3 -left-[25px] h-7 w-9"
                              >
                                <path
                                  d="M1 0V12C1 20 7 24 16 24H34"
                                  stroke={
                                    isReached
                                      ? "rgba(255,255,255,0.45)"
                                      : "rgba(255,255,255,0.14)"
                                  }
                                  strokeWidth="1.5"
                                />
                              </svg>
                            ) : null}

                            {/* Node Icon */}
                            {step.kind === "trigger" ? (
                              <span
                                className="absolute -left-[35px] flex h-6 w-6 items-center justify-center rounded-full bg-[#1664FF] text-white shadow-[0_0_16px_rgba(22,100,255,0.75)] ring-2 ring-[#60A5FA]/50"
                              >
                                <Zap className="h-3.5 w-3.5 fill-white" aria-hidden="true" />
                              </span>
                            ) : (
                              <span
                                className={`absolute flex h-5 w-5 items-center justify-center rounded-full border bg-[#26272D] transition-all ${
                                  isBranch ? "left-[2px]" : "-left-[33px]"
                                }`}
                                style={{
                                  borderColor: isReached
                                    ? "rgba(255,255,255,0.65)"
                                    : "rgba(255,255,255,0.2)",
                                }}
                              >
                                <span
                                  className="h-1.5 w-1.5 rounded-full transition-colors"
                                  style={{
                                    backgroundColor: isReached
                                      ? "#FFFFFF"
                                      : "transparent",
                                  }}
                                />
                              </span>
                            )}

                            {/* Node Label */}
                            <span
                              className={`text-[14.5px] font-medium tracking-[-0.01em] ${
                                isBranch ? "pl-3" : ""
                              }`}
                              style={{
                                color: isReached ? "#FFFFFF" : "#7A808E",
                              }}
                            >
                              {step.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : null}

              {/* -------- TAB 3: EXECUTIVE BRIEF LIVE MONITORING CARD -------- */}
              {activeIndex === 2 ? (
                <div
                  key="panel-monitor"
                  className="animate-reveal relative min-h-[390px] overflow-hidden rounded-2xl border p-6 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.75)]"
                  style={{
                    backgroundColor: "rgba(38, 39, 45, 0.94)",
                    borderColor: "rgba(255, 255, 255, 0.11)",
                  }}
                >
                  {/* Monospace Header */}
                  <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-white/80">
                    SITE MONITORING
                  </p>

                  {/* 3 Large KPI Stats with Hairline Left Dividers */}
                  <div className="mt-5 grid grid-cols-3 gap-4">
                    {MONITOR_STATS.map((stat) => (
                      <div
                        key={stat.label}
                        className="border-l border-white/12 pl-3.5"
                      >
                        <p className="text-[11.5px] text-[#8B919E]">
                          {stat.label}
                        </p>
                        <p className="mt-1.5 text-[28px] leading-none font-medium tracking-[-0.02em] text-white/55 sm:text-[32px]">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Live Sweeping Gradient Bar Chart ("Daily site runs") */}
                  <div className="mt-8">
                    <p className="text-[13.5px] font-medium text-white">
                      Daily site syncs
                    </p>

                    <div className="mt-4 flex items-end gap-3">
                      {/* Y-Axis Scale */}
                      <div className="flex h-[96px] flex-col justify-between font-mono text-[10px] text-white/35">
                        <span>130</span>
                        <span>0</span>
                      </div>

                      {/* 27 Animated Bars */}
                      <div className="flex h-[96px] flex-1 items-end gap-[4px]">
                        {MONITOR_BARS.map((heightPct, idx) => {
                          const isHighlighted = idx === activeBarIndex;
                          return (
                            <div
                              key={idx}
                              className="flex-1 rounded-[3px] transition-all duration-300"
                              style={{
                                height: `${heightPct}%`,
                                background: isHighlighted
                                  ? "linear-gradient(180deg, #F6A88A 0%, #A78BFA 50%, #38BDF8 100%)"
                                  : "rgba(255, 255, 255, 0.28)",
                                boxShadow: isHighlighted
                                  ? "0 0 18px rgba(96, 165, 250, 0.75)"
                                  : "none",
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* 3 Numbered Live Operations Rows with Subtle Bottom Fade */}
                  <div className="mt-7 divide-y divide-white/[0.06]">
                    {MONITOR_TASKS.map((task, idx) => (
                      <div
                        key={task}
                        className="flex items-center gap-3 py-3 text-[13px]"
                        style={{
                          opacity: idx === 0 ? 0.72 : idx === 1 ? 0.5 : 0.3,
                        }}
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/25 font-mono text-[10px] text-white/70">
                          {idx + 1}
                        </span>
                        <span className="truncate text-white/85">{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
