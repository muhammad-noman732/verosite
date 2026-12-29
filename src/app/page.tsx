import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PAGE_SEO } from "@/constants/seo";
import { HOME_FINAL_CTA } from "@/constants/home";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { HeroWordReveal } from "@/components/ui/HeroWordReveal";
import { HeroPromptBox } from "@/components/sections/HeroPromptBox";
import { TrustedMarquee } from "@/components/sections/TrustedMarquee";
import { LiveWorkflowDemo } from "@/components/sections/LiveWorkflowDemo";
import { ProductFlowShowcase } from "@/components/sections/ProductFlowShowcase";
import { BentoTestimonials } from "@/components/sections/BentoTestimonials";

export const metadata: Metadata = {
  title: PAGE_SEO.home.title,
  description: PAGE_SEO.home.description,
  openGraph: {
    title: PAGE_SEO.home.title,
    description: PAGE_SEO.home.description,
  },
};

export default function HomePage() {
  return (
    <>
      {/* ================================================================
          1. MINDCLOUD-EXACT ATMOSPHERIC GRADIENT HERO + CONTINUOUS RAILS
         ================================================================ */}
      <section className="mindcloud-hero-gradient relative -mt-[72px] overflow-hidden pt-[156px] pb-24 sm:pt-[176px] sm:pb-32">
        {/* Continuous vertical side rails aligned to max-w-[1160px] */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-[1160px] -translate-x-1/2 border-x border-white/[0.09]"
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-6 text-center sm:px-10">
          {/* Glowing Glass Top Announcement Pill */}
          <div className="animate-reveal inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] py-1 pr-1.5 pl-4 text-[12.5px] text-white/90 shadow-[0_8px_30px_rgba(0,0,0,0.22)] backdrop-blur-md">
            <span>Powered by Ballast AI · Construction Business OS</span>
            <Link
              href="/process"
              className="rounded-full bg-white/15 px-3 py-1 text-[11.5px] font-medium text-white transition-colors hover:bg-white/25"
            >
              See how it works
            </Link>
          </div>

          {/* Word-by-Word Animated 2-Line White Headline */}
          <HeroWordReveal
            line1="Command every project."
            line2="Protect every margin."
          />

          {/* Concise Centered Subcopy (appears smoothly after words finish) */}
          <p
            className="animate-reveal mx-auto mt-5 max-w-xl text-[15.5px] leading-relaxed text-white/80 sm:text-[16.5px]"
            style={{ animationDelay: "740ms" }}
          >
            VeroSite brings Ballast AI to your construction group - uniting
            Earned Value Management, Money Leak Detection, 90-day cash runway
            forecasting, and certified boardroom reports in one live OS.
          </p>

          {/* Interactive White Prompt Box with Circular Blue Arrow */}
          <div className="animate-reveal" style={{ animationDelay: "900ms" }}>
            <HeroPromptBox />
          </div>
        </div>
      </section>

      {/* RUNNING TRUSTED BUILDERS MARQUEE (CONTINUOUS SIDE RAILS) */}
      <TrustedMarquee />

      {/* ================================================================
          2. MINDCLOUD-STYLE DARK AI WORKFLOW (3 LIVE ANIMATED TABS)
         ================================================================ */}
      <LiveWorkflowDemo />

      {/* ================================================================
          3. INTERACTIVE END-TO-END CONSTRUCTION PRODUCT FLOW
         ================================================================ */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] border-x border-black/[0.07] px-6 py-24 sm:px-10 lg:px-12">
          <ScrollReveal className="mx-auto mb-10 max-w-xl text-center">
            <h2
              className="section-title"
              style={{ color: "var(--color-ink-dark)" }}
            >
              Field to office,{" "}
              <span className="font-normal text-[#6B7280]">in real time.</span>
            </h2>
            <p
              className="mt-3 text-[15px]"
              style={{ color: "var(--color-ink-muted-light)" }}
            >
              Every daily log, delivery, and safety check flows automatically
              through one core engine.
            </p>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <ProductFlowShowcase />
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================
          4. BESPOKE ASYMMETRIC CAPABILITIES SHOWCASE (FLUSH HAIRLINE GRID)
         ================================================================ */}
      <section className="border-y border-black/[0.07] bg-white">
        <div className="mx-auto max-w-[1160px] border-x border-black/[0.07]">
          {/* Section Header */}
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-black/[0.07] px-6 py-16 sm:px-10 lg:px-12">
            <div className="max-w-lg">
              <p className="text-[12.5px] font-medium text-[#1664FF]">
                Built for active jobsites
              </p>
              <h2 className="mt-2.5 text-[30px] leading-[1.12] font-semibold tracking-[-0.03em] text-[#0F1117] sm:text-[38px]">
                Every daily routine,{" "}
                <span className="font-normal text-[#6B7280]">
                  one clear system.
                </span>
              </h2>
            </div>

            <Link
              href="/boards"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0F1117] transition-colors hover:text-[#1664FF]"
            >
              See all boards
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Row 1: Two Rich Luminous Gradient Feature Panels (50 / 50 Flush Split) */}
          <div className="grid divide-y divide-black/[0.07] border-b border-black/[0.07] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {/* Panel A: EVM & Budget Variance - Luminous Cobalt-Sky Gradient Surface */}
            <div
              className="panel-hover-beam group flex flex-col justify-between p-8 sm:p-10"
              style={{
                background:
                  "linear-gradient(150deg, #E8F1FF 0%, #F4F8FF 48%, #FFFFFF 100%)",
              }}
            >
              <ScrollReveal className="relative z-10">
                <span className="inline-flex items-center rounded-full border border-[#1664FF]/20 bg-[#1664FF]/10 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#1664FF]">
                  01 / EVM &amp; Cost Variance
                </span>
                <h3 className="mt-3.5 text-[22px] font-semibold tracking-[-0.025em] text-[#0F1117]">
                  Live Earned Value, CPI &amp; S-Curves.
                </h3>
                <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-[#4B5563]">
                  Track Planned Value, Actual Cost, and Estimate at Completion
                  across every active contract in real time.
                </p>
              </ScrollReveal>

              {/* Embedded Minimal EVM UI Preview */}
              <ScrollReveal delayMs={60} className="relative z-10 mt-7">
                <div className="overflow-hidden rounded-2xl border border-[#1664FF]/15 bg-white/95 p-4 shadow-[0_18px_45px_-20px_rgba(22,100,255,0.22)] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#1664FF]/35 group-hover:shadow-[0_24px_55px_-18px_rgba(22,100,255,0.3)]">
                  <div className="flex items-center justify-between border-b border-black/[0.06] pb-3 text-[12px]">
                    <span className="inline-flex items-center gap-2 font-semibold text-[#0F1117]">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                      Al Noor Tower · EVM Ledger
                    </span>
                    <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-700">
                      CPI 1.04 · Healthy
                    </span>
                  </div>
                  <div className="mt-3 space-y-2 text-[12.5px]">
                    <div className="flex items-center justify-between rounded-lg bg-[#F4F7FF] px-3 py-2 transition-colors group-hover:bg-[#EBF2FF]">
                      <span className="text-[#4B5563]">Budget Buffer</span>
                      <span className="font-mono font-semibold text-[#0F1117]">
                        +3.1M KWD
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-[#F4F7FF] px-3 py-2 transition-colors group-hover:bg-[#EBF2FF]">
                      <span className="text-[#4B5563]">Schedule Index (SPI)</span>
                      <span className="font-mono font-semibold text-[#0F1117]">
                        0.98 · On Critical Path
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-[#F4F7FF] px-3 py-2 transition-colors group-hover:bg-[#EBF2FF]">
                      <span className="text-[#4B5563]">Estimate at Completion</span>
                      <span className="font-mono font-semibold text-[#0F1117]">
                        11.84M KWD (Under BAC)
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Panel B: Business Health Engine - Luminous Lavender-to-Peach Gradient Surface */}
            <div
              className="panel-hover-beam group flex flex-col justify-between p-8 sm:p-10"
              style={{
                background:
                  "linear-gradient(150deg, #F2EEFF 0%, #FAF7FF 48%, #FFF4EE 100%)",
              }}
            >
              <ScrollReveal delayMs={80} className="relative z-10">
                <span className="inline-flex items-center rounded-full border border-[#6366F1]/20 bg-[#6366F1]/10 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#4F46E5]">
                  02 / Business Health Engine
                </span>
                <h3 className="mt-3.5 text-[22px] font-semibold tracking-[-0.025em] text-[#0F1117]">
                  6-dimensional enterprise scoring.
                </h3>
                <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-[#4B5563]">
                  Live scoring across treasury, project milestones, workforce
                  attendance, and supplier risk - benchmarked to 85/100.
                </p>
              </ScrollReveal>

              {/* Embedded Animated Health Engine Preview */}
              <ScrollReveal delayMs={140} className="relative z-10 mt-7">
                <div className="overflow-hidden rounded-2xl border border-[#6366F1]/15 bg-white/95 p-4 shadow-[0_18px_45px_-20px_rgba(99,102,241,0.22)] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#6366F1]/35 group-hover:shadow-[0_24px_55px_-18px_rgba(99,102,241,0.3)]">
                  <div className="mb-3 flex items-center justify-between border-b border-black/[0.06] pb-3 text-[12px]">
                    <span className="font-semibold text-[#0F1117]">
                      Enterprise Health Rating
                    </span>
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
                      85 / 100 · HEALTHY
                    </span>
                  </div>
                  <div className="space-y-3.5">
                    <div>
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-medium text-[#0F1117]">
                          Financial &amp; Cash Flow Health
                        </span>
                        <span className="font-mono text-[10.5px] font-medium text-[#1664FF]">
                          91 / 100
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EEF2FF]">
                        <div
                          className="bar-shimmer h-full w-[91%] rounded-full"
                          style={{ background: "var(--gradient-brand-bar)" }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-medium text-[#0F1117]">
                          Workforce &amp; Payroll Utilization
                        </span>
                        <span className="font-mono text-[10.5px] font-medium text-[#4F46E5]">
                          84 / 100
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EEF2FF]">
                        <div
                          className="h-full w-[84%] rounded-full"
                          style={{
                            background:
                              "linear-gradient(90deg, #4F46E5 0%, #3B82F6 100%)",
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-medium text-[#0F1117]">
                          Project Delivery &amp; Risk Health
                        </span>
                        <span className="font-mono text-[10.5px] font-medium text-emerald-700">
                          82 / 100
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-emerald-500/10">
                        <div className="h-full w-[82%] rounded-full bg-emerald-500" />
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Row 2: Three Soft Gradient-Tinted Columns with Hover Beam */}
          <div className="grid divide-y divide-black/[0.07] md:grid-cols-3 md:divide-x md:divide-y-0">
            <div
              className="panel-hover-beam flex flex-col justify-between p-8"
              style={{
                background:
                  "linear-gradient(180deg, #F5F9FF 0%, #FFFFFF 100%)",
              }}
            >
              <ScrollReveal className="relative z-10">
                <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#1664FF]">
                  03 / Money Leak Detection
                </p>
                <h3 className="mt-2.5 text-[17px] font-semibold tracking-[-0.02em] text-[#0F1117]">
                  Catch Margin Waste Automatically
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#4B5563]">
                  Seven automated audit scans flag supplier price drift (&gt;5%),
                  overtime spikes, and subcontractor overruns.
                </p>
              </ScrollReveal>
              <p className="relative z-10 mt-5 inline-flex w-fit rounded-full bg-[#1664FF]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#1664FF]">
                7 / 7 Audit Heuristics Active
              </p>
            </div>

            <div
              className="panel-hover-beam flex flex-col justify-between p-8"
              style={{
                background:
                  "linear-gradient(180deg, #F6F4FF 0%, #FFFFFF 100%)",
              }}
            >
              <ScrollReveal delayMs={90} className="relative z-10">
                <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#6366F1]">
                  04 / Prediction Center
                </p>
                <h3 className="mt-2.5 text-[17px] font-semibold tracking-[-0.02em] text-[#0F1117]">
                  90-Day Cash &amp; EAC Forecasting
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#4B5563]">
                  Statistical regression and Monte Carlo models project cash
                  runway, burn rate, and final contract cost.
                </p>
              </ScrollReveal>
              <p className="relative z-10 mt-5 inline-flex w-fit rounded-full bg-[#6366F1]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#4F46E5]">
                5 Active Forecast Models
              </p>
            </div>

            <div
              className="panel-hover-beam flex flex-col justify-between p-8"
              style={{
                background:
                  "linear-gradient(180deg, #FFF6F2 0%, #FFFFFF 100%)",
              }}
            >
              <ScrollReveal delayMs={180} className="relative z-10">
                <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#EA580C]">
                  05 / Executive Report Center
                </p>
                <h3 className="mt-2.5 text-[17px] font-semibold tracking-[-0.02em] text-[#0F1117]">
                  Certified Boardroom Dossiers
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#4B5563]">
                  Export Executive Summaries, CFO Audits, and Cash Flow
                  Statements to PDF, Word (.docx), and Excel (.xlsx).
                </p>
              </ScrollReveal>
              <p className="relative z-10 mt-5 inline-flex w-fit rounded-full bg-[#EA580C]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#C2410C]">
                PDF · Word · Excel · 3-Dec Fils
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          5. MINDCLOUD BENTO TESTIMONIALS (FULL LUMINOUS GRADIENT CANVAS)
         ================================================================ */}
      <section
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 0%, rgba(22, 100, 255, 0.08) 0%, rgba(129, 140, 248, 0.06) 42%, #F8FAFC 78%, #FFFFFF 100%)",
        }}
      >
        <div className="mx-auto max-w-[1160px] border-x border-black/[0.07] px-6 py-24 sm:px-10 lg:px-12">
          <BentoTestimonials />
        </div>
      </section>

      {/* ================================================================
          6. BOLD ARCHITECTURAL BLUE CTA BANNER (CONTINUOUS SIDE RAILS)
         ================================================================ */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1160px] border-x border-black/[0.07] px-6 pb-24 sm:px-10 lg:px-12">
          <ScrollReveal>
            <div
              className="relative overflow-hidden rounded-[26px] px-8 py-14 sm:px-14 sm:py-16 lg:px-16 lg:py-20"
              style={{ background: "var(--gradient-cta-card)" }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 480 340"
                fill="none"
                className="pointer-events-none absolute top-0 right-0 h-full w-auto opacity-30"
              >
                <path
                  d="M80 0V340M160 0V340M240 0V340M320 0V340M400 0V340M0 85H480M0 170H480M0 255H480"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="1"
                />
                <rect x="76" y="166" width="8" height="8" fill="#93C5FD" />
                <path
                  d="M92 315L168 188C184 162 218 162 234 188L278 262L322 188C338 162 372 162 388 188L452 295"
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="relative z-10 max-w-xl">
                <h2 className="text-[32px] leading-[1.12] font-semibold tracking-[-0.03em] text-white sm:text-[42px]">
                  {HOME_FINAL_CTA.titleLine1}
                  <br />
                  <span className="text-white/65">
                    {HOME_FINAL_CTA.titleLine2}
                  </span>
                </h2>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href={HOME_FINAL_CTA.primaryCta.href}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[14px] font-semibold text-[#0F1117] shadow-lg transition-transform hover:-translate-y-0.5"
                  >
                    {HOME_FINAL_CTA.primaryCta.label}
                  </Link>
                  <Link
                    href={HOME_FINAL_CTA.secondaryCta.href}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-[14px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                  >
                    {HOME_FINAL_CTA.secondaryCta.label}
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
