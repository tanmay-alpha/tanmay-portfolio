import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="top" className="relative w-full pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="shell">
        <h1 className="section-heading">This page doesn&apos;t exist.</h1>
        <p className="body-text mt-4">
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
