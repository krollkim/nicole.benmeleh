import type { Metadata, Viewport } from 'next'
import '../globals.css'

import RootShell from '@/lib/i18n/RootShell'
import { localeMetadata } from '@/lib/i18n/metadata'
import { getDictionary } from '@/dictionaries'

/**
 * ה-root layout האנגלי. משרת את /en ואת כל מה שיושב תחת src/app/(en)/.
 *
 * תאום של src/app/(he)/layout.tsx, ובכוונה כמעט ריק: כל מה שמשותף
 * לשתי השפות - הפונטים, קישור הדילוג, GSAPInit, ה-JSON-LD, <body> -
 * יושב ב-RootShell, כך שתוספת לדף אחד לא יכולה לפסוח על השני בשקט.
 * מה ששונה כאן הוא שני ארגומנטים: 'en' במקום 'he', והמילון שלו.
 *
 * ⚠️ globals.css מיובא גם כאן ולא רק ב-(he). שני root layouts הם שני
 * עצי מסמך נפרדים, ו-import בקבוצה אחת לא מגיע לשנייה. בלי השורה הזאת
 * /en מקבל HTML בלי שום CSS.
 *
 * ה-dir מתהפך ל-ltr ב-RootShell לפי LOCALE_META, וזה כמעט כל מה שצריך:
 * הקוד כבר כתוב בתכונות לוגיות (ps/pe, start/end, rounded-ss), אז הוא
 * מתהפך מעצמו. היוצא מן הכלל היחיד הוא מפת הגוף ב-Symptoms, ששם
 * left/right פיזיים נשארים פיזיים בכוונה - הנקודות חייבות לשבת על
 * בובת העץ שבתצלום, שלא מתהפכת.
 *
 * ⚠️ כל מחרוזת אנגלית באתר היא טיוטה שממתינה לאישור של ניקול.
 * ראה את ההערה בראש src/dictionaries/en.ts.
 */
const dict = getDictionary('en')

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = localeMetadata('en', dict)

export default function EnRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell locale="en" dict={dict}>
      {children}
    </RootShell>
  )
}
