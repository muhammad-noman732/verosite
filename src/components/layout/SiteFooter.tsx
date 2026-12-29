import Link from "next/link";
import { FOOTER_COLUMNS, SITE_CONFIG } from "@/constants/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function SiteFooter() {
  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: "#0D0E12",
        borderColor: "rgba(255, 255, 255, 0.08)",
      }}
    >
      <div className="mx-auto max-w-[1160px] border-x border-dashed border-white/10 px-6 py-16 sm:px-10 lg:px-12">
        <ScrollReveal>
          <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="h-6 w-6 rounded-md" />
              <span className="text-[17px] font-semibold tracking-[-0.02em] text-white">
                {SITE_CONFIG.brandName.toLowerCase()}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#8B919E]">
              {SITE_CONFIG.regions}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11.5px] text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              All site sync systems operational
            </div>
          </div>

          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white/90">
              Platform
            </p>
            <ul className="space-y-2.5">
              {FOOTER_COLUMNS.platform.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-[#8B919E] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white/90">
              Studio &amp; Access
            </p>
            <ul className="space-y-2.5">
              {FOOTER_COLUMNS.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-[#8B919E] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-[13px] text-[#8B919E] sm:flex-row sm:items-center">
          <span>{SITE_CONFIG.copyright}</span>
          <span className="font-mono text-[11.5px] uppercase tracking-[0.14em]">
            {SITE_CONFIG.tagline}
          </span>
        </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
