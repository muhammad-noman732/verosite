import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import { PAGE_SEO } from "@/constants/seo";
import { ABOUT_LEADERSHIP } from "@/constants/about";
import { HeroWordReveal } from "@/components/ui/HeroWordReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: PAGE_SEO.about.title,
  description: PAGE_SEO.about.description,
  openGraph: {
    title: PAGE_SEO.about.title,
    description: PAGE_SEO.about.description,
  },
};

const STUDIO_PILLARS = [
  {
    num: "01",
    tag: "Field First",
    title: "Designed in the site trailer, not an ivory tower.",
    body: "Every workflow is shaped alongside active superintendents. If a foreman cannot complete a daily log in seconds on a bright jobsite, we simplify it.",
    accent: "#1664FF",
    gradient:
      "linear-gradient(150deg, #E6F0FF 0%, #F4F8FF 52%, #FFFFFF 100%)",
  },
  {
    num: "02",
    tag: "Practical AI",
    title: "Intelligence that saves hours, never adds noise.",
    body: "Our AI only reasons over verified field entries - structuring daily logs, spotting crane collisions, and writing sourced 5 PM executive briefs.",
    accent: "#4F46E5",
    gradient:
      "linear-gradient(150deg, #EFEAFF 0%, #F8F6FF 52%, #FFFFFF 100%)",
  },
  {
    num: "03",
    tag: "Direct Partnership",
    title: "Work straight with the engineers building your tools.",
    body: "No slow ticket queues or layers of account managers. We launch your first active site in 14 days and evolve workflows as your portfolio grows.",
    accent: "#EA580C",
    gradient:
      "linear-gradient(150deg, #FFF0E8 0%, #FFF8F4 52%, #FFFFFF 100%)",
  },
];

