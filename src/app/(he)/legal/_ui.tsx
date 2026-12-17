import Link from 'next/link'
import { CLINIC_PHONE } from '@/lib/site'

/**
 * מכל הדף. max-w-voice הוא אותו רוחב שעמודות הטקסט בדף הבית
 * משתמשות בו, כדי ששני חלקי האתר ירגישו אותו רוחב.
 *
 * gap-14 ולא 16, ו-pt-8 ולא 10: קלף הכותרת (ראה LegalHeader) כבר
 * מביא איתו ריפוד משלו, ובלי הקיזוז הזה הדף נפתח רחוק מדי מלמעלה.
 */
export function LegalArticle({ children }: { children: React.ReactNode }) {
  return (
    <article className="mx-auto flex w-full max-w-voice flex-col gap-14 px-shell pb-24 pt-8">
      {children}
    </article>
  )
}

/**
 * סעיף תוכן.
 *
 * 17/12/2026: קו דבש מפריד ו-gap-5. קים: "העיצוב לוקה בחסר וזה צריך
 * להיות קצת פחות שחור על לבן". בלי המפריד כל הסעיפים נקראו כרצף אחד
 * ארוך, ועין שסורקת דף משפטי מחפשת בדיוק את הגבולות האלה.
 *
 * first:border-0 כי הסעיף הראשון בא מיד אחרי קלף הכותרת.
 */
export function LegalSection({ children }: { children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-5 border-t border-honey/50 pt-10 first:border-0 first:pt-0">
      {children}
    </section>
  )
}

/**
 * כותרת הדף: h1, תאריך עדכון, ופסקת פתיחה אופציונלית.
 *
 * 17/12/2026: הפך לקלף דבש. בלי הרקע הזה הדף נפתח בטקסט חשוף על קרם,
 * וארבעת הדפים נראו כקיר אחד. honey/20 הוא הגוון החם ביותר בפלטה
 * שעדיין מחזיק את ink ב-4.5:1 מעליו, והקשת (rounded-arch, 28px) היא
 * אותה צורה של קלף התמונה בהירו - כלומר הדף נקרא כאותו אתר.
 *
 * תאריך העדכון אינו קישוט: הצהרת נגישות בלי תאריך היא הצהרה שאי אפשר
 * לדעת אם היא נכונה היום.
 */
export function LegalHeader({
  title,
  updated,
  children,
}: {
  title: string
  updated: string
  children?: React.ReactNode
}) {
  return (
    <header className="flex flex-col gap-5 rounded-arch bg-honey/20 px-7 py-8 md:px-10 md:py-10">
      <h1 className="font-display text-h2 font-medium text-ink">{title}</h1>
      <p className="text-label text-ink-soft">עודכן לאחרונה: {updated}</p>
      {children ? (
        <p className="max-w-measure-wide text-lead text-ink">{children}</p>
      ) : null}
    </header>
  )
}

/**
 * חזרה לדף הריכוז. החץ מצביע ימינה כי זה RTL: בעברית "אחורה" הוא ימינה.
 * aria-hidden עליו, כי הטקסט לידו כבר אומר לאן הקישור מוביל.
 */
export function LegalBackLink() {
  return (
    <Link
      href="/legal"
      className="flex w-fit items-center gap-2 text-label text-ink-soft transition-colors hover:text-lavender focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4 flex-none"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
      </svg>
      <span className="underline underline-offset-4">מידע משפטי ונגישות</span>
    </Link>
  )
}

/**
 * כותרת סעיף.
 *
 * 17/12/2026: lavender-deep ולא ink. זה הצבע הראשי של המותג, הוא נמדד
 * 10.9:1 על הקרם, והוא מה שמבדיל כותרת מפסקה בלי להגדיל גופן.
 */
export function LegalHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-h3 font-medium text-lavender-deep">
      {children}
    </h2>
  )
}

/** פסקת גוף. measure-wide ולא רוחב המכל: שורה ארוכה מדי קשה למעקב. */
export function LegalText({ children }: { children: React.ReactNode }) {
  return <p className="max-w-measure-wide text-body text-ink-soft">{children}</p>
}

