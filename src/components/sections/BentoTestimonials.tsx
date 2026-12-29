"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { HOME_ROTATING_SHOWCASE } from "@/constants/home";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const BENTO_LIGHT_CARDS = [
  {
    company: "Hargrove",
    metric: "-42% log time",
    accent: "#1664FF",
    bgTint: "linear-gradient(155deg, #EEF4FF 0%, #FFFFFF 60%)",
    quote:
      "Not only does VeroSite give us the fastest daily log closeout across all 14 sites, it eliminated three separate spreadsheets in the first week.",
    author: "Roger Vance",
    role: "Chief Operating Officer",
    initials: "RV",
  },
  {
    company: "ApexStruct",
    metric: "0 missed cranes",
    accent: "#4F46E5",
    bgTint: "linear-gradient(155deg, #F3F0FF 0%, #FFFFFF 60%)",
    quote:
      "We were dealing with disconnected subcontractor updates and missed crane windows. VeroSite connected field crews and PMs on day one.",
    author: "Heather Jordan",
    role: "Director of Field Operations",
    initials: "HJ",
  },
  {
    company: "Meridian",
    metric: "4 active towers",
    accent: "#0284C7",
    bgTint: "linear-gradient(155deg, #ECF8FF 0%, #FFFFFF 60%)",
    quote:
      "VeroSite has managed 100% of our daily site tracking and RFI workflows across four commercial towers - faster and cleaner than legacy suites.",
    author: "Bryan Al-Mansoor",
    role: "VP of Project Delivery",
    initials: "BA",
  },
  {
    company: "ThermalMech",
    metric: "100% floor sync",
    accent: "#EA580C",
    bgTint: "linear-gradient(155deg, #FFF4EE 0%, #FFFFFF 60%)",
    quote:
      "What we liked most is the clarity for trade foremen. Everyone knows which floor is cleared for rough-in before mobilizing a single crew.",
    author: "Bill Kovacs",
    role: "Director of MEP Operations",
    initials: "BK",
  },
];

