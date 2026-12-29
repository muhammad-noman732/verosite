import type { Metadata } from "next";
import { Mail, MapPin, ShieldCheck } from "lucide-react";
import { PAGE_SEO } from "@/constants/seo";
import { CONTACT_CHANNELS } from "@/constants/contact";
import { DemoBookingCalendar } from "@/components/sections/DemoBookingCalendar";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: PAGE_SEO.contact.title,
  description: PAGE_SEO.contact.description,
  openGraph: {
    title: PAGE_SEO.contact.title,
    description: PAGE_SEO.contact.description,
  },
};

export default function ContactPage() {
  return (
    <div
      className="min-h-[88vh] text-[#0F1117]"
      style={{
        background:
          "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(22, 100, 255, 0.12) 0%, rgba(129, 140, 248, 0.06) 38%, #F8FAFC 72%, #FFFFFF 100%)",
      }}
    >
      <section className="mx-auto max-w-[1200px] border-x border-black/[0.07] px-6 py-20 sm:px-10 sm:py-28 lg:px-12">
        {/* Bold, Un-shrunk Centered Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="animate-reveal inline-flex items-center gap-2 rounded-full border border-[#1664FF]/20 bg-white px-4 py-1.5 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1664FF] shadow-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#1664FF]" />
            Book a Live Demo
          </span>

          <h1 className="animate-reveal-delay-1 mt-6 text-[42px] leading-[1.06] font-semibold tracking-[-0.035em] text-[#0F1117] sm:text-[56px]">
            Schedule a 20-minute{" "}
            <span className="gradient-text-cobalt">live walkthrough.</span>
          </h1>

          <p className="animate-reveal-delay-2 mx-auto mt-5 max-w-2xl text-[17.5px] leading-relaxed text-[#4B5563] sm:text-[19px]">
            Pick a date and time that works for you. One of our engineers will
            walk you through VeroSite using workflows tailored to your builds.
          </p>
        </div>

        {/* Full-Width Spacious Unified 3-Column Booking Card */}
        <ScrollReveal delayMs={60}>
          <DemoBookingCalendar />
        </ScrollReveal>

        {/* Clear Direct Contact Strip Below */}
        <ScrollReveal delayMs={120}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-[15px] text-[#4B5563]">
            <a
              href={CONTACT_CHANNELS[0].href}
              className="inline-flex items-center gap-2.5 font-medium text-[#0F1117] transition-colors hover:text-[#1664FF]"
            >
              <Mail className="h-4 w-4 text-[#1664FF]" aria-hidden="true" />
              {CONTACT_CHANNELS[0].value}
            </a>
            <span className="inline-flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-[#1664FF]" aria-hidden="true" />
              Dubai · London · New York
            </span>
            <span className="inline-flex items-center gap-2.5">
              <ShieldCheck
                className="h-4 w-4 text-emerald-600"
                aria-hidden="true"
              />
              Instant calendar invite · No sales pressure
            </span>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
