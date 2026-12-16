import type { MetadataRoute } from 'next'
import { absoluteUrl, SITE_URL } from '@/lib/site'

/**
 * app/robots.ts — Next generates /robots.txt from this.
 *
 * LIVE since 16/12/2026. The pre-launch `disallow: '/'` is gone, together
 * with `robots: { index: false, follow: false }` in src/app/layout.tsx.
 * Those two were always a pair; if one is ever put back, put back both.
 *
 * What had to be true before flipping, and now is:
 *   SITE_URL     — 'https://nicolebenmeleh.com', bought at GoDaddy 16/12.
 *   DNS          — A @ -> 75.2.60.5, CNAME www -> nicolebenmeleh.netlify.app.
 *   TLS          — Let's Encrypt, covers apex + www, valid to 16/03/2027.
 *   Deployment   — live on Netlify, apex is the primary domain and www 301s
 *                  to it, so there is exactly one canonical origin.
 *
 * ONE RULE, NO BOT LIST — deliberate. GPTBot, PerplexityBot, ClaudeBot,
 * Google-Extended and the rest are all covered by `userAgent: '*'`. Naming
 * them individually would only create a list that goes stale as new agents
 * appear, and GEO discoverability depends on not blocking them. The reason
 * to name a bot here is to BLOCK it — so an empty list is the permissive
 * state, which is what this site wants.
 *
 * `host` is non-standard and most crawlers ignore it. It is kept because it
 * costs nothing and states the canonical origin for the ones that read it.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: absoluteUrl('/sitemap.xml'),
    host: SITE_URL,
  }
}
