import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/site'
import { localePath } from '@/lib/i18n/config'

/**
 * app/sitemap.ts - Next generates /sitemap.xml from this.
 *
 * FIVE URLs since 17/12/2026. The page itself is still a single page with
 * in-page anchors only; the four extra entries are the legal/accessibility
 * routes that landed that day - the "later wave" this comment used to
 * anticipate.
 *
 * The paths here are the public URLs and they are NOT the folder paths: the
 * pages live in src/app/(he)/legal/**, inside the `(he)` route group the
 * bilingual work introduced. Parentheses make a route group, which is not a
 * URL segment - so /legal stays /legal. If the English pages later land at
 * /en/legal/*, they are four more entries here, not edits to these four.
 *
 * Why they are in here at all, given they are not marketing pages: the
 * accessibility statement is the one page on this site a visitor may search
 * for by name ("נגישות" + the clinic), and a page Google has not been told
 * about is a page she will not find. They are indexable for the same reason
 * (see src/app/(he)/legal/_meta.ts - `robots` is deliberately not
 * overridden).
 *
 * Priorities are relative only, and they say what they mean: the landing
 * page is the site (1), the three statements are reference material (0.3),
 * and the hub is the one the footer links to (0.4). `yearly` because these
 * change when a fact changes, which is rare - and when one does change, its
 * own `עודכן לאחרונה` line in the page is the honest signal, not this.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // ── שני דפי הבית, ושניהם מצהירים זה על זה (17/12/2026) ──
    // גוגל קוראת hreflang משני מקומות: תגיות בדף, ו-sitemap. התגיות
    // כבר שם (src/lib/i18n/metadata.ts); הבלוקים כאן הם המקור השני.
    //
    // localePath ולא '/en' קשיח, כדי שאם התחילית תשתנה אי פעם היא
    // תשתנה במקום אחד.
    //
    // ⚠️ ארבעת הדפים המשפטיים נשארים בלי alternates בכוונה: הם
    // קיימים בעברית בלבד, והצהרת hreflang על דף שלא קיים היא שגיאת
    // 404 ב-Search Console. כשייכתבו /en/legal/* - להוסיף גם כאן.
    {
      url: absoluteUrl('/'),
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          he: absoluteUrl(localePath('he', '/')),
          en: absoluteUrl(localePath('en', '/')),
        },
      },
    },
    {
      url: absoluteUrl(localePath('en', '/')),
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          he: absoluteUrl(localePath('he', '/')),
          en: absoluteUrl(localePath('en', '/')),
        },
      },
    },
    {
      url: absoluteUrl('/legal'),
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: absoluteUrl('/legal/accessibility'),
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: absoluteUrl('/legal/privacy'),
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: absoluteUrl('/legal/terms'),
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
