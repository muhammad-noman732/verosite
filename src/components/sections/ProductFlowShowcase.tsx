"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  FileSpreadsheet,
  FileText,
  HardHat,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";

const FLOW_PATHS = [
  {
    id: "boq",
    inputLabel: "BOQs, Invoices & PDFs",
    inputSub: "Excel · CSV · Site Docs",
    outputLabel: "Money Leak Detection",
    outputSub: "7 automated audit scans",
    InputIcon: FileSpreadsheet,
    OutputIcon: ShieldAlert,
    status: "Supplier price drift (+6.8%) detected on concrete → 14,200 KWD/mo recovery flagged",
  },
  {
    id: "evm",
    inputLabel: "Project Budgets & EVM",
    inputSub: "PV · AC · EV · S-Curve",
    outputLabel: "90-Day Cash Forecast",
    outputSub: "Monte Carlo runway model",
    InputIcon: BarChart3,
    OutputIcon: TrendingUp,
    status: "45-day payment delay simulated → Treasury holds 6.8m runway above comfort buffer",
  },
  {
    id: "crew",
    inputLabel: "Payroll & Workforce",
    inputSub: "Attendance · Overtime",
    outputLabel: "Boardroom Report Center",
    outputSub: "PDF · Word · Excel export",
    InputIcon: HardHat,
    OutputIcon: FileText,
    status: "Business Health 85/100 certified → Executive Summary BAL-EXEC-2026 exported",
  },
];

export function ProductFlowShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % FLOW_PATHS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const current = FLOW_PATHS[activeIdx];

  return (
    <div
      className="relative overflow-hidden rounded-[26px] border border-white/10 px-6 py-10 shadow-[0_32px_90px_-28px_rgba(3,18,64,0.45)] sm:px-10 sm:py-14"
      style={{
        background:
          "radial-gradient(ellipse 68% 65% at 50% 45%, rgba(22, 100, 255, 0.36) 0%, rgba(79, 70, 229, 0.16) 40%, rgba(11, 16, 30, 0.98) 82%), #0A0E1A",
      }}
    >
      {/* Subtle Blueprint Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative z-10 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-0">
        {/* LEFT: 3 Real Operational Inputs */}
        <div className="space-y-3.5">
          <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-blue-200/60">
            Operational Inputs
          </p>
          {FLOW_PATHS.map((item, idx) => {
            const Icon = item.InputIcon;
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="flex w-full cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-all duration-300"
                style={{
                  backgroundColor: isActive
                    ? "rgba(255, 255, 255, 0.11)"
                    : "rgba(255, 255, 255, 0.04)",
                  borderColor: isActive
                    ? "rgba(96, 165, 250, 0.65)"
                    : "rgba(255, 255, 255, 0.1)",
                  boxShadow: isActive
                    ? "0 0 28px -6px rgba(59, 130, 246, 0.55)"
                    : "none",
                }}
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors"
                  style={{
                    backgroundColor: isActive
                      ? "#1664FF"
                      : "rgba(255, 255, 255, 0.08)",
                    color: "#FFFFFF",
                  }}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-white">
                    {item.inputLabel}
                  </p>
                  <p className="text-[12px] text-white/55">{item.inputSub}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* CENTER: Animated Flowing Energy Beams + Ballast AI Core */}
        <div className="relative flex flex-col items-center justify-center py-4 lg:w-[280px] lg:py-0">
          <svg
            aria-hidden="true"
            viewBox="0 0 280 220"
            fill="none"
            className="pointer-events-none hidden h-[220px] w-[280px] lg:block"
          >
            <defs>
              <linearGradient id="beamGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="50%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#F6A88A" />
              </linearGradient>
            </defs>

            <path
              d="M0 36 C70 36, 75 110, 140 110 C205 110, 210 36, 280 36"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
            />
            <path
              d="M0 110 L280 110"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
            />
            <path
              d="M0 184 C70 184, 75 110, 140 110 C205 110, 210 184, 280 184"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
            />

            <path
              d={
                activeIdx === 0
                  ? "M0 36 C70 36, 75 110, 140 110 C205 110, 210 36, 280 36"
                  : activeIdx === 1
                    ? "M0 110 L280 110"
                    : "M0 184 C70 184, 75 110, 140 110 C205 110, 210 184, 280 184"
              }
              stroke="url(#beamGrad)"
              strokeWidth="2.4"
              className="animate-flow-line"
            />
          </svg>

          <div className="flex flex-col items-center lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/45 bg-[#0D1630]/95 shadow-[0_0_50px_rgba(22,100,255,0.65)] backdrop-blur-md">
              <span className="absolute -inset-2 animate-pulse rounded-3xl border border-blue-400/20" />
              <BrandMark className="h-9 w-9" />
            </div>
            <span className="mt-2.5 rounded-full border border-white/15 bg-black/50 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-blue-200 backdrop-blur-md">
              Ballast AI OS
            </span>
          </div>
        </div>

        {/* RIGHT: 3 Real Intelligence Outputs */}
        <div className="space-y-3.5">
          <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-blue-200/60 lg:text-right">
            Executive Intelligence
          </p>
          {FLOW_PATHS.map((item, idx) => {
            const Icon = item.OutputIcon;
            const isActive = idx === activeIdx;
            return (
              <button
                key={`${item.id}-out`}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="flex w-full cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-all duration-300"
                style={{
                  backgroundColor: isActive
                    ? "rgba(255, 255, 255, 0.11)"
                    : "rgba(255, 255, 255, 0.04)",
                  borderColor: isActive
                    ? "rgba(167, 139, 250, 0.65)"
                    : "rgba(255, 255, 255, 0.1)",
                  boxShadow: isActive
                    ? "0 0 28px -6px rgba(139, 92, 246, 0.5)"
                    : "none",
                }}
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors"
                  style={{
                    background: isActive
                      ? "var(--gradient-brand-bar)"
                      : "rgba(255, 255, 255, 0.08)",
                    color: "#FFFFFF",
                  }}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-white">
                    {item.outputLabel}
                  </p>
                  <p className="text-[12px] text-white/55">{item.outputSub}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Single Crisp Live Event Pill at Bottom */}
      <div className="relative z-10 mt-9 flex justify-center">
        <div
          key={current.id}
          className="animate-reveal inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/45 px-4 py-2 text-[12.5px] text-white/90 backdrop-blur-md"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span>{current.status}</span>
        </div>
      </div>
    </div>
  );
}
