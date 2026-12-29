import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  ClipboardCheck,
  HardHat,
  KanbanSquare,
  Plus,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { PAGE_SEO } from "@/constants/seo";
import { PROCESS_FAQS } from "@/constants/process";
import { ROLE_VIEWS } from "@/constants/boards";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ProcessVisualWalkthrough } from "@/components/sections/ProcessVisualWalkthrough";

export const metadata: Metadata = {
  title: PAGE_SEO.process.title,
  description: PAGE_SEO.process.description,
  openGraph: {
    title: PAGE_SEO.process.title,
    description: PAGE_SEO.process.description,
  },
};

const SIDEBAR_MODULES = [
  { label: "Executive Dashboard", Icon: BarChart3, active: true },
  { label: "Cost & Schedule EVM", Icon: ClipboardCheck, active: false },
  { label: "AI Business Brain", Icon: Sparkles, active: false },
  { label: "Cash Flow & Payroll", Icon: HardHat, active: false },
  { label: "Money Leak Detection", Icon: ShieldCheck, active: false },
  { label: "Report Center (PDF)", Icon: KanbanSquare, active: false },
];

export default function ProcessPage() {
  return (
    <div className="bg-white text-[#0F1117]">
      {/* ================================================================
          1. PRODUCT-FIRST EDITORIAL HERO + FULL DASHBOARD OVERVIEW FRAME
         ================================================================ */}
      <section
        className="relative overflow-hidden border-b border-black/[0.07]"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 0%, rgba(22, 100, 255, 0.11) 0%, rgba(129, 140, 248, 0.07) 38%, #FFFFFF 82%)",
        }}
      >
        <div className="mx-auto max-w-[1160px] border-x border-black/[0.07] px-6 pt-16 pb-20 sm:px-10 sm:pt-24 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="animate-reveal inline-flex items-center gap-2 rounded-full border border-[#1664FF]/20 bg-white px-4 py-1.5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#1664FF] shadow-xs">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#1664FF]" />
              How Ballast AI Works
            </span>

            <h1 className="animate-reveal-delay-1 mx-auto mt-6 text-[40px] leading-[1.06] font-semibold tracking-[-0.035em] text-[#0F1117] sm:text-[56px]">
              One AI Business OS for{" "}
              <span className="gradient-text-cobalt">
                every project &amp; margin.
              </span>
            </h1>

            <p className="animate-reveal-delay-2 mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-[#4B5563]">
              See how Ballast AI connects Earned Value Management, Money Leak
              Detection, 90-day cash runway forecasting, and boardroom PDF/Excel
              reporting into one live construction operating system.
            </p>

            {/* Quick-Jump Step Pills */}
            <div className="animate-reveal-delay-3 mt-8 flex flex-wrap items-center justify-center gap-2.5">
              {[
                { n: "01", label: "AI Business Brain", href: "#step-01" },
                { n: "02", label: "Cost & Schedule EVM", href: "#step-02" },
                { n: "03", label: "Money Leak Detection", href: "#step-03" },
                { n: "04", label: "Report Center", href: "#step-04" },
              ].map((item) => (
                <a
                  key={item.n}
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-2 text-[13.5px] font-medium text-[#0F1117] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1664FF]/40 hover:text-[#1664FF]"
                >
                  <span className="font-mono text-[11px] font-semibold text-[#1664FF]">
                    {item.n}
                  </span>
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* FULL-APP PRODUCT OVERVIEW FRAME (PROMOTES THE PRODUCT IMMEDIATELY) */}
          <div className="animate-reveal-delay-3 mt-14 overflow-hidden rounded-2xl border border-black/10 bg-[#12141B] text-white shadow-[0_32px_90px_-28px_rgba(15,23,42,0.35)]">
            {/* Browser / App Window Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#181B24] px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="ml-3 font-mono text-[11px] text-white/65">
                  app.verosite.io / northbridge-tower / daily-command
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Live Workspace Sync
              </span>
            </div>

            {/* App Shell: Left Sidebar + Right Live Workspace */}
            <div className="grid lg:grid-cols-[220px_1fr]">
              {/* Left Sidebar */}
              <aside className="hidden border-r border-white/10 bg-[#151821] p-4 lg:block">
                <p className="mb-3 px-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                  Site Modules
                </p>
                <ul className="space-y-1">
                  {SIDEBAR_MODULES.map((mod) => {
                    const Icon = mod.Icon;
                    return (
                      <li
                        key={mod.label}
                        className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-medium"
                        style={{
                          backgroundColor: mod.active
                            ? "rgba(22, 100, 255, 0.2)"
                            : "transparent",
                          color: mod.active
                            ? "#FFFFFF"
                            : "rgba(255,255,255,0.6)",
                        }}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{mod.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </aside>

              {/* Main Workspace Content */}
              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-blue-300">
                      BALLAST AI · LIVE EXECUTIVE DASHBOARD
                    </p>
                    <h2 className="mt-1 text-[20px] font-semibold text-white">
                      Zenith Construction Group - All Projects Overview
                    </h2>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1664FF] px-3.5 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-[#0E52DB]"
                  >
                    Book Live Walkthrough
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                {/* 4 KPI Summary Tiles (Real Ballast AI Metrics) */}
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: "Budget Buffer", value: "+3.1M", sub: "KWD · Under BAC" },
                    { label: "Cost Index (CPI)", value: "1.04", sub: "Target ≥ 1.00" },
                    { label: "Business Health", value: "85/100", sub: "Healthy Rating" },
                    { label: "Leak Engine", value: "7 / 7", sub: "Audit Scans Live" },
                  ].map((k) => (
                    <div
                      key={k.label}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                    >
                      <p className="text-[11px] text-white/50">{k.label}</p>
                      <p className="mt-1 text-[22px] font-semibold text-white">
                        {k.value}
                      </p>
                      <p className="mt-0.5 font-mono text-[10.5px] text-blue-300">
                        {k.sub}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Embedded Ballast Insight Banner */}
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-blue-400/25 bg-blue-500/10 p-4">
                  <Sparkles
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
                    aria-hidden="true"
                  />
                  <p className="text-[13px] leading-relaxed text-white/85">
                    <strong className="text-white">✦ Ballast Insight: </strong>
                    Al Noor Tower is tracking 4.2% under budget (CPI 1.04).
                    Supplier price drift (+6.8%) detected on ready-mix concrete
                    - 14,200 KWD/mo recovery opportunity flagged in Money Leak
                    Detection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          2. FOUR INTERACTIVE VISUAL PRODUCT WALKTHROUGH STAGES
         ================================================================ */}
      <section className="border-b border-black/[0.07] bg-white">
        <div className="mx-auto max-w-[1160px] border-x border-black/[0.07] px-6 py-20 sm:px-10 lg:px-12">
          <ProcessVisualWalkthrough />
        </div>
      </section>

      {/* ================================================================
          3. BUILT FOR EVERY SEAT ON SITE (PROMOTES ROLE VALUE CLEARLY)
         ================================================================ */}
      <section className="border-b border-black/[0.07] bg-white">
        <div className="mx-auto max-w-[1160px] border-x border-black/[0.07]">
          <div className="border-b border-black/[0.07] px-6 py-16 sm:px-10 lg:px-12">
            <ScrollReveal className="max-w-xl">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#1664FF]">
                Built for Every Role
              </p>
              <h2 className="mt-2.5 text-[30px] leading-[1.12] font-semibold tracking-[-0.03em] text-[#0F1117] sm:text-[38px]">
                One live dataset,{" "}
                <span className="font-normal text-[#6B7280]">
                  tailored to every team.
                </span>
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid divide-y divide-black/[0.07] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {ROLE_VIEWS.map((view, idx) => (
              <div
                key={view.role}
                className="panel-hover-beam flex flex-col justify-between p-8 sm:p-10"
                style={{
                  background:
                    idx === 0
                      ? "linear-gradient(180deg, #F4F8FF 0%, #FFFFFF 100%)"
                      : idx === 1
                        ? "linear-gradient(180deg, #F6F4FF 0%, #FFFFFF 100%)"
                        : "linear-gradient(180deg, #FFF6F2 0%, #FFFFFF 100%)",
                }}
              >
                <ScrollReveal delayMs={idx * 80} className="relative z-10">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#1664FF]">
                    {view.focus}
                  </p>
                  <h3 className="mt-2.5 text-[20px] font-semibold tracking-[-0.02em] text-[#0F1117]">
                    {view.role}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#4B5563]">
                    {view.description}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-black/[0.06] pt-5">
                    {view.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2.5 text-[13.5px] text-[#0F1117]"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-[#1664FF]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          4. CLEAN FAQ + BOOK A LIVE DEMO BAND
         ================================================================ */}
      <section className="bg-[#FAFBFD]">
        <div className="mx-auto max-w-[1160px] border-x border-black/[0.07] px-6 py-24 sm:px-10 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <ScrollReveal>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#1664FF]">
                FAQ
              </p>
              <h2 className="mt-2.5 text-[28px] font-semibold tracking-[-0.03em] text-[#0F1117] sm:text-[34px]">
                Common questions.
              </h2>
            </ScrollReveal>

            <ScrollReveal delayMs={70}>
              <div className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
                {PROCESS_FAQS.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                      <span className="text-[15.5px] font-semibold text-[#0F1117]">
                        {faq.question}
                      </span>
                      <Plus
                        className="accordion-plus h-4 w-4 shrink-0 text-[#1664FF] transition-transform duration-200"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#525866]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delayMs={90} className="mt-20">
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-black/[0.08] bg-white p-8 shadow-xs sm:flex-row sm:items-center sm:p-10">
              <div>
                <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0F1117] sm:text-[26px]">
                  See VeroSite configured for your own jobsites.
                </h3>
                <p className="mt-1 text-[14.5px] text-[#525866]">
                  Pick a 20-minute slot on our calendar for a live product
                  walkthrough.
                </p>
              </div>
              <Link href="/contact" className="btn-primary shrink-0">
                Book a Live Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
