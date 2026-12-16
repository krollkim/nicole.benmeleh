/**
 * Central site config - single source of truth for absolute URLs and brand/NAP data.
 *
 * Pattern from the seo-geo-audit skill (site.ts + schema.ts + seo/JsonLd.tsx):
 * ONE canonical origin drives every absolute URL - schema `@id`s, sitemap,
 * robots, canonical, OG. Change SITE_URL here and nothing else needs touching.
 *
 * Every Hebrew string below is lifted verbatim from docs/nicole-page-copy-v11.md
 * (final page copy, v1.2) and design/out/brand.json. Do not paraphrase.
 */

// Production domain. Bought at GoDaddy 16/12/2026.
//
// WWW, NOT THE APEX - changed on 16/12 the same day it went live, and the
// two halves have to stay in step:
//   here        SITE_URL is the www host
//   Netlify     www.nicolebenmeleh.com is the primary domain
// If one says www and the other says apex, the canonical tag points at a URL
// that 301s somewhere else. That is not fatal, but it asks Google to resolve
// a contradiction on every crawl, and it is invisible in the browser.
//
// Why www: with DNS left at GoDaddy, Netlify's own docs recommend www as the
// primary, because an apex needs an A record to a fixed IP (75.2.60.5) while
// a subdomain gets a CNAME to their load balancer - and GoDaddy supports no
// ALIAS/ANAME to close that gap. The apex was the original choice here purely
// because it was already written in the code; Kim chose www on 16/12.
//
// DNS did NOT change for this. `A @ -> 75.2.60.5` stays, so the apex keeps
// resolving and Netlify can 301 it to www.
//
// No trailing slash: absoluteUrl() concatenates, so a slash here would emit
// `https://www.nicolebenmeleh.com//sitemap.xml`.
//
// sitemap.ts, robots.ts, schema.ts (four @id values) and the metadata block
// in layout.tsx all derive from this one constant.
export const SITE_URL = 'https://www.nicolebenmeleh.com'

export const SITE_NAME = 'ניקול בן מלך'
export const SITE_SHORT_NAME = 'ניקול בן מלך'

// Verbatim: hero subhead, docs/nicole-page-copy-v11.md §1 / brand.json sections.hero.subhead
export const SITE_DESCRIPTION =
  'רפואה סינית לנשים, בקליניקה בתל אביב. מתחילות באבחון, ומשם מטפלות בשורש.'

// ── Person (ניקול) ──────────────────────────────────────────────────────────
export const PERSON_NAME = 'ניקול בן מלך'

// Verbatim: docs/nicole-page-copy-v11.md §5 opening line ("אני מטפלת ברפואה סינית")
export const PERSON_JOB_TITLE = 'מטפלת ברפואה סינית'

// ── Clinic NAP - verbatim, docs/nicole-page-copy-v11.md §9 / brand.json sections.contact.clinic ──
export const CLINIC_NAME = 'קליניקת "בית מרפא"'
export const CLINIC_STREET_ADDRESS = 'אחד העם 89'
export const CLINIC_CITY = 'תל אביב'
export const CLINIC_COUNTRY = 'IL'

// Entrance coordinates, 14/12/2026. Kim read the pin off Google Maps as the
// Plus Code "3QCH+64 תל אביב-יפו", with a Street View frame of the building
// showing the number 89 and the steps up to the door.
//
// Decoded rather than trusted: "3QCH+64" is a SHORT code, so its first four
// characters come from the locality. Encoding Tel Aviv-Yafo gives
// 8G4P3QPJ+4P, so the prefix is 8G4P and the full code is 8G4P3QCH+64.
// That decodes to a 0.000125° cell (~14 m) whose centre is the pair below:
// inside Tel Aviv, 1.68 km from the city centroid, ~250 m from
// Rothschild/Habima - which is where אחד העם runs.
//
// If the clinic moves, re-derive from a new Plus Code. Do not nudge these by
// hand: they place a real clinic on every map that reads the JSON-LD.
export const CLINIC_LAT = 32.070563
export const CLINIC_LNG = 34.777813

// ניקול's number, E.164 for structured data (local 052-696-0896).
// The same number in wa.me's digits-only shape lives in src/lib/whatsapp.ts
// as WHATSAPP_PHONE - if one changes, change both.
//
// Feeds `telephone` in the JSON-LD. The footer also prints the number as
// plain text in its local 052-696-0896 shape, hardcoded there rather than
// derived from this constant: the two formats serve different readers.
//
// Still deliberately NOT a `tel:` link anywhere on the page. It is the same
// number as the WhatsApp one, so as a channel it adds nothing, and as a
// button it would open a second route and weaken the single conversion the
// page is built for. It is a legitimacy signal, not a CTA.
export const CLINIC_PHONE = '+972526960896'

// No opening hours were supplied in the copy doc - `openingHoursSpecification`
// is intentionally omitted from schema.ts rather than guessed. Add it there
// (not here) once hours are confirmed.

export const INSTAGRAM_URL = 'https://www.instagram.com/nicole.benmeleh/'
export const INSTAGRAM_HANDLE = '@nicole.benmeleh'

/** Build an absolute URL from a path, using the (updatable) SITE_URL. */
export function absoluteUrl(path = ''): string {
  if (!path) return SITE_URL
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