/**
 * רשימה.
 *
 * 17/12/2026: gap-3 ותבליט מרובע קטן בדבש. הנקודה הסגולה הקודמת הייתה
 * 1px נראה לעין, והרשימות נקראו כפסקה שנשברה. mt-[0.6em] מיישר את
 * התבליט לגובה ה-x של השורה הראשונה ולא לראש התיבה.
 *
 * list-none ותבליט משלנו: התבליט של הדפדפן לא נשלט ב-RTL בעקביות.
 */
export function LegalList({ items }: { items: string[] }) {
  return (
    <ul className="flex max-w-measure-wide list-none flex-col gap-3 text-body text-ink-soft">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-[0.6em] h-1.5 w-1.5 flex-none rounded-[2px] bg-honey"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * כרטיס קישור, לשלושת הדפים בדף הריכוז.
 *
 * כל הכרטיס הוא יעד הלחיצה ולא רק הכותרת שבתוכו - יעד נגיעה של כרטיס
 * שלם במקום שורת טקסט בגובה 26px. הכותרת היא <span> ולא <h3>: כותרת
 * בתוך קישור נקראת פעמיים בקורא מסך, ושלושת הכרטיסים הם רשימת ניווט
 * ולא שלושה סעיפי תוכן.
 */
export function LegalCard({
  href,
  title,
  children,
}: {
  href: string
  title: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-2 rounded-arch border border-honey bg-honey/10 p-7 transition-colors hover:border-lavender hover:bg-lavender/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2"
    >
      <span className="font-display text-h3 font-medium text-lavender-deep transition-colors group-hover:text-lavender-press">
        {title}
      </span>
      <span className="text-body text-ink-soft">{children}</span>
    </Link>
  )
}

/**
 * בלוק הדגשה: אמירה אחת שהדף עומד עליה, ושאסור שתיבלע ברצף.
 *
 * נוצר 17/12/2026. פס סגול בצד ההתחלה ולא מסגרת מלאה: מסגרת נקראת
 * כאזהרה, ופס נקרא כציטוט. המשפטים שיושבים כאן הם לא אזהרות אלא
 * הדברים הכי כנים בדף ("המקום לא מתאים לכל אחת"), וכדאי שייקראו ככה.
 *
 * ink ולא ink-soft: זה הטקסט היחיד בסעיף שאמור להיקרא ראשון.
 */
export function LegalNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="max-w-measure-wide border-s-4 border-lavender bg-lavender/5 py-4 pe-5 ps-5 text-body font-medium text-ink">
      {children}
    </p>
  )
}

/** קישור בתוך טקסט. קו תחתון ולא רק צבע - צבע לבדו אינו סימן נגיש. */
export function LegalLink({
  href,
  external = false,
  children,
}: {
  href: string
  external?: boolean
  children: React.ReactNode
}) {
  const className =
    'font-medium text-lavender underline underline-offset-4 transition-colors hover:text-lavender-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2'

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

/**
 * המספר בפורמט המקומי, נגזר מ-CLINIC_PHONE ולא מוקלד מחדש.
 *
 * site.ts מחזיק אותו כ-E.164 בשביל ה-JSON-LD ('+972526960896'), והפוטר
 * מדפיס '052-696-0896' כטקסט מקודד קשיח - החלטה מנומקת שם, שני פורמטים
 * לשני קוראים. כאן לא נפתח עותק שלישי: ארבעה דפים שמדפיסים מספר טלפון
 * ידנית הם ארבעה מקומות שישכחו להתעדכן אם המספר יתחלף.
 *
 * אותה סיבה שבגללה אין כאן tel: - ראה site.ts. זה אותו מספר כמו
 * הוואטסאפ, ולכן הוא סימן לגיטימיות ולא ערוץ נוסף.
 */
export function localPhone(): string {
  const digits = CLINIC_PHONE.replace(/^\+972/, '0')
  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`
}

/** המספר כטקסט. dir=ltr, אחרת המקפים קופצים ב-RTL (כמו בפוטר). */
export function LegalPhone() {
  return (
    <span dir="ltr" className="inline-block font-medium text-ink">
      {localPhone()}
    </span>
  )
}