export function BentoTestimonials() {
  const slides = HOME_ROTATING_SHOWCASE.slides;
  const [activeIndex, setActiveIndex] = useState(0);

  // Rotate the featured 2-column dark visual showcase card every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIndex];

  return (
    <div>
      {/* Centered Two-Tone Headline */}
      <ScrollReveal className="mb-12 text-center">
        <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#1664FF]">
          Proven across active builds
        </p>
        <h2 className="text-[28px] leading-tight font-semibold tracking-[-0.03em] sm:text-[36px]">
          <span className="text-[#0F1117]">Leaders trust us. </span>
          <span className="font-normal text-[#6B7280]">
            Operators depend on us.
          </span>
        </h2>
      </ScrollReveal>

      {/* 3-Column Animated Bento Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Top-Left Light Gradient Card */}
        <ScrollReveal delayMs={40} className="h-full">
          <article
            className="panel-hover-beam flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] p-7 shadow-[0_14px_40px_-24px_rgba(15,23,42,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1664FF]/30 hover:shadow-[0_24px_55px_-22px_rgba(22,100,255,0.22)]"
            style={{ background: BENTO_LIGHT_CARDS[0].bgTint }}
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[17px] font-semibold tracking-[-0.02em] text-[#0F1117]">
                  {BENTO_LIGHT_CARDS[0].company}
                </p>
                <span
                  className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium"
                  style={{
                    backgroundColor: "rgba(22, 100, 255, 0.1)",
                    color: BENTO_LIGHT_CARDS[0].accent,
                  }}
                >
                  {BENTO_LIGHT_CARDS[0].metric}
                </span>
              </div>
              <p className="mt-5 text-[14px] leading-relaxed text-[#4B5563]">
                “{BENTO_LIGHT_CARDS[0].quote}”
              </p>
            </div>
            <div className="relative z-10 mt-8 flex items-center gap-3">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-lg font-mono text-[11px] font-semibold text-white shadow-xs"
                style={{ background: "var(--gradient-brand-bar)" }}
              >
                {BENTO_LIGHT_CARDS[0].initials}
              </span>
              <div>
                <p className="text-[13px] font-semibold text-[#0F1117]">
                  {BENTO_LIGHT_CARDS[0].author}
                </p>
                <p className="text-[11.5px] text-[#6B7280]">
                  {BENTO_LIGHT_CARDS[0].role}
                </p>
              </div>
            </div>
          </article>
        </ScrollReveal>

        {/* Top-Right 2-Column 4-Second Rotating Full-Bleed Visual Card */}
        <ScrollReveal delayMs={120} className="h-full lg:col-span-2">
          <div className="group relative h-full overflow-hidden rounded-2xl border border-white/15 shadow-[0_28px_70px_-20px_rgba(15,23,42,0.38)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_36px_80px_-20px_rgba(22,100,255,0.34)]">
            <div className="relative h-full min-h-[310px] sm:min-h-[340px]">
              {slides.map((slide, idx) => (
                <div
                  key={slide.id}
                  className="absolute inset-0 transition-opacity duration-1000 ease-out"
                  style={{ opacity: idx === activeIndex ? 1 : 0 }}
                  aria-hidden={idx !== activeIndex}
                >
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(125deg, rgba(10, 14, 26, 0.82) 0%, rgba(12, 20, 42, 0.54) 55%, rgba(10, 14, 26, 0.8) 100%)",
                    }}
                  />
                </div>
              ))}

              <div className="relative z-10 flex h-full min-h-[310px] flex-col justify-between p-7 sm:min-h-[340px] sm:p-9">
                <div className="flex items-center justify-between gap-4">
                  <div
                    key={`c-${current.id}`}
                    className="animate-reveal inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/35 py-1 pr-3.5 pl-1.5 backdrop-blur-md"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1664FF] text-[10.5px] font-bold text-white">
                      {current.companyMark}
                    </span>
                    <span className="text-[14px] font-semibold text-white">
                      {current.company}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {slides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View featured story ${idx + 1}`}
                        className="h-1.5 cursor-pointer rounded-full transition-all"
                        style={{
                          width: idx === activeIndex ? "24px" : "6px",
                          backgroundColor:
                            idx === activeIndex
                              ? "#FFFFFF"
                              : "rgba(255,255,255,0.35)",
                        }}
                      />
                    ))}
                  </div>
                </div>

                <blockquote
                  key={`q-${current.id}`}
                  className="animate-reveal my-6 text-[18px] leading-[1.45] font-medium tracking-[-0.015em] text-white sm:text-[21px]"
                >
                  “{current.quote}”
                </blockquote>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="h-[2.5px] w-40 overflow-hidden rounded-full bg-white/20">
                    <div
                      key={`p-${activeIndex}`}
                      className="animate-progress-4s h-full w-full"
                      style={{ background: "var(--gradient-brand-bar)" }}
                    />
                  </div>
                  <p className="text-[12.5px] text-white/85">
                    <strong className="font-semibold text-white">
                      {current.author}
                    </strong>{" "}
                    <span className="mx-1 text-white/40">/</span> {current.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom Row: 3 Staggered Gradient-Tinted Cards */}
        {BENTO_LIGHT_CARDS.slice(1).map((card, idx) => (
          <ScrollReveal
            key={card.company}
            delayMs={80 + idx * 90}
            className="h-full"
          >
            <article
              className="panel-hover-beam flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] p-7 shadow-[0_14px_40px_-24px_rgba(15,23,42,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1664FF]/30 hover:shadow-[0_24px_55px_-22px_rgba(22,100,255,0.2)]"
              style={{ background: card.bgTint }}
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[17px] font-semibold tracking-[-0.02em] text-[#0F1117]">
                    {card.company}
                  </p>
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium"
                    style={{
                      backgroundColor: `${card.accent}16`,
                      color: card.accent,
                    }}
                  >
                    {card.metric}
                  </span>
                </div>
                <p className="mt-5 text-[14px] leading-relaxed text-[#4B5563]">
                  “{card.quote}”
                </p>
              </div>

              <div className="relative z-10 mt-8 flex items-center gap-3">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg font-mono text-[11px] font-semibold text-white"
                  style={{ backgroundColor: card.accent }}
                >
                  {card.initials}
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-[#0F1117]">
                    {card.author}
                  </p>
                  <p className="text-[11.5px] text-[#6B7280]">{card.role}</p>
                </div>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
