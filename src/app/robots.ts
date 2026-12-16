import type { MetadataRoute } from 'next'
import { absoluteUrl, SITE_URL } from '@/lib/site'

/**
 * app/robots.ts — Next generates /robots.txt from this.
 *
 * PRE-LAUNCH: disallow everything. Pairs with
 * `robots: { index: false, follow: false }` in src/app/layout.tsx —
 * FLIP BOTH TOGETHER AT LAUNCH.
 *
 * WHAT IS STILL MISSING, as of 16/12/2026: only a host.
 *   SITE_URL        — DONE. 'https://nicolebenmeleh.com', bought 16/12/2026.
 *   WHATSAPP_PHONE  — DONE. '972526960896' is ניקול's real line, and always
 *                     was; an earlier version of this comment wrongly called
 *                     it a placeholder.
 *   Deployment      — MISSING. The site has never been deployed. The domain's
 *                     A record still points at GoDaddy's parking page.
 *
 * So keep the disallow until the site actually answers at that domain.
 * Flipping it earlier changes nothing (nobody can fetch this file yet) but it
 * removes the last guard against the site going live mid-copy-pass.
 *
 * AT LAUNCH restore: { userAgent: '*', allow: '/' }, keeping the sitemap line.
 * Allow all crawlers including AI ones (GPTBot, PerplexityBot, Google-Extended)
 * — GEO discoverability depends on not blocking them.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      disallow: '/',
    },
    sitemap: absoluteUrl('/sitemap.xml'),
    host: SITE_URL,
  }
}
