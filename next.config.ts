import type { NextConfig } from 'next'

/**
 * Security headers live HERE, not in netlify.toml — and that is the whole
 * point of this comment.
 *
 * Measured on the live site 16/12/2026: a `[[headers]]` block in netlify.toml
 * reached /images/*.webp but NOT `/`, `/robots.txt` or `/sitemap.xml`.
 * netlify.toml applies to files in the publish directory; everything Next
 * renders goes through its own runtime and bypasses it. The page — the one
 * response that actually matters — was getting nothing.
 *
 * Setting them here makes Next emit them itself, so they apply to every
 * route, and they survive a move to any other host. netlify.toml keeps the
 * build config (Node version, command, publish dir, plugin) and nothing else,
 * so there is exactly one place headers are defined.
 */
const securityHeaders = [
  // Full URL to same-origin, origin only cross-origin, nothing over plain
  // HTTP. Modern browsers already default to this; stated so it does not
  // depend on a default.
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },

  // The page uses no camera, microphone or geolocation. Closing them here
  // also binds any third-party script added later.
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },

  // frame-ancestors only, NOT a full CSP. A full policy needs an allow-list
  // for every script and style source, and it fails silently — the page looks
  // fine and breaks in details. This blocks embedding in a foreign iframe,
  // which is the protection actually missing here.
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
]

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig
