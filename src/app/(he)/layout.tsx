import type { Metadata, Viewport } from 'next'
import '../globals.css'

import RootShell from '@/lib/i18n/RootShell'
import { localeMetadata } from '@/lib/i18n/metadata'
import { getDictionary } from '@/dictionaries'

/**
 * ה-root layout העברי. משרת את / ואת כל מה שיושב תחת src/app/(he)/.
 *
 * ── למה זה כאן ולא ב-src/app/layout.tsx (17/12/2026) ──
 * כשנוספה אנגלית, <html> היה צריך להחליף lang ו-dir לפי השפה, ו-App
 * Router נותן את זה רק ל-root layout. root layout אחד מחזיק ערך אחד,
 * אז שתי שפות דורשות שני root layouts - וזה מה ש-(he) ו-(en) הן.
 * הכתובות לא השתנו: סוגריים הן קבוצת נתיבים, והיא לא נכנסת ל-URL.
 *
 * ⚠️ התוצאה: אין יותר src/app/layout.tsx, ולכן כל נתיב חדש חייב לשבת
 * בתוך (he) או (en). נתיב ישירות תחת src/app/ יחזיר 200 עם
 * "Missing <html> and <body> tags in the root layout" בגוף - שגיאה
 * שלא נראית כשגיאה. הדפים המשפטיים כבר הוזזו ל-src/app/(he)/legal/
 * מהסיבה הזאת.
 *
 * ── INDEXABLE since 16/12/2026 ──
 * ה-`robots` (ב-src/lib/i18n/metadata.ts) ו-`allow: '/'` ב-
 * src/app/robots.ts הם זוג. החזרת אחד בלי השני משאירה את האתר חסום
 * למחצה בצורה שקשה להבחין בה: robots.txt יתיר את הסריקה בזמן שתגית
 * ה-meta עדיין תבקש מגוגל להוריד את הדף מהאינדקס.
 *
 * מוגש מ-https://www.nicolebenmeleh.com - Netlify, www הוא הדומיין
 * הראשי והאפקס מפנה אליו ב-301, Let's Encrypt בתוקף עד 16/03/2027.
 * רשימת ההשקה המלאה נמצאת ב-src/app/robots.ts.
 */
const dict = getDictionary('he')

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = localeMetadata('he', dict)

export default function HeRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell locale="he" dict={dict}>
      {children}
    </RootShell>
  )
}
