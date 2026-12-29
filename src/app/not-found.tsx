import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-dark flex min-h-[70vh] items-center">
      <div className="site-container text-center">
        <div className="eyebrow justify-center">404 · Page Not Found</div>
        <h1
          className="page-title mt-6"
          style={{ color: "var(--color-ink-light-strong)" }}
        >
          This page is not on the site plan.
        </h1>
        <p
          className="mx-auto mt-5 max-w-md text-[16.5px]"
          style={{ color: "var(--color-ink-muted-dark)" }}
        >
          Return to the command overview or explore our construction boards.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary">
            Back to Home
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/boards" className="btn-ghost">
            Explore Boards
          </Link>
        </div>
      </div>
    </section>
  );
}