const HERO_STATS = [
  { value: "140+", label: "Active Commercial Sites" },
  { value: "14 Days", label: "Average Site Launch" },
  { value: "4 Regions", label: "MENA · UK · EU · US" },
  { value: "99.98%", label: "Live Field Sync" },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-[#0F1117]">
      {/* ================================================================
          1. GORGEOUS ATMOSPHERIC GRADIENT HERO + LARGE VISUAL SHOWCASE
         ================================================================ */}
      <section className="mindcloud-hero-gradient relative -mt-[72px] overflow-hidden pt-[152px] pb-20 sm:pt-[176px] sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-[1160px] -translate-x-1/2 border-x border-white/[0.09]"
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="animate-reveal inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[13px] font-medium text-white backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-blue-300" />
              About VeroSite Studio
            </span>

            <HeroWordReveal
              line1="We build calm software"
              line2="for ambitious builders."
            />

            <p
              className="animate-reveal mx-auto mt-6 max-w-2xl text-[18px] leading-relaxed text-white/85 sm:text-[20px]"
              style={{ animationDelay: "700ms" }}
            >
              VeroSite is a product, design, and AI engineering studio creating
              clear daily operations software for the teams constructing the
              modern world.
            </p>
          </div>

          {/* LARGE FULL-WIDTH ARCHITECTURAL VISUAL + FLOATING GLASS STATS */}
          <div
            className="animate-reveal mt-14"
            style={{ animationDelay: "860ms" }}
          >
            <div className="relative overflow-hidden rounded-[28px] border border-white/20 bg-[#0D101B] shadow-[0_36px_100px_-24px_rgba(3,18,64,0.42)]">
              <div className="relative aspect-[16/9] min-h-[340px] w-full">
                <Image
                  src="/images/site-architecture.jpg"
                  alt="Modern commercial construction site illuminated at dusk"
                  fill
                  priority
                  sizes="(max-width: 1160px) 100vw, 1160px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(8,12,24,0.12) 25%, rgba(8,12,24,0.86) 100%)",
                  }}
                />

                {/* Bottom Glass Stats Bar */}
                <div className="absolute right-4 bottom-4 left-4 grid grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-black/45 p-5 backdrop-blur-xl sm:right-6 sm:bottom-6 sm:left-6 sm:p-6 lg:grid-cols-4">
                  {HERO_STATS.map((stat) => (
                    <div key={stat.label} className="px-2">
                      <p className="text-[28px] leading-none font-semibold tracking-[-0.03em] text-white sm:text-[34px]">
                        {stat.value}
                      </p>
                      <p className="mt-1.5 text-[13.5px] font-medium text-white/75">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          2. WHO WE ARE - LARGE TYPOGRAPHY + CLEAR STUDIO PHOTOGRAPH
         ================================================================ */}
      <section
        className="border-b border-black/[0.07]"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 15% 10%, rgba(22, 100, 255, 0.08) 0%, rgba(129, 140, 248, 0.05) 38%, #FFFFFF 78%)",
        }}
      >
        <div className="mx-auto max-w-[1160px] border-x border-black/[0.07] px-6 py-24 sm:px-10 lg:px-12">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <ScrollReveal>
              <span className="inline-flex rounded-full border border-[#1664FF]/20 bg-[#EEF4FF] px-3.5 py-1 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1664FF]">
                Who We Are
              </span>

              <h2 className="mt-5 text-[34px] leading-[1.1] font-semibold tracking-[-0.03em] text-[#0F1117] sm:text-[44px]">
                Engineers who spend real time on active jobsites.
              </h2>

              <div className="mt-6 space-y-5 text-[17.5px] leading-[1.7] text-[#4B5563]">
                <p className="text-[19px] font-medium text-[#0F1117]">
                  Construction teams deliver hundred-million-dollar structures
                  with extraordinary precision - yet daily coordination still
                  runs on scattered spreadsheets and buried chat threads.
                </p>
                <p>
                  We founded VeroSite to close that gap. Our team unites
                  product designers, systems engineers, and construction
                  operations specialists who build calm, high-clarity software
                  that field crews actually enjoy using.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100}>
              <figure className="group overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_28px_75px_-24px_rgba(22,100,255,0.22)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/studio-field.jpg"
                    alt="VeroSite architectural engineering studio with blueprints and dark analytics display"
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-black/[0.06] bg-[#FAFBFD] px-6 py-4 text-[13.5px] font-medium text-[#4B5563]">
                  <span>VeroSite Engineering Studio</span>
                  <span className="font-mono text-[12px] text-[#1664FF]">
                    Dubai · London · New York
                  </span>
                </figcaption>
              </figure>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. THREE BOLD LUMINOUS GRADIENT PILLARS (LARGE, CLEAR SCALE)
         ================================================================ */}
      <section className="border-b border-black/[0.07] bg-white">
        <div className="mx-auto max-w-[1160px] border-x border-black/[0.07] px-6 py-24 sm:px-10 lg:px-12">
          <ScrollReveal className="mb-14 max-w-2xl">
            <span className="inline-flex rounded-full border border-[#6366F1]/20 bg-[#F3F0FF] px-3.5 py-1 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#4F46E5]">
              How We Build
            </span>
            <h2 className="mt-4 text-[34px] leading-[1.1] font-semibold tracking-[-0.03em] text-[#0F1117] sm:text-[44px]">
              Three standards behind{" "}
              <span className="gradient-text-cobalt">every screen.</span>
            </h2>
          </ScrollReveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {STUDIO_PILLARS.map((item, idx) => (
              <ScrollReveal key={item.num} delayMs={idx * 80} className="h-full">
                <article
                  className="panel-hover-beam flex h-full flex-col justify-between rounded-[24px] border border-black/[0.08] p-8 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.12)] transition-transform duration-300 hover:-translate-y-1.5 sm:p-9"
                  style={{ background: item.gradient }}
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span
                        className="rounded-full px-3 py-1 font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                        style={{
                          backgroundColor: `${item.accent}16`,
                          color: item.accent,
                        }}
                      >
                        {item.num} · {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 text-[23px] leading-[1.25] font-semibold tracking-[-0.025em] text-[#0F1117]">
                      {item.title}
                    </h3>

                    <p className="mt-3.5 text-[16px] leading-relaxed text-[#4B5563]">
                      {item.body}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          4. DRAMATIC DARK GRADIENT STUDIO MANIFESTO & GLOBAL PRESENCE
         ================================================================ */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            "radial-gradient(ellipse 75% 80% at 85% 20%, rgba(22, 100, 255, 0.34) 0%, rgba(99, 102, 241, 0.16) 42%, #0E1018 82%)",
        }}
      >
        <div className="mx-auto max-w-[1160px] border-x border-dashed border-white/10 px-6 py-24 sm:px-10 lg:px-12">
          <ScrollReveal>
            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-blue-300">
              {ABOUT_LEADERSHIP.eyebrow}
            </p>

            <blockquote className="mt-6 max-w-4xl text-[26px] leading-[1.36] font-medium tracking-[-0.025em] text-white sm:text-[36px]">
              “{ABOUT_LEADERSHIP.quote}”
            </blockquote>

            <div className="mt-12 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 lg:flex-row lg:items-center">
              <div className="flex flex-wrap items-center gap-3">
                {ABOUT_LEADERSHIP.hubs.map((hub) => (
                  <span
                    key={hub.city}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-[14px] font-medium text-white backdrop-blur-md"
                  >
                    <Globe2
                      className="h-4 w-4 text-blue-300"
                      aria-hidden="true"
                    />
                    {hub.city}
                  </span>
                ))}
              </div>

              <Link
                href="/contact"
                className="btn-primary !px-7 !py-4 !text-[15px] shrink-0"
              >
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
