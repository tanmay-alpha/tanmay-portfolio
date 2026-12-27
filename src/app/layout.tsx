import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Mona_Sans } from "next/font/google";
import { THEME_INIT_SCRIPT } from "./theme-initializer";
import "./globals.css";
import { TopNav } from "@/components/ui/top-nav";
import { SITE_URL } from "@/lib/site";

// One variable family: the width axis gives headings their wide cut.
const mona = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-mona",
  display: "swap",
});

const DESCRIPTION =
  "Tanmay Mangal is a computer science student at VIT Bhopal who builds trading tools, web apps and AI systems. Open to freelance work and internships.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tanmay Mangal",
    template: "%s — Tanmay Mangal",
  },
  description: DESCRIPTION,
  keywords: [
    "Tanmay Mangal",
    "VIT Bhopal",
    "Software Engineer",
    "Freelance Developer",
    "Full-Stack",
    "Applied ML",
    "MAET",
    "GatePass",
    "Crucible",
    "Lumint",
    "FinCalc India",
    "Portfolio",
  ],
  authors: [{ name: "Tanmay Mangal", url: SITE_URL }],
  creator: "Tanmay Mangal",
  alternates: { canonical: "/" },
  // og:image comes from the app/opengraph-image.tsx file convention.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Tanmay Mangal",
    title: "Tanmay Mangal",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanmay Mangal",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
    creator: "@TanmayEquity",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0F1622" },
    { media: "(prefers-color-scheme: light)", color: "#F5F7FB" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Plausible loads only if NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set.
  // It runs with strategy="afterInteractive" so it never blocks render.
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  return (
    <html
      lang="en"
      className={mona.variable}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-bg text-text-1 antialiased overflow-x-hidden">
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
        <a href="#top" className="skip-link">Skip to content</a>
        <TopNav />
        {children}
        {plausibleDomain && (
          <Script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
