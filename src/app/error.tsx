"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="top" className="relative w-full pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
        <span className="eyebrow">Error</span>
        <h1 className="section-heading mt-3">Something broke on this page.</h1>
        <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-text-2">
          Try again, or head back home. If it keeps happening, email{" "}
          <a
            href="mailto:mangaltanmay7@gmail.com"
            className="text-text-1 underline decoration-border-strong underline-offset-4 hover:decoration-accent"
          >
            mangaltanmay7@gmail.com
          </a>
          .
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button type="button" onClick={reset} className="btn-primary">
            Try again
          </button>
          <Link href="/" className="btn-secondary">
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
