"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { ABOUT_PHILOSOPHY_TABS } from "@/constants/about";

export function AboutPhilosophyTabs() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ABOUT_PHILOSOPHY_TABS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const active = ABOUT_PHILOSOPHY_TABS[activeIdx];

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
          {/* LEFT COLUMN: Clean Solid Charcoal + Gradient Title + Progress Tabs */}
          <div className="flex flex-col justify-between px-8 py-20 sm:px-12 lg:px-14 lg:py-24">
            <div>
              <p className="text-[12.5px] font-medium text-[#9CA3AF]">
                How we think
              </p>
              <h2 className="section-title mt-4 text-white">
                Software built for
                <br />
                <span className="gradient-text-luminous">
                  how sites actually run.
                </span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#9CA3AF]">
                We combine architectural design discipline with practical AI so
                field teams and executives operate from one dependable source of
                truth.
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
                  Meet our team
                </Link>
              </div>
            </div>

            {/* Bottom 3 Auto-Advancing Tabs */}
            <div className="mt-14 lg:mt-20">
              <div
                className="flex items-center gap-7 border-b"
                style={{ borderColor: "rgba(255, 255, 255, 0.1)" }}
              >
                {ABOUT_PHILOSOPHY_TABS.map((tab, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className="relative cursor-pointer pb-3 text-[13.5px] font-medium transition-colors"
                      style={{ color: isActive ? "#FFFFFF" : "#8B919E" }}
                    >
                      {tab.label}
                      {isActive ? (
                        <span
                          key={`ab-bar-${activeIdx}`}
                          className="animate-progress-6s absolute right-0 bottom-0 left-0 h-[2px]"
                          style={{
                            background: "var(--gradient-brand-bar)",
                            animationDuration: "6.5s",
                          }}
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <p
                key={`ab-desc-${active.id}`}
                className="animate-reveal mt-5 max-w-md text-[14px] leading-relaxed text-[#9CA3AF]"
              >
                {active.description}
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Subtle Blueprint Grid + Ambient Glow + Live Mandate Card */}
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
              className="pointer-events-none absolute top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full opacity-30 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(246,168,138,0.4) 0%, rgba(96,165,250,0.45) 55%, transparent 100%)",
              }}
            />

            <div className="relative z-10 mb-8">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/35">
                {active.blueprintCode}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
                {active.blueprintTitle}
              </p>
            </div>

            <div
              key={active.id}
              className="animate-reveal relative z-10 mx-auto w-full max-w-[440px] rounded-2xl border p-7 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.75)]"
              style={{
                backgroundColor: "rgba(38, 39, 45, 0.94)",
                borderColor: "rgba(255, 255, 255, 0.12)",
              }}
            >
              <span className="inline-flex items-center rounded-full border border-blue-400/25 bg-blue-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-blue-300">
                {active.label}
              </span>

              <h3 className="mt-5 text-[23px] leading-snug font-semibold tracking-[-0.02em] text-white">
                {active.headline}
              </h3>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                {active.commitments.map((item) => (
                  <div
                    key={item.code}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <span className="text-[13px] leading-snug text-white/85">
                      {item.text}
                    </span>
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
