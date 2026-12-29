import Link from "next/link";
import { ChevronRight, Menu } from "lucide-react";
import { MAIN_NAVIGATION, SITE_CONFIG } from "@/constants/site";
import { BrandMark } from "@/components/ui/BrandMark";

export function SiteHeader() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md"
      style={{
        height: "var(--header-height)",
        backgroundColor: "rgba(3, 9, 24, 0.72)",
        borderColor: "rgba(255, 255, 255, 0.08)",
      }}
    >
      <div className="site-container flex h-full items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link
          href="/"
          aria-label={`${SITE_CONFIG.brandName} Home`}
          className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
        >
          <BrandMark className="h-6 w-6 shrink-0 rounded-md" />
          <span className="text-[17px] font-semibold tracking-[-0.02em] text-white">
            {SITE_CONFIG.brandName.toLowerCase()}
          </span>
        </Link>

        {/* Centered Navigation (MindCloud exact structure) */}
        <nav aria-label="Primary" className="hidden items-center md:flex">
          <ul className="flex items-center gap-8">
            {MAIN_NAVIGATION.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="py-2 text-[13.5px] font-medium text-white/75 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Action */}
        <div className="hidden items-center md:flex">
          <Link
            href={SITE_CONFIG.ctaPrimary.href}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-white/20"
          >
            Book a Demo
            <ChevronRight className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
          </Link>
        </div>

        {/* Pure-HTML Mobile Navigation Drawer */}
        <details className="relative md:hidden">
          <summary
            aria-label="Open menu"
            className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-white/15 text-white transition-colors"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </summary>

          <div
            className="fixed inset-x-0 border-b px-6 py-6 shadow-2xl"
            style={{
              top: "var(--header-height)",
              backgroundColor: "#040D21",
              borderColor: "rgba(255, 255, 255, 0.1)",
            }}
          >
            <ul className="flex flex-col gap-1">
              {MAIN_NAVIGATION.map((item) => (
                <li
                  key={item.href}
                  className="border-b border-white/10"
                >
                  <Link
                    href={item.href}
                    className="block py-3 text-[15px] font-medium text-white/90"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center gap-4">
              <Link href="/contact" className="btn-primary w-full">
                Get started
              </Link>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
