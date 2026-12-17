import type { Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/dictionaries/types'
import { he } from '@/dictionaries/he'
import { en } from '@/dictionaries/en'

/**
 * המילונים, לפי שפה.
 *
 * ייבוא סטטי ולא dynamic import: שני המילונים יחד הם כמה עשרות קילובייט
 * של טקסט, שניהם נדרשים בזמן בילד (שני הדפים סטטיים), ושניהם נצרכים
 * ב-Server Components. טעינה עצלה כאן הייתה מוסיפה async לכל קריאה
 * בלי לחסוך דבר בצד הלקוח - המילון מגיע לקומפוננטות כ-props, לא
 * כ-import.
 */
export const dictionaries: Record<Locale, Dictionary> = { he, en }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}

export type { Dictionary } from '@/dictionaries/types'
