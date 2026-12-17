/**
 * שתי שפות, מקור אמת אחד. he בשורש, en תחת /en.
 *
 * למה הגדרה ידנית ולא next-intl: אפס תלויות חדשות הוא אילוץ קשיח
 * בפרויקט הזה (ראה ההנחיות הגלובליות של קים). next-intl, next-i18next
 * וחברותיהן לא נשקלו ברצינות - הן לא מותקנות, ואנחנו לא מתקינים.
 * מה שצריך מהן כאן הוא שני דברים בלבד: מילון מוקלד, ו-hreflang. שניהם
 * קצרים יותר מלהתקין ספרייה.
 *
 * ── למה /en ולא /[locale]/ ──
 * העברית נשארת ב-/ כי הדומיין כבר אונדקס שם (16/12/2026), ושינוי
 * הכתובת של הדף היחיד שיש לאתר היה מבקש מגוגל לפתור הפניה על כל
 * קראול. smileysolution.com הוא /he ו-/en משניהם, אבל הוא נבנה ככה
 * מהיום הראשון.
 *
 * ── ולמה בכל זאת route groups ──
 * App Router מאפשר ל-<html> לקבל lang/dir רק ב-root layout, ו-root
 * layout אחד יכול להחזיק ערך אחד. כדי ששתי השפות יקבלו <html> משלהן
 * צריך שני root layouts, וזה בדיוק מה ש-(he) ו-(en) עושים - בלי
 * לשנות אף כתובת, ובלי סגמנט דינמי.
 *
 * ⚠️ המחיר: אין יותר src/app/layout.tsx, ולכן כל נתיב חדש חייב לשבת
 * בתוך אחת הקבוצות. ראה docs/i18n-followups.md.
 */

export const LOCALES = ['he', 'en'] as const

export type Locale = (typeof LOCALES)[number]

/** העברית היא ברירת המחדל וגם ה-x-default: הקהל הוא ישראלי. */
export const DEFAULT_LOCALE: Locale = 'he'

export interface LocaleMeta {
  /** הערך של <html lang>. */
  lang: string
  /** הערך של <html dir>. */
  dir: 'rtl' | 'ltr'
  /** og:locale. */
  ogLocale: string
  /** תחילית הנתיב. ריקה לעברית, כי היא יושבת בשורש. */
  prefix: string
  /** מה שכתוב על מחליף השפה כשהשפה הזאת פעילה. */
  label: string
  /** aria-label של הקישור שמוביל לשפה הזאת. באנגלית תמיד, כי זו הודעה לקורא מסך בשפת היעד. */
  switchLabel: string
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  he: {
    lang: 'he',
    dir: 'rtl',
    ogLocale: 'he_IL',
    prefix: '',
    label: 'HE',
    switchLabel: 'מעבר לעברית',
  },
  en: {
    lang: 'en',
    dir: 'ltr',
    ogLocale: 'en_US',
    prefix: '/en',
    label: 'EN',
    switchLabel: 'Switch to English',
  },
}

/**
 * נתיב פנימי לשפה. `path` הוא תמיד הנתיב העברי הקנוני ('/', '/legal').
 *
 *   localePath('he', '/')       → '/'
 *   localePath('en', '/')       → '/en'
 *   localePath('en', '/legal')  → '/en/legal'
 */
export function localePath(locale: Locale, path = '/'): string {
  const { prefix } = LOCALE_META[locale]
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  return `${prefix}${clean}` || '/'
}

/** השפה השנייה. עם שתי שפות זה פשוט "ההפך". */
export function otherLocale(locale: Locale): Locale {
  return locale === 'he' ? 'en' : 'he'
}
