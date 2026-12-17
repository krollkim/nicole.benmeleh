import type { Metadata } from 'next'
import { absoluteUrl, SITE_NAME } from '@/lib/site'

/**
 * מטא-דאטה לארבעת הדפים המשפטיים, ממקום אחד. נוצר 17/12/2026.
 *
 * למה לפר ולא בלוק ידני בכל דף: ה-root layout מגדיר בלוק openGraph שלם
 * עם `url: SITE_URL` והכותרת של דף הבית, ומיזוג המטא-דאטה של Next הוא
 * רדוד - דף שמגדיר רק title ו-description יורש את בלוק ה-openGraph של
 * ההורה כמו שהוא, כלומר משתף את עצמו ככתובת דף הבית ועם הכותרת שלו.
 * זה שקט לגמרי בדפדפן ומתגלה רק כששולחים קישור בוואטסאפ.
 *
 * `robots` לא נדרס כאן בכוונה: הדפים האלה אינדקסביליים, ולכן הם יורשים
 * את index/follow מ-src/app/(he)/layout.tsx. דף נגישות שלא נמצא בחיפוש הוא
 * דף נגישות שלא קיים.
 *
 * הכתובות נגזרות מ-absoluteUrl() ולא נכתבות ידנית - SITE_URL הוא המקור
 * היחיד לדומיין, והוא כבר התחלף פעם אחת (אייפקס → www ב-16/12/2026).
 */
export function legalMetadata({
  title,
  description,
  path,
}: {
  /** הכותרת בלי שם האתר - הלפר מוסיף אותו. */
  title: string
  description: string
  /** נתיב מוחלט בתוך האתר, למשל '/legal/privacy'. */
  path: string
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'article',
      locale: 'he_IL',
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      // ── הוחזר 17/12/2026 ──
      // קונבנציית הקבצים של Next (src/app/opengraph-image.png) נשברה
      // כשהדפים עברו ל-route groups: בלי src/app/layout.tsx אין סגמנט
      // מרונדר שיאסוף אותה, ו-og:image פשוט נעלם. נמדד, לא הונח.
      //
      // ⚠️ שבירת קאש ידנית: פייסבוק ולינקדאין מקאשים לפי URL. להחליף
      // את הכרטיס = להעלות og-image-v2.png ולעדכן גם כאן וגם
      // ב-src/lib/i18n/metadata.ts. לא לדרוס את v1.
      images: [
        {
          url: '/og-image-v1.png',
          width: 1200,
          height: 630,
          alt: 'חדר הטיפולים של ניקול בן מלך: מיטת טיפולים מול חלון גדול עם עץ בחוץ, לצד סימן הגל של הקליניקה',
        },
      ],
    },
    twitter: {
      card: 'summary',
      title: fullTitle,
      description,
    },
  }
}
