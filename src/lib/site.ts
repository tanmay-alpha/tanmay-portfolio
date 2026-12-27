/**
 * Canonical public origin, used for metadataBase, robots and the sitemap.
 * Override with NEXT_PUBLIC_SITE_URL when serving from a custom domain.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://tanmay-portfolio-coral.vercel.app"
).replace(/\/+$/, "");
