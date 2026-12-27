import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="top" className="relative w-full pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
        <span className="eyebrow">404</span>
        <h1 className="section-heading mt-3">This page doesn&apos;t exist.</h1>
        <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-text-2">
          The link may be old or mistyped. Everything on the site is reachable
          from the home page.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/" className="btn-primary">
            Go home
          </Link>
          <Link href="/#work" className="btn-secondary">
            See selected work
          </Link>
        </div>
      </div>
    </main>
  );
}
