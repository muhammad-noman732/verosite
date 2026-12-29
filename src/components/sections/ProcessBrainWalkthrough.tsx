"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, CheckCircle2, Sparkles } from "lucide-react";
import { AI_BRAIN_STAGES } from "@/constants/process";

export function ProcessBrainWalkthrough() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % AI_BRAIN_STAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const stage = AI_BRAIN_STAGES[activeIdx];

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
          {/* LEFT COLUMN: Clean Solid Charcoal + 4-Stage AI Brain Selector */}
          <div className="flex flex-col justify-between px-8 py-20 sm:px-12 lg:px-14 lg:py-24">
            <div>
              <p className="text-[12.5px] font-medium text-[#9CA3AF]">
                The AI Business Brain Loop
              </p>
              <h2 className="section-title mt-4 text-white">
                How raw site activity
                <br />
                <span className="gradient-text-luminous">
                  becomes live clarity.
                </span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#9CA3AF]">
                Every day on site runs through four continuous stages -
                eliminating manual reporting while keeping every trade and
                executive aligned.
              </p>

              <div className="mt-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg border px-4 py-2 text-[13px] font-medium text-white transition-all hover:bg-white/15"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    borderColor: "rgba(255, 255, 255, 0.14)",
                  }}
                >
                  See a live walkthrough
                </Link>
              </div>
            </div>

            {/* 4 Interactive Stage Tabs with Animated Gradient Progress Line */}
            <div className="mt-14 lg:mt-20">
              <div
                className="flex flex-wrap items-center gap-6 border-b"
                style={{ borderColor: "rgba(255, 255, 255, 0.1)" }}
              >
                {AI_BRAIN_STAGES.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className="relative cursor-pointer pb-3 text-[13.5px] font-medium transition-colors"
                      style={{ color: isActive ? "#FFFFFF" : "#8B919E" }}
                    >
                      <span className="mr-1.5 font-mono text-[11px] opacity-60">
                        {item.step}
                      </span>
                      {item.label}
                      {isActive ? (
                        <span
                          key={`pr-bar-${activeIdx}`}
                          className="animate-progress-6s absolute right-0 bottom-0 left-0 h-[2px]"
                          style={{ background: "var(--gradient-brand-bar)" }}
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <p
                key={`pr-desc-${stage.id}`}
                className="animate-reveal mt-5 max-w-md text-[14px] leading-relaxed text-[#9CA3AF]"
              >
                <strong className="font-medium text-white">
                  {stage.headline}{" "}
                </strong>
                {stage.description}
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Blueprint Grid + Live AI Brain Processing Card */}
          <div
            className="relative flex flex-col justify-between overflow-hidden border-t border-dashed px-8 py-20 sm:px-12 lg:border-t-0 lg:border-l lg:px-14 lg:py-24"
            style={{
              borderColor: "rgba(255, 255, 255, 0.1)",
              backgroundImage:
                "linear-gradient(to right, rgba(255, 255, 255, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.032) 1px, transparent 1px)",
              backgroundSize: "96px 96px",
            }}
          >
            {/* Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(246,168,138,0.4) 0%, rgba(96,165,250,0.5) 55%, transparent 100%)",
              }}
            />

            <div className="relative z-10 mb-8">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/35">
                {stage.blueprintCode}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
                {stage.blueprintTitle}
              </p>
            </div>

            {/* Live AI Pipeline Stage Card */}
            <div
              key={stage.id}
              className="animate-reveal relative z-10 mx-auto w-full max-w-[450px] space-y-3 rounded-2xl border p-6 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.75)]"
              style={{
                backgroundColor: "rgba(38, 39, 45, 0.94)",
                borderColor: "rgba(255, 255, 255, 0.12)",
              }}
            >
              {/* 1. Incoming Signal */}
              <div className="rounded-xl border border-white/10 bg-[#1B1D24] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                  Incoming Signal · {stage.inputSignal.source}
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/95">
                  {stage.inputSignal.raw}
                </p>
              </div>

              {/* Animated Processing Connector */}
              <div className="flex items-center justify-center gap-2 py-1">
                <ArrowDown className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 font-mono text-[10.5px] text-blue-200">
                  <Sparkles className="h-3 w-3 animate-pulse text-blue-300" aria-hidden="true" />
                  {stage.brainAction}
                </span>
              </div>

              {/* 2. Automated Outputs */}
              <div className="space-y-2.5">
                {stage.outputs.map((out) => (
                  <div
                    key={out.tag}
                    className="flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-500/[0.07] px-3.5 py-3"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                        {out.tag}
                      </span>
                      <p className="mt-0.5 text-[13px] leading-snug text-white/90">
                        {out.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
