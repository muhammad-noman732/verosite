"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ProcessVisualWalkthrough() {
  const [paymentPosted, setPaymentPosted] = useState(false);
  const [evmView, setEvmView] = useState<"projects" | "indices" | "forecast">(
    "projects"
  );
  const [leakMitigated, setLeakMitigated] = useState(true);
  const [exportFormat, setExportFormat] = useState<"PDF" | "Word" | "Excel">(
    "PDF"
  );

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* ================================================================
          STAGE 01: AI BUSINESS BRAIN - LIVE QUERY & BOQ INTELLIGENCE
         ================================================================ */}
      <ScrollReveal>
        <div
          id="step-01"
          className="overflow-hidden rounded-[28px] border border-[#1664FF]/12 p-6 sm:p-10 lg:p-14"
          style={{
            background:
              "linear-gradient(145deg, #EAF2FF 0%, #F5F9FF 50%, #FFFFFF 100%)",
          }}
        >
          <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
            <div>
              <span className="inline-flex items-center rounded-full border border-[#1664FF]/20 bg-white/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1664FF]">
                01 · AI Business Brain
              </span>
              <h2 className="mt-4 text-[28px] leading-[1.12] font-semibold tracking-[-0.03em] text-[#0F1117] sm:text-[36px]">
                Query your live construction ledger in plain English.
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-relaxed text-[#4B5563]">
                Upload BOQ Excel files, PDF quotes, or supplier invoices - ask
                Ballast AI to simulate 45-day payment delays or post governed
                ledger entries with executive approval.
              </p>

              <ul className="mt-6 space-y-2.5 text-[14.5px] text-[#0F1117]">
                {[
                  "Connected directly to your live operational database",
                  "Reads Excel, PDF, CSV, BOQ & invoice attachments",
                  "Executive authorization guardrails on financial writes",
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <Check
                      className="h-4 w-4 text-[#1664FF]"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Large Interactive AI Business Brain Window */}
            <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_24px_65px_-20px_rgba(22,100,255,0.2)]">
              <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#FAFBFD] px-5 py-3.5">
                <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0F1117]">
                  <Sparkles className="h-4 w-4 text-[#1664FF]" aria-hidden="true" />
                  Ballast AI Business Brain
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-emerald-700">
                  Live Operational DB
                </span>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                {/* User Message */}
                <div className="ml-auto max-w-[88%] rounded-xl bg-[#F3F6FC] px-4 py-3 text-[13.5px] text-[#0F1117]">
                  “We paid 9,400 KWD to Gulf Cement Co. today for Al Noor
                  Residential Tower. Post it and check project CPI.”
                </div>

                {/* AI Governed Response */}
                <div className="rounded-xl border border-[#1664FF]/20 bg-[#F8FAFF] p-4">
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.12em] text-[#1664FF]">
                    <span>✦ Ballast Governance Check</span>
                    <span>Cost Code 03-3000</span>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#374151]">
                    Ready to log <strong>9,400.000 KWD</strong> to Gulf Cement
                    Co. on <strong>Al Noor Tower</strong>. Updated project CPI
                    remains healthy at <strong>1.04</strong> (+3.1M KWD buffer).
                  </p>
                </div>

                {/* Attached Document Pill + Action */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-4">
                  <span className="inline-flex items-center gap-1.5 text-[12px] text-[#6B7280]">
                    <FileSpreadsheet
                      className="h-4 w-4 text-[#1664FF]"
                      aria-hidden="true"
                    />
                    BOQ_AlNoor_Rev4.xlsx · Verified
                  </span>
                  <button
                    type="button"
                    onClick={() => setPaymentPosted((v) => !v)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-[12.5px] font-medium text-white transition-all"
                    style={{
                      backgroundColor: paymentPosted ? "#059669" : "#1664FF",
                    }}
                  >
                    {paymentPosted ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Authorized &amp; Posted
                      </>
                    ) : (
                      <>
                        Authorize Ledger Write
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* ================================================================
          STAGE 02: COST & SCHEDULE VARIANCE (EVM, CPI, SPI, EAC)
         ================================================================ */}
      <ScrollReveal>
        <div
          id="step-02"
          className="overflow-hidden rounded-[28px] border border-[#6366F1]/14 p-6 sm:p-10 lg:p-14"
          style={{
            background:
              "linear-gradient(145deg, #F1EDFF 0%, #F9F7FF 52%, #FFFFFF 100%)",
          }}
        >
          <div className="grid items-center gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-14">
            {/* Interactive EVM Dashboard Mockup */}
            <div className="order-2 overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_24px_65px_-20px_rgba(99,102,241,0.2)] lg:order-1">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] bg-[#FAFBFD] px-5 py-3.5">
                <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0F1117]">
                  <BarChart3 className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
                  Cost &amp; Schedule Variance (EVM)
                </span>
                <div className="flex items-center gap-1 rounded-lg bg-[#EEF2FF] p-0.5 text-[11px] font-medium">
                  {(
                    [
                      ["projects", "Projects"],
                      ["indices", "CPI / SPI"],
                      ["forecast", "EAC"],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setEvmView(key)}
                      className="cursor-pointer rounded-md px-2.5 py-1 transition-all"
                      style={{
                        backgroundColor:
                          evmView === key ? "#FFFFFF" : "transparent",
                        color: evmView === key ? "#4F46E5" : "#6B7280",
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                {evmView === "projects" ? (
                  <div key="evm-p" className="animate-reveal space-y-3">
                    {[
                      {
                        name: "Al Noor Residential Tower",
                        status: "ON_TRACK",
                        bac: "12.40M KWD",
                        cpi: "CPI 1.04",
                        tone: "emerald",
                      },
                      {
                        name: "Coastal Commercial Hub",
                        status: "AT_RISK",
                        bac: "8.90M KWD",
                        cpi: "CPI 0.94",
                        tone: "amber",
                      },
                      {
                        name: "Salmiya Civic Infrastructure",
                        status: "ON_TRACK",
                        bac: "6.25M KWD",
                        cpi: "CPI 1.08",
                        tone: "emerald",
                      },
                    ].map((proj) => (
                      <div
                        key={proj.name}
                        className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.06] bg-[#FAFBFD] px-4 py-3"
                      >
                        <div>
                          <p className="text-[13.5px] font-semibold text-[#0F1117]">
                            {proj.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-[#6B7280]">
                            Budget (BAC): {proj.bac}
                          </p>
                        </div>
                        <div className="text-right">
                          <span
                            className="inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                            style={{
                              backgroundColor:
                                proj.tone === "emerald"
                                  ? "rgba(16,185,129,0.12)"
                                  : "rgba(245,158,11,0.15)",
                              color:
                                proj.tone === "emerald" ? "#047857" : "#B45309",
                            }}
                          >
                            {proj.status}
                          </span>
                          <p className="mt-1 font-mono text-[11.5px] font-semibold text-[#0F1117]">
                            {proj.cpi}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : evmView === "indices" ? (
                  <div key="evm-i" className="animate-reveal grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-[#F4F8FF] p-4">
                      <p className="font-mono text-[10.5px] uppercase text-[#1664FF]">
                        Cost Performance (CPI)
                      </p>
                      <p className="mt-1.5 text-[30px] font-semibold text-[#0F1117]">
                        1.04
                      </p>
                      <p className="mt-1 text-[12px] text-emerald-700">
                        Above 1.00 target · Under budget
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F6F4FF] p-4">
                      <p className="font-mono text-[10.5px] uppercase text-[#4F46E5]">
                        Schedule Index (SPI)
                      </p>
                      <p className="mt-1.5 text-[30px] font-semibold text-[#0F1117]">
                        0.98
                      </p>
                      <p className="mt-1 text-[12px] text-[#525866]">
                        Within 2% of baseline S-Curve
                      </p>
                    </div>
                  </div>
                ) : (
                  <div key="evm-f" className="animate-reveal space-y-3">
                    <div className="flex items-center justify-between rounded-xl bg-[#FAFBFD] px-4 py-3 text-[13.5px]">
                      <span className="text-[#525866]">Budget at Completion (BAC)</span>
                      <span className="font-mono font-semibold text-[#0F1117]">
                        27.55M KWD
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-[#FAFBFD] px-4 py-3 text-[13.5px]">
                      <span className="text-[#525866]">Estimate at Completion (EAC)</span>
                      <span className="font-mono font-semibold text-[#1664FF]">
                        26.49M KWD
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 text-[13.5px]">
                      <span className="font-medium text-emerald-800">
                        Variance at Completion (VAC)
                      </span>
                      <span className="font-mono font-semibold text-emerald-700">
                        +1.06M KWD Surplus
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="inline-flex items-center rounded-full border border-[#6366F1]/20 bg-white/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F46E5]">
                02 · Cost &amp; Schedule EVM
              </span>
              <h2 className="mt-4 text-[28px] leading-[1.12] font-semibold tracking-[-0.03em] text-[#0F1117] sm:text-[36px]">
                Earned Value &amp; S-Curves updated automatically.
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-relaxed text-[#4B5563]">
                Compare Planned Value, Actual Cost, and Earned Value across
                every Main Contractor and Subcontractor job - with live CPI,
                SPI, and EAC completion forecasts.
              </p>

              <ul className="mt-6 space-y-2.5 text-[14.5px] text-[#0F1117]">
                {[
                  "Switch instantly between Projects & S-Curve views",
                  "Real-time CPI / SPI indices against 1.00 target",
                  "Projected Variance at Completion (VAC) per job",
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <Check
                      className="h-4 w-4 text-[#4F46E5]"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* ================================================================
          STAGE 03: MONEY LEAK DETECTION & 90-DAY CASH RUNWAY
         ================================================================ */}
      <ScrollReveal>
        <div
          id="step-03"
          className="overflow-hidden rounded-[28px] border border-[#EA580C]/14 p-6 sm:p-10 lg:p-14"
          style={{
            background:
              "linear-gradient(145deg, #FFF2EB 0%, #FFF9F5 52%, #FFFFFF 100%)",
          }}
        >
          <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
            <div>
              <span className="inline-flex items-center rounded-full border border-[#EA580C]/20 bg-white/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                03 · Money Leak &amp; Cash Runway
              </span>
              <h2 className="mt-4 text-[28px] leading-[1.12] font-semibold tracking-[-0.03em] text-[#0F1117] sm:text-[36px]">
                Stop margin waste before it drains cashflow.
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-relaxed text-[#4B5563]">
                Seven automated audit heuristics continuously scan supplier
                invoices, overtime loads, and treasury outflows - protecting
                your 90-day cash runway.
              </p>

              <ul className="mt-6 space-y-2.5 text-[14.5px] text-[#0F1117]">
                {[
                  "Flags vendor price drift above 5% automatically",
                  "Monitors overtime exposure across site departments",
                  "Monte Carlo 90-day treasury runway forecasting",
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <Check
                      className="h-4 w-4 text-[#EA580C]"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Money Leak & Recovery Mockup */}
            <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_24px_65px_-20px_rgba(234,88,12,0.18)]">
              <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#FAFBFD] px-5 py-3.5">
                <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0F1117]">
                  <TrendingUp
                    className="h-4 w-4 text-[#EA580C]"
                    aria-hidden="true"
                  />
                  Money Leak Engine · 7 / 7 Active
                </span>
                <button
                  type="button"
                  onClick={() => setLeakMitigated((v) => !v)}
                  className="cursor-pointer rounded-full border border-black/10 bg-white px-3 py-1 font-mono text-[10.5px] font-medium text-[#0F1117] transition-colors hover:bg-[#F3F4F6]"
                >
                  {leakMitigated ? "Show Raw Anomaly" : "Apply Recovery Plan"}
                </button>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div
                  className="flex items-start gap-3 rounded-xl border p-4 transition-colors"
                  style={{
                    backgroundColor: leakMitigated ? "#ECFDF5" : "#FFFBEB",
                    borderColor: leakMitigated
                      ? "rgba(16, 185, 129, 0.25)"
                      : "rgba(245, 158, 11, 0.3)",
                  }}
                >
                  {leakMitigated ? (
                    <Sparkles
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <ShieldAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                      aria-hidden="true"
                    />
                  )}
                  <div className="text-[13.5px]">
                    <p className="font-semibold text-[#0F1117]">
                      {leakMitigated
                        ? "Recovery Triggered: 14,200 KWD / mo Protected"
                        : "Critical Anomaly: Ready-Mix Concrete Drift (+6.8%)"}
                    </p>
                    <p className="mt-0.5 text-[#525866]">
                      {leakMitigated
                        ? "Rate-lock alert sent to procurement · 90-day cash runway steady at 8.4 months."
                        : "Gulf Cement Co. unit rate exceeded contracted BOQ baseline across 3 invoices."}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-[#F8F9FB] p-3.5">
                    <p className="text-[11px] text-[#6B7280]">Cash Runway</p>
                    <p className="mt-1 font-mono text-[19px] font-semibold text-[#1664FF]">
                      8.4 mo
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F8F9FB] p-3.5">
                    <p className="text-[11px] text-[#6B7280]">Recovery / Yr</p>
                    <p className="mt-1 font-mono text-[19px] font-semibold text-emerald-700">
                      170K KWD
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F8F9FB] p-3.5">
                    <p className="text-[11px] text-[#6B7280]">Audit Scans</p>
                    <p className="mt-1 font-mono text-[19px] font-semibold text-[#0F1117]">
                      7 / 7
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* ================================================================
          STAGE 04: BUSINESS HEALTH (85/100) & BOARDROOM REPORT CENTER
         ================================================================ */}
      <ScrollReveal>
        <div
          id="step-04"
          className="overflow-hidden rounded-[28px] border border-emerald-600/14 p-6 sm:p-10 lg:p-14"
          style={{
            background:
              "linear-gradient(145deg, #ECFDF5 0%, #F0F9FF 52%, #FFFFFF 100%)",
          }}
        >
          <div className="grid items-center gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-14">
            {/* Interactive Executive Report Center Mockup */}
            <div className="order-2 overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_24px_65px_-20px_rgba(16,185,129,0.2)] lg:order-1">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] bg-[#FAFBFD] px-5 py-3.5">
                <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0F1117]">
                  <FileText
                    className="h-4 w-4 text-emerald-600"
                    aria-hidden="true"
                  />
                  Executive Report Center · BAL-EXEC-2026
                </span>
                <div className="flex items-center gap-1">
                  {(["PDF", "Word", "Excel"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setExportFormat(fmt)}
                      className="cursor-pointer rounded-md px-2.5 py-1 font-mono text-[10.5px] font-medium transition-colors"
                      style={{
                        backgroundColor:
                          exportFormat === fmt ? "#059669" : "#F3F4F6",
                        color: exportFormat === fmt ? "#FFFFFF" : "#4B5563",
                      }}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-[#ECFDF5] p-3.5">
                    <p className="text-[11px] text-[#6B7280]">Business Health</p>
                    <p className="mt-1 text-[22px] font-semibold text-emerald-700">
                      85/100
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F4F8FF] p-3.5">
                    <p className="text-[11px] text-[#6B7280]">Budget Buffer</p>
                    <p className="mt-1 text-[22px] font-semibold text-[#1664FF]">
                      +3.1M
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F6F7FB] p-3.5">
                    <p className="text-[11px] text-[#6B7280]">Precision</p>
                    <p className="mt-1 font-mono text-[18px] font-semibold text-[#0F1117]">
                      KWD .000
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-black/[0.06] bg-[#FAFBFD] p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1664FF]">
                    Boardroom Confidential · {exportFormat} Export Ready
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#374151]">
                    Enterprise health rated <strong>HEALTHY (85/100)</strong>{" "}
                    across Financial, Workforce, Project, Risk, Cash Flow, and
                    Operational dimensions. Certified by live PostgreSQL ledger.
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between text-[12px] text-[#6B7280]">
                  <span>4 Templates: Executive · CFO · Cash Flow · Sites</span>
                  <span className="font-medium text-emerald-700">
                    Ready as .{exportFormat === "Word" ? "docx" : exportFormat === "Excel" ? "xlsx" : "pdf"} ✓
                  </span>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="inline-flex items-center rounded-full border border-emerald-600/20 bg-white/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                04 · Report Center
              </span>
              <h2 className="mt-4 text-[28px] leading-[1.12] font-semibold tracking-[-0.03em] text-[#0F1117] sm:text-[36px]">
                Boardroom dossiers in one click.
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-relaxed text-[#4B5563]">
                Generate certified Executive Summaries, CFO Audits, and Cash
                Flow Statements directly from your live database - formatted to
                boardroom standards.
              </p>

              <ul className="mt-6 space-y-2.5 text-[14.5px] text-[#0F1117]">
                {[
                  "Export to PDF, Word (.docx), and Excel (.xlsx)",
                  "3-decimal KWD Fils financial precision",
                  "6-dimensional Business Health Engine scoring",
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <Check
                      className="h-4 w-4 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
