"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { HOME_ROTATING_SHOWCASE } from "@/constants/home";

export function RotatingShowcaseCard() {
  const slides = HOME_ROTATING_SHOWCASE.slides;
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-rotate background image & quote every 4 seconds (matching MindCloud Screenshot 2)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const current = slides[activeIndex];

  return (
    <div className="relative overflow-hidden rounded-[26px] border border-black/10 shadow-[0_30px_80px_-24px_rgba(15,23,42,0.3)]">
      {/* Crossfading Full-Bleed Background Images */}
      <div className="relative min-h-[430px] sm:min-h-[470px]">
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
              sizes="(max-width: 1220px) 100vw, 1220px"
              priority={idx === 0}
              className="object-cover"
            />
            {/* Deep readable vignette overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(120deg, rgba(10, 12, 18, 0.82) 0%, rgba(10, 12, 18, 0.58) 55%, rgba(10, 12, 18, 0.72) 100%)",
              }}
            />
          </div>
        ))}

        {/* Foreground Editorial Content */}
        <div className="relative z-10 flex min-h-[430px] flex-col justify-between p-8 sm:min-h-[470px] sm:p-12 lg:p-14">
          {/* Top Company Badge */}
          <div className="flex items-center justify-between gap-4">
            <div
              key={`company-${current.id}`}
              className="animate-reveal inline-flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1664FF] text-[13px] font-bold tracking-tight text-white shadow-lg">
                {current.companyMark}
              </span>
              <span className="text-[19px] font-medium tracking-[-0.01em] text-white">
                {current.company}
              </span>
            </div>

            {/* Interactive Slide Dots */}
            <div className="flex items-center gap-2">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View story ${idx + 1}: ${slide.company}`}
                  className="h-2 cursor-pointer rounded-full transition-all"
                  style={{
                    width: idx === activeIndex ? "28px" : "8px",
                    backgroundColor:
                      idx === activeIndex
                        ? "#FFFFFF"
                        : "rgba(255, 255, 255, 0.35)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Center-Left High-Impact Quote */}
          <blockquote
            key={`quote-${current.id}`}
            className="animate-reveal my-8 max-w-3xl text-[22px] leading-[1.38] font-medium tracking-[-0.02em] text-white sm:text-[28px] lg:text-[32px]"
          >
            “{current.quote}”
          </blockquote>

          {/* Bottom Bar: 4-Second Progress Line + Author Attribution */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="h-[2px] w-full max-w-[260px] overflow-hidden rounded-full bg-white/20">
              <div
                key={`prog-${activeIndex}`}
                className="animate-progress-4s h-full w-full bg-white"
              />
            </div>

            <div
              key={`author-${current.id}`}
              className="animate-reveal text-[13.5px] text-white/85"
            >
              <strong className="font-semibold text-white">
                {current.author}
              </strong>{" "}
              <span className="mx-1.5 text-white/40">/</span>{" "}
              <span>{current.role}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
