import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Fraunces, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { THEME_INIT_SCRIPT } from "./theme-initializer";
import "./globals.css";
import { TopNav } from "@/components/ui/top-nav";
import { SITE_URL } from "@/lib/site";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

// Italic serif accents (footer wordmark, education card). Not above the
// fold, so it is not preloaded and cannot compete with the hero LCP.
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400"],
  variable: "--font-fraunces",
  display: "swap",
  preload: false,
});

const DESCRIPTION =
  "Tanmay Mangal - software engineer (B.Tech CSE, VIT Bhopal, 2028) building financial systems, full-stack products and applied ML. Available for selected freelance projects.";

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
    { media: "(prefers-color-scheme: dark)", color: "#07080E" },
    { media: "(prefers-color-scheme: light)", color: "#F7F6F1" },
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
      className={`${interTight.variable} ${jetbrains.variable} ${fraunces.variable}`}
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
