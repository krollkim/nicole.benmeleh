import type { Metadata } from 'next'

import { DEFAULT_LOCALE, LOCALE_META, type Locale, localePath } from '@/lib/i18n/config'
import type { Dictionary } from '@/dictionaries/types'
import { SITE_URL, absoluteUrl } from '@/lib/site'

/**
 * hreflang + canonical + og:locale לעמוד אחד, בשתי השפות.
 *
 * `path` הוא תמיד הנתיב הקנוני בעברית ('/' לדף הבית), ו-localePath
 * מתרגם אותו לכל שפה. כך יש מקום אחד שיודע ש-en יושבת תחת /en, וכשזה
 * ישתנה אף קריאה לא צריכה להשתנות.
 *
 * הנתיבים נשארים יחסיים בכוונה: Next פותר אותם מול metadataBase, שהוא
 * SITE_URL מ-src/lib/site.ts. זה שומר על מקור אמת אחד לדומיין - אם
 * נכתוב כאן כתובות מוחלטות, יהיו שני מקומות שצריך לעדכן ביום שהוא
 * ישתנה. הפלט ב-<head> מוחלט בכל מקרה, וזה אומת.
 *
 * x-default מצביע על העברית, לא על האנגלית. זה ההפך מ-smileysolution.com,
 * ובכוונה: שם הקהל בינלאומי, וכאן הוא נשים בישראל. x-default הוא מה
 * שגוגל מגיש למי שאין לו התאמת שפה, וברירת המחדל הנכונה כאן היא עברית.
 */
export function localeAlternates(locale: Locale, path = '/'): Metadata['alternates'] {
  return {
    canonical: localePath(locale, path),
    languages: {
      he: localePath('he', path),
      en: localePath('en', path),
      'x-default': localePath(DEFAULT_LOCALE, path),
    },
  }
}

/**
 * כרטיס השיתוף. 1200x630 הוא הגודל שפייסבוק, לינקדאין וטוויטר מצפים לו,
 * והמידות נמדדו מה-IHDR של הקובץ עצמו ולא הונחו.
 *
 * ⚠️ להחליף את התמונה = להעלות og-image-v2.png ולעדכן כאן. דריסה של
 * v1 תשאיר את הגרסה הישנה בקאשים של הרשתות החברתיות.
 */
const OG_IMAGE = {
  url: '/og-image-v1.png',
  width: 1200,
  height: 630,
} as const

/** og:locale של השפה הנוכחית + og:locale:alternate של השנייה. */
export function localeOpenGraph(locale: Locale): {
  locale: string
  alternateLocale: string[]
} {
  const other = locale === 'he' ? 'en' : 'he'
  return {
    locale: LOCALE_META[locale].ogLocale,
    alternateLocale: [LOCALE_META[other].ogLocale],
  }
}

/**
 * הבלוק המלא של <head> לדף בית, בשפה אחת.
 *
 * נבנה מתוך המילון כדי שלא יהיה מקום שני שמחזיק כותרת ותיאור. הבלוק
 * העברי כאן זהה מילה במילה למה שישב ב-src/app/layout.tsx לפני פיצול
 * השפות - זה אומת מול ה-HTML הבנוי, לא רק מול הקוד.
 *
 * ── `openGraph.images` מוגדר כאן, וזה שינוי (17/12/2026) ──
 *
 * קודם התמונה הגיעה מ-src/app/opengraph-image.png דרך קונבנציית
 * הקבצים של Next, וההערה הישנה כאן אמרה לא לגעת בה כדי לא לאבד את
 * ה-hash לשבירת קאש.
 *
 * ⚠️ הקונבנציה הזאת נשברה ברגע שהדף עבר לתוך route group. קובץ
 * מטא-דאטה ב-src/app/ נסמך על כך שיש שם סגמנט מרונדר, ובלי
 * src/app/layout.tsx אין - אז og:image פשוט הפסיק להיפלט, *בשתי*
 * השפות. זה נמדד על ה-HTML הבנוי, לא הונח: icon ו-apple-touch-icon
 * שרדו (הם נאספים גלובלית), og:image לא.
 *
 * לכן התמונה עברה ל-public/og-image-v1.png ומוגדרת כאן במפורש.
 * שלוש תוצאות:
 *   · היא חוזרת לשתי השפות.
 *   · og:image:alt נפלט סוף סוף. הוא היה חסר גם קודם - ההערה הישנה
 *     בראש src/app/(he)/layout.tsx הודתה בזה - כי בלוק ה-openGraph
 *     הצל על opengraph-image.alt.txt. עכשיו הוא מהמילון, כלומר גם
 *     מתורגם.
 *   · שבירת הקאש היא עכשיו ידנית: הגרסה בשם הקובץ. פייסבוק ולינקדאין
 *     מקאשים לפי URL, אז החלפת התמונה מחייבת v2 ולא דריסה של v1.
 *
 * התמונה עצמה זהה בשתי השפות, והטקסט שעליה עברי. זה פער ידוע -
 * ראה docs/i18n-followups.md.
 *
 * `robots` זהה בשתי השפות. הוא צמוד ל-`allow: '/'` ב-
 * src/app/robots.ts - שניהם זוג, והחזרת אחד בלי השני משאירה את האתר
 * חסום למחצה בצורה שקשה להבחין בה.
 */
export function localeMetadata(locale: Locale, dict: Dictionary): Metadata {
  const og = localeOpenGraph(locale)

  return {
    metadataBase: new URL(SITE_URL),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: localeAlternates(locale, '/'),
    openGraph: {
      type: 'website',
      locale: og.locale,
      alternateLocale: og.alternateLocale,
      url: absoluteUrl(localePath(locale, '/')),
      siteName: dict.meta.siteName,
      title: dict.meta.title,
      description: dict.meta.description,
      images: [
        {
          url: OG_IMAGE.url,
          width: OG_IMAGE.width,
          height: OG_IMAGE.height,
          alt: dict.meta.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.title,
      description: dict.meta.description,
      images: [OG_IMAGE.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  }
}
