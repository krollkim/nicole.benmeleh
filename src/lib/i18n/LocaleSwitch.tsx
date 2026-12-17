import { LOCALE_META, type Locale, localePath, otherLocale } from '@/lib/i18n/config'

/**
 * מחליף השפה. EN / HE, הפעילה בולטת והשנייה דהויה.
 *
 * זה בדיוק הדפוס של smileysolution.com, שם הוא יושב בסוף סרגל הניווט
 * בדסקטופ וגם בתוך תפריט המובייל. הבדל אחד ומכוון: שם זה <button>
 * שמחליף locale ב-JS, וכאן זה <a> לכתובת אמיתית. ניווט בין שתי
 * קבוצות root layout שונות גורם ל-full page load בכל מקרה (זה מתועד
 * ב-docs של Next), אז כפתור לא היה חוסך כלום - והוא היה מסתיר את
 * היעד מגוגל ומקורא מסך. קישור אמיתי הוא גם מה ש-hreflang מצהיר
 * עליו, כלומר שני המנגנונים מצביעים על אותו מקום.
 *
 * ה-aria-label נכתב בשפת היעד ("Switch to English" / "מעבר לעברית"),
 * כי זו הודעה למי שעומדת לעבור לשם, ו-lang על ה-<a> אומר לקורא מסך
 * להחליף הגייה. בלי זה "EN" נקרא בעברית, כלומר "אה-ננ".
 *
 * ה-aria-label לבדו נושא את כל המידע, ולכן אין כאן sr-only נוסף.
 * היה כאן אחד ("EN → HE") שנועד לכסות את WCAG 1.4.1, כלומר שהשפה
 * הפעילה לא תסומן בצבע בלבד. הוא היה חסר תועלת: aria-label *דורס*
 * את תוכן האלמנט בחישוב השם הנגיש, אז קורא מסך מעולם לא הקריא אותו.
 * מה שמחליף אותו הוא שהשם הנגיש כבר אומר את הפעולה במפורש, ושפת
 * הדף הנוכחית מוכרזת ממילא דרך <html lang>.
 *
 * `path` הוא הנתיב הקנוני בעברית של הדף הנוכחי, כדי שמעבר שפה יישאר
 * באותו דף. בדף הבית זה '/'. בדפים המשפטיים זה יהיה '/legal' וכו'
 * ברגע שתהיה להם גרסה אנגלית - ראה docs/i18n-followups.md.
 */
export interface LocaleSwitchProps {
  /** השפה שהדף הנוכחי מוצג בה. */
  locale: Locale
  /** הנתיב הקנוני (העברי) של הדף הנוכחי. ברירת מחדל: דף הבית. */
  path?: string
  /** מחלקות לעטיפה, לשליטה בגודל ובהסתרה רספונסיבית. */
  className?: string
}

export default function LocaleSwitch({ locale, path = '/', className = '' }: LocaleSwitchProps) {
  const other = otherLocale(locale)
  const target = LOCALE_META[other]

  return (
    <a
      href={localePath(other, path)}
      hrefLang={target.lang}
      lang={target.lang}
      aria-label={target.switchLabel}
      className={
        'inline-flex items-center gap-1.5 text-label font-medium tracking-[0.1em] text-ink ' +
        'transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 ' +
        'focus-visible:ring-lavender focus-visible:ring-offset-2 ' +
        className
      }
    >
      {/* סדר קבוע EN / HE בשתי השפות, כמו ב-smileysolution. הוא לא
          מתהפך ב-RTL כי שני האיברים לטיניים, והיפוך היה קורא כתקלה.
          dir=ltr נועל את זה: בלעדיו ה-"/" קופץ בין הצדדים.

          ⚠️ הבולטת היא השפה ה*פעילה*, לא היעד. זה נראה הפוך כשקוראים
          את הקוד - הקישור מוביל ל-other, אבל הדגש הוא על locale -
          ולכן זה נכתב פה: המחליף מראה "איפה את עכשיו", והעמום הוא
          מה שאפשר ללחוץ עליו. זה מה ש-smileysolution עושה (בדף
          העברי שלו HE לבן ו-EN אפור), וזה גם מה שאנשים מצפים לו
          ממחליף שפה. בגרסה הראשונה כאן זה היה הפוך ונתפס בצילום
          מסך של /en, שבו EN היה דהוי. */}
      <span dir="ltr" className="flex items-center gap-1.5">
        <span className={locale === 'en' ? 'text-ink' : 'text-ink-soft/60'}>
          {LOCALE_META.en.label}
        </span>
        <span aria-hidden="true" className="text-ink-soft/40">
          /
        </span>
        <span className={locale === 'he' ? 'text-ink' : 'text-ink-soft/60'}>
          {LOCALE_META.he.label}
        </span>
      </span>
    </a>
  )
}
