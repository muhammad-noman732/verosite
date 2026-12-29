import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBandProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBand({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CtaBandProps) {
  return (
    <section
      className="section-dark border-t text-center"
      style={{
        borderColor: "var(--color-border-dark)",
        background:
          "radial-gradient(ellipse at 50% 0%, #241E1A 0%, var(--color-bg-dark) 68%)",
      }}
    >
      <div className="site-container">
        <div className="mx-auto max-w-2xl">
          <div className="eyebrow justify-center">{eyebrow}</div>
          <h2
            className="section-title mt-5"
            style={{ color: "var(--color-ink-light-strong)" }}
          >
            {title}
          </h2>
          <p
            className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed"
            style={{ color: "var(--color-ink-muted-dark)" }}
          >
            {description}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link href={primaryHref} className="btn-primary">
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {secondaryLabel && secondaryHref ? (
              <Link href={secondaryHref} className="btn-ghost">
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
