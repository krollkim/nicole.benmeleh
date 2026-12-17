'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'

import { WHATSAPP_PHONE, buildWhatsAppUrl } from '@/lib/whatsapp'
import type {
  A11yContrastKey,
  A11yToggleKey,
  Dictionary,
} from '@/dictionaries/types'

/**
 * תוסף נגישות צף. הועבר לכאן 17/12/2026.
 *
 * ── מאיפה זה הגיע ──
 * המקור הוא MK-STUDIO/src/components/AccessibilityWidget.tsx, שקים כתב
 * מול ת"י 5568. ההתנהגות הועברה כמו שהיא: אותם תשעה מפתחות ב-Prefs,
 * אותה כתיבה ל-data-attributes ול-CSS vars על <html>, אותו localStorage,
 * Alt+A פותח וסוגר, Esc סוגר, ופוקוס לכוד בפאנל פתוח. מה שהשתנה הוא
 * העיצוב ושלוש החלטות מבניות, וכולן רשומות כאן.
 *
 * ── מה הוחלף, ולמה ──
 *
 * 1. העיצוב. המקור החזיק פלטת סטודיו חמה (כתום לבנים) כאובייקט inline
 *    styles עם prop בשם `theme`. כאן הצבעים מגיעים מהטוקנים של
 *    src/app/globals.css דרך קלאסים של Tailwind, וה-prop נמחק: פלטה
 *    שעוברת כ-prop היא מקור אמת שני, וזה בדיוק מה שמערכת הטוקנים קיימת
 *    כדי למנוע. שינוי של --color-lavender מגיע לתוסף מעצמו.
 *
 * 2. ה-CSS הגלובלי. במקור הוא הוזרק כ-<style dangerouslySetInnerHTML>
 *    מתוך הקומפוננטה. כאן הוא יושב בתחתית src/app/globals.css, כי שם
 *    הוא נטען לפני הצביעה הראשונה ולא אחריה, ושתי קבוצות הנתיבים
 *    מייבאות את הקובץ ממילא.
 *
 * 3. ה-docking. במקור הכפתור הצף היה מוסתר כל עוד ההירו על המסך
 *    (usePastHero), כי שם ישב כפתור וואטסאפ צף באותה פינה ושני עיגולים
 *    נחתו זה על זה בטלפון. ⚠️ כאן אין התנגשות: הכפתור הצף הוסר
 *    ב-11/10/2026 בדיוק כדי לפנות את המשבצת הזאת (ראה ההערה בתחתית
 *    src/lib/i18n/RootShell.tsx), ונמדד שאין שום אלמנט fixed אחר בתחתית
 *    המסך. לכן ה-hook לא הועבר והכפתור גלוי תמיד. זה לא קיצור דרך: תוסף
 *    נגישות שלא נראה בפריים הראשון הוא המקום האחד שבו "מוסתר בצד" הוא
 *    תקלה ולא עידון.
 *
 * ── מיקום ──
 * אותה גיאומטריה בדיוק של WhatsAppFloat.tsx שישב כאן לפניו: עיגול 56,
 * bottom עם env(safe-area-inset-bottom), ו-inset-inline-end. תכונה לוגית
 * ולא left/right, ולכן הכפתור יושב בשמאל-למטה בעברית ובימין-למטה
 * ב-/en, בלי אף שורת קוד שמבדילה ביניהן.
 *
 * ── הגדלת טקסט באתר הזה ──
 * סקלת הטיפוגרפיה כתובה clamp(rem, rem + vw, rem). ה-rem גדל עם
 * --a11y-scale וה-vw לא, אבל הגבולות של ה-clamp הם rem טהור, ולכן
 * בפועל הטקסט כמעט תמיד נוחת על אחד מהם ומוכפל במלוא היחס. נמדד
 * ב-390 וב-1440: הגוף עלה פי 1.50 ו-1.46, והכותרת פי 1.50 בשתיהן.
 *
 * ⚠️ סקשן 4 מצמיד ScrollTrigger לגובה הסקשן. הגדלת טקסט משנה גבהים,
 * ו-GSAP לא מרענן מעצמו. לא נראה שבור בבדיקה, אבל אם יתגלה - התיקון
 * הוא ScrollTrigger.refresh() בתגובה לשינוי הסקייל, לא כאן.
 */

/** שש מדרגות, 100% עד 200%. אותן מדרגות כמו במקור. */
const SCALE_STEPS = [1, 1.15, 1.3, 1.5, 1.75, 2] as const

const STORAGE_KEY = 'a11y:prefs:v1'

/** סדר המתגים בפאנל. גם הסדר שבו הם נקראים ב-Tab. */
const TOGGLE_KEYS: readonly A11yToggleKey[] = [
  'font',
  'spacing',
  'links',
  'stopMotion',
  'bigCursor',
  'guide',
  'hideImages',
]

const CONTRAST_KEYS: readonly A11yContrastKey[] = ['none', 'dark', 'light', 'mono']

/**
 * ההעדפות. `step` הוא אינדקס ב-SCALE_STEPS, והשאר בוליאני.
 *
 * הטיפוס נגזר מ-A11yToggleKey ולא נכתב ידנית, כך שמתג שנוסף למילון
 * ולא לכאן (או להפך) נופל בקומפילציה.
 */
type Prefs = {
  step: number
  contrast: A11yContrastKey
} & Record<A11yToggleKey, boolean>

const DEFAULTS: Prefs = {
  step: 0,
  contrast: 'none',
  font: false,
  spacing: false,
  links: false,
  stopMotion: false,
  bigCursor: false,
  guide: false,
  hideImages: false,
}

/**
 * טבעת הפוקוס של הבית, כפי שהיא ב-WhatsAppLeadButton.tsx ובנאבבר:
 * מבטלים את ה-outline הגלובלי ושמים ring.
 *
 * לבנדר על קרם ולא דבש. דבש על קרם נמדד 1.79:1 ונופל גם מול הסף של
 * 3:1 לרכיבי ממשק, ולכן ring-honey בקוד הקיים מופיע בפוטר בלבד - שם
 * הרקע הוא lavender-deep. אותו היגיון כאן: FOCUS_DEEP הוא לכפתור
 * הסגירה, שהוא הרכיב היחיד בפאנל שיושב על הפס העמוק.
 */
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2'
const FOCUS_DEEP =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2'

/**
 * גבול של רכיב ממשק, לא של קישוט.
 *
 * border-ink/15 ו-ink/20 הם האידיום של האתר לקווי הפרדה, והם נכונים
 * שם - קו מפריד הוא קישוט ואין לו סף ניגודיות. כפתור הוא רכיב ממשק,
 * ו-WCAG 1.4.11 דורש ממנו 3:1 מול הרקע הסמוך. נמדד על קרם: ink/15 נותן
 * 1.50:1, ink/20 נותן 1.50:1, ו-ink/60 נותן 4.28:1. לכן כל מה שאפשר
 * ללחוץ עליו בפאנל מקבל ink/60, וקווי ההפרדה נשארים ink/15.
 */
const CONTROL_EDGE = 'border border-ink/60'

/** האייקון האוניברסלי לנגישות. 28 בתוך עיגול 56, כמו אייקון הוואטסאפ שישב כאן. */
const A11yGlyph = () => (
  <svg
    viewBox="0 0 48 48"
    width="28"
    height="28"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth={3.5}
    strokeLinecap="round"
  >
    <circle cx="24" cy="9" r="4.5" fill="currentColor" stroke="none" />
    <path d="M8 18 H40" />
    <path d="M24 18 V30" />
    <path d="M24 30 L16 43" />
    <path d="M24 30 L32 43" />
  </svg>
)

export interface AccessibilityWidgetProps {
  /** כל הכיתובים, בשפת הדף. */
  d: Dictionary['a11y']
  /**
   * הצהרת הנגישות המלאה. קיימת בעברית בלבד, ולכן אותו יעד בשתי
   * השפות - ראה ההערה מעל `a11y` ב-src/dictionaries/en.ts.
   */
  statementHref?: string
}

export default function AccessibilityWidget({
  d,
  statementHref = '/legal/accessibility',
}: AccessibilityWidgetProps) {
  const [open, setOpen] = useState(false)
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const launcherRef = useRef<HTMLButtonElement | null>(null)
  const guideRef = useRef<HTMLDivElement | null>(null)

  /*
   * ⚠️ מראה של prefs ב-ref, ושמירה שקורית רק בתגובה ללחיצה.
   *
   * זה תיקון לבאג שהגיע מהמקור, ואומת כאן ב-17/12/2026: ההעדפות לא שרדו
   * רענון דף. במקור ה-localStorage.setItem ישב ב-effect שתלוי ב-prefs,
   * כלומר רץ גם בטעינה הראשונה - כש-prefs עדיין DEFAULTS - ודרס את מה
   * שהיה שמור לפני שה-effect שקורא אותו הספיק לפעול שוב. ב-StrictMode,
   * שמריץ כל effect פעמיים במצב פיתוח, זה בדיוק מה שקרה: הקריאה
   * הראשונה תפסה את הערך, הכתיבה הראשונה מחקה אותו, והקריאה השנייה
   * כבר מצאה DEFAULTS. נמדד: אחרי רענון, 150% וניגודיות בהירה חזרו
   * ל-100% וברירת מחדל.
   *
   * התיקון הוא לא דגל "כבר התבצעה הידרציה" (ref שורד remount של
   * StrictMode, ולכן הדגל לא פותר), אלא הפרדה: שמירה היא תוצאה של
   * פעולת משתמשת ולא של רנדור. ה-ref מתעדכן סינכרונית, ולכן גם שתי
   * לחיצות באותו batch נספרות נכון - וזה מייתר גם updater פונקציונלי.
   */
  const prefsRef = useRef<Prefs>(DEFAULTS)

  const commit = useCallback((patch: Partial<Prefs> | ((p: Prefs) => Partial<Prefs>)) => {
    const base = prefsRef.current
    const next: Prefs = { ...base, ...(typeof patch === 'function' ? patch(base) : patch) }
    prefsRef.current = next
    setPrefs(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      /* מצב פרטי או מכסה מלאה. ההתאמה הוחלה, רק לא נשמרה. */
    }
  }, [])

  const setContrast = useCallback(
    (value: A11yContrastKey) => commit({ contrast: value }),
    [commit]
  )
  const flip = useCallback(
    (key: A11yToggleKey) => commit((p) => ({ [key]: !p[key] }) as Partial<Prefs>),
    [commit]
  )
  const bumpStep = useCallback(
    (delta: number) =>
      commit((p) => ({
        step: Math.min(SCALE_STEPS.length - 1, Math.max(0, p.step + delta)),
      })),
    [commit]
  )
  const reset = useCallback(() => commit(DEFAULTS), [commit])

  /* קריאת ההעדפות השמורות. רץ אחרי ההידרציה, כי localStorage לא קיים בשרת. */
  useEffect(() => {
    let next: Prefs = { ...DEFAULTS }
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) next = { ...next, ...(JSON.parse(raw) as Partial<Prefs>) }
    } catch {
      /* מצב פרטי, מכסה מלאה, JSON פגום. ברירות המחדל תקפות בכל אחד מהם. */
    }
    // מי שביקש מהמערכת להפחית תנועה כבר ענה על השאלה הזאת.
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      next.stopMotion = true
    }
    prefsRef.current = next
    setPrefs(next)
  }, [])

  /* החלה על <html> בלבד. זה כל המנגנון - ה-CSS יושב ב-globals.css. */
  useEffect(() => {
    const el = document.documentElement
    const scale = SCALE_STEPS[prefs.step] ?? 1
    el.style.setProperty('--a11y-scale', String(scale))
    el.style.setProperty('--a11y-lh', prefs.spacing ? '2.05' : 'normal')
    el.style.setProperty('--a11y-ls', prefs.spacing ? '0.045em' : 'normal')
    el.dataset.a11yScaled = scale !== 1 ? 'true' : 'false'
    el.dataset.a11yContrast = prefs.contrast
    el.dataset.a11ySpacing = prefs.spacing ? 'on' : 'off'
    el.dataset.a11yFont = prefs.font ? 'on' : 'off'
    el.dataset.a11yLinks = prefs.links ? 'on' : 'off'
    el.dataset.a11yMotion = prefs.stopMotion ? 'off' : 'on'
    el.dataset.a11yCursor = prefs.bigCursor ? 'big' : 'normal'
    el.dataset.a11yImages = prefs.hideImages ? 'off' : 'on'
  }, [prefs])

  /* Alt+A. e.code כי בפריסת מקלדת עברית מקש A מפיק 'ש' ו-e.key לא יעזור. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && (e.code === 'KeyA' || e.key.toLowerCase() === 'a')) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  /* Esc. אפקט נפרד שתלוי ב-open, כדי שה-focus() לא ירוץ בתוך updater של
     setState - ב-StrictMode הוא מופעל פעמיים, ו-updater חייב להיות טהור. */
  useEffect(() => {
    if (!open) return
    const onEsc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      launcherRef.current?.focus()
    }
    window.addEventListener('keydown', onEsc)
    return () => window.removeEventListener('keydown', onEsc)
  }, [open])

  /* סרגל הקריאה עוקב אחרי העכבר. */
  useEffect(() => {
    if (!prefs.guide) return
    const onMove = (e: MouseEvent) => {
      const g = guideRef.current
      if (g) g.style.top = `${Math.max(0, e.clientY - 29)}px`
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [prefs.guide])

  /* פוקוס ראשון + מלכודת פוקוס כל עוד הפאנל פתוח. */
  useEffect(() => {
    if (!open) return
    const panel = panelRef.current

    /*
     * ⚠️ הפוקוס הראשון. באג שהגיע מהמקור, אובחן ותוקן ב-17/12/2026.
     *
     * התסמין: אחרי פתיחה, document.activeElement נשאר <body>. כלומר
     * מלכודת הפוקוס לא התחילה בכלל, וה-Tab הראשון החזיר לנאבבר - בדיוק
     * מה שהפאנל אמור למנוע.
     *
     * האבחון, בשלושה מדידות: (1) focus() ידני אחרי שהפאנל כבר גלוי
     * עובד, אז הסלקטור תקין. (2) עטיפה ב-requestAnimationFrame לא
     * עזרה. (3) מוניטור על HTMLElement.prototype.focus הראה שהקריאה
     * כן מתבצעת, ושבתוכה getComputedStyle(panel).visibility מחזיר
     * 'hidden' - ואלמנט כזה אינו focusable, כך שהקריאה חוזרת ריקה.
     *
     * ⚠️ הסיבה היא ה-visibility שהיה בתוך ה-transition. ערך של תכונה
     * לא-רציפה ב-t=0 הוא עדיין ערך ההתחלה, ולכן ברגע הפתיחה הדפדפן
     * עדיין רואה hidden. התיקון עצמו נמצא ב-style של הפאנל למטה, לא
     * כאן. השורה הזאת היא חגורה נוספת: offsetHeight מאלץ חישוב סגנון
     * סינכרוני, כך שגם אם מישהו יחזיר מעבר על visibility, הפוקוס לא
     * ייפול בשקט.
     */
    const first = panel?.querySelector<HTMLElement>(
      'button, a, [tabindex]:not([tabindex="-1"])'
    )
    if (first) {
      void first.offsetHeight
      first.focus()
    }

    const onTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !panel) return
      const items = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )
      )
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onTab)
    return () => document.removeEventListener('keydown', onTab)
  }, [open])

  const scalePct = Math.round((SCALE_STEPS[prefs.step] ?? 1) * 100)
  const atMin = prefs.step === 0
  const atMax = prefs.step === SCALE_STEPS.length - 1

  return (
    <>
      {prefs.guide && (
        <div
          ref={guideRef}
          data-a11y-ui=""
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[56] h-[58px] border-y-2 border-lavender bg-lavender/10"
        />
      )}

      {/*
        pointer-events-none על המכל, ולא על אף אחד מהילדים.

        הפאנל הסגור הוא visibility:hidden, כלומר עדיין תופס פריסה - המכל
        נשאר ברוחב 336 ובגובה שעד 512px. בלי השורה הזאת הוא היה בולע
        כל קליק בשטח הזה. הכפתור והפאנל מצטרפים בחזרה כל אחד לעצמו.

        z-[55]: מעל הנאבבר (z-50), מתחת לקישור הדילוג (z-[60]). הקישור
        נשאר מעליו בכוונה - הוא הדבר הראשון שמקבל פוקוס בדף.

        אין dir="rtl" כאן, בניגוד למקור: הכיוון מגיע מ-<html> לפי השפה.
      */}
      <div
        data-a11y-ui=""
        className="pointer-events-none fixed z-[55] flex flex-col items-end gap-4"
        style={{
          bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
          insetInlineEnd: '1.25rem',
        }}
      >
        <div
          ref={panelRef}
          role="dialog"
          aria-label={d.panelAria}
          aria-hidden={!open}
          className={`flex max-h-[min(32rem,70svh)] w-[21rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-arch border border-ink/20 bg-ground text-ink shadow-arch ${
            open
              ? 'pointer-events-auto visible translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none invisible translate-y-2.5 scale-[0.97] opacity-0'
          }`}
          style={{
            /* origin-bottom ולא פינה: transform-origin לא מקבל תכונות
               לוגיות, ופינה פיזית הייתה נכונה בשפה אחת ושגויה בשנייה. */
            transformOrigin: 'bottom',
            /*
             * ⚠️ שתי הצהרות ולא אחת, ו-visibility מקבל 0s בשתיהן. זה
             * תיקון לבאג שהגיע מהמקור ואומת ב-17/12/2026.
             *
             * במקור ה-visibility היה בתוך המעבר ('visibility .22s').
             * לפי המפרט, הערך של תכונה לא-רציפה בזמן t=0 הוא עדיין ערך
             * ההתחלה - כלומר ברגע הפתיחה הדפדפן עוד רואה hidden, ואלמנט
             * כזה אינו focusable. התוצאה: ה-effect קרא focus() על כפתור
             * הסגירה, הקריאה חזרה בלי לעשות כלום, ומלכודת הפוקוס לא
             * התחילה בכלל. נמדד ישירות - בתוך ה-focus() שנרשם,
             * getComputedStyle(panel).visibility החזיר 'hidden'.
             *
             * לכן: בפתיחה ה-visibility מתחלף מיד (0s בלי השהיה), ובסגירה
             * הוא מתחלף רק אחרי שהדהייה נגמרה (0s עם השהיה של .2s), כך
             * שהפאנל לא נעלם באמצע האנימציה. מה שמונפש בפועל הוא opacity
             * ו-transform בלבד, וזה כל מה שהיה אמור להיות מונפש.
             *
             * inline ולא קלאס של Tailwind: delay-200 היה משהה גם את
             * הדהייה עצמה, והיא זו שאמורה לרוץ.
             */
            transition: open
              ? 'opacity .2s ease, transform .2s ease, visibility 0s'
              : 'opacity .2s ease, transform .2s ease, visibility 0s .2s',
          }}
        >
          {/* הפס העמוק. זה מה שמונע מהפאנל להיקרא כשחור על לבן: כותרת
              על lavender-deep, ולא על עוד שכבת קרם. ground/70 עליו נמדד
              5.87:1 - אותו מספר שמתועד ב-globals.css לפוטר. */}
          <div className="flex flex-none items-center justify-between gap-2.5 rounded-t-arch bg-lavender-deep px-4 py-4">
            <div>
              <p className="font-display text-h3 font-medium text-ground">{d.title}</p>
              <p className="mt-0.5 text-label text-ground/70">{d.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                launcherRef.current?.focus()
              }}
              aria-label={d.closeAria}
              className={`flex h-10 w-10 flex-none items-center justify-center rounded-full border border-ground/40 text-ground transition-colors hover:bg-ground/15 ${FOCUS_DEEP}`}
            >
              <svg
                viewBox="0 0 20 20"
                width="14"
                height="14"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
              >
                <path d="M4 4 L16 16 M16 4 L4 16" />
              </svg>
            </button>
          </div>

          {/*
            אזור הגלילה. הפאנל עצמו הוא flex-col עם overflow-hidden, כך
            שהפס הסגול נשאר קבוע מחוץ לגלילה והתוכן נגלל רק כאן.

            לפני 17/12/2026 כל הפאנל היה ה-scroller והפס היה sticky. שתי
            תוצאות: הגובה היה 78svh כלומר כמעט כל המסך, והתוכן נחתך
            באמצע כפתור בדיוק על גבול הקלף - נראה בצילום מסך.

            overscroll-contain: גלילה שמגיעה לסוף הרשימה לא ממשיכה לדף
            שמאחור. הפאנל צף מעל התוכן, אז שרשור גלילה הזיז את הדף.
          */}
          <div className="flex-1 overflow-y-auto overscroll-contain">
            {/* ── גודל טקסט ── */}
            <section className="px-4 pb-1.5 pt-4">
              <h2 className="mb-2.5 text-label text-ink-soft">{d.textSizeLabel}</h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => bumpStep(-1)}
                  disabled={atMin}
                  aria-label={d.decreaseAria}
                  /* dir='ltr' על שני כפתורי הגודל בלבד. 'A+' הוא אות לטינית
                     וסימן נייטרלי, ולכן ב-RTL ה-bidi מסדר אותו מחדש והוא
                     נצבע על המסך כ-'+A'. נראה בצילום מסך, לא הונח. */
                  dir="ltr"
                  className={`flex-1 rounded-pill bg-ground py-2.5 text-body font-semibold text-ink transition-colors hover:bg-honey/30 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-ground ${CONTROL_EDGE} ${FOCUS}`}
                >
                  A&#8722;
                </button>
                {/* aria-live כדי שהשינוי ייקרא, בלי לנדוד עם הפוקוס. */}
                <div
                  aria-live="polite"
                  className="min-w-[4.625rem] rounded-pill bg-honey/30 py-2.5 text-center text-body font-semibold text-ink"
                >
                  {scalePct}%
                </div>
                <button
                  type="button"
                  onClick={() => bumpStep(1)}
                  disabled={atMax}
                  aria-label={d.increaseAria}
                  dir="ltr"
                  className={`flex-1 rounded-pill bg-ground py-2.5 text-lead font-semibold text-ink transition-colors hover:bg-honey/30 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-ground ${CONTROL_EDGE} ${FOCUS}`}
                >
                  A+
                </button>
              </div>
            </section>

            {/* ── ניגודיות וצבע ──
                ארבעת המצבים עצמם לא עוצבו מחדש: שחור-צהוב, לבן-שחור וגווני
                אפור הם ערכי התקן, כלומר הפונקציה ולא המותג. מה שעוצב מחדש
                הוא הכפתורים שבוחרים אותם. */}
            <section className="px-4 pb-1.5 pt-4">
              <h2 className="mb-2.5 text-label text-ink-soft">{d.contrastLabel}</h2>
              <div className="grid grid-cols-2 gap-2">
                {CONTRAST_KEYS.map((id) => {
                  const sel = prefs.contrast === id
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={sel}
                      onClick={() => setContrast(sel ? 'none' : id)}
                      className={`flex items-center gap-2 rounded-bubble px-3 py-2.5 text-start text-label transition-colors ${FOCUS} ${
                        sel
                          ? 'border border-lavender bg-lavender font-semibold text-ground'
                          : `bg-ground text-ink hover:bg-honey/30 ${CONTROL_EDGE}`
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 flex-none rounded-full border bg-[linear-gradient(90deg,var(--color-ink)_50%,var(--color-ground)_50%)] ${
                          sel ? 'border-ground' : 'border-ink/60'
                        }`}
                      />
                      {d.contrast[id]}
                    </button>
                  )
                })}
              </div>
            </section>

            {/* ── קריאות וניווט ── */}
            <section className="px-4 pb-1.5 pt-4">
              <h2 className="mb-2.5 text-label text-ink-soft">{d.readingLabel}</h2>
              <div className="flex flex-col gap-2">
                {TOGGLE_KEYS.map((key) => {
                  const on = prefs[key]
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={on}
                      onClick={() => flip(key)}
                      className={`flex w-full items-center justify-between gap-3 rounded-bubble px-3 py-2.5 text-start transition-colors ${FOCUS} ${
                        on ? 'border border-lavender bg-honey/30' : `bg-ground hover:bg-honey/15 ${CONTROL_EDGE}`
                      }`}
                    >
                      <span className="flex flex-col gap-0.5">
                        <span className="text-label font-semibold text-ink">
                          {d.toggles[key].label}
                        </span>
                        {/* ink-soft על honey/30 נמדד 4.59:1, ועל הקרם 5.40:1.
                            שניהם עוברים, ולכן הרמז לא מחליף צבע בין המצבים. */}
                        <span className="text-label text-ink-soft">{d.toggles[key].hint}</span>
                      </span>
                      {/*
                        המתג הוא קישוט - המצב האמיתי הוא aria-pressed ורקע
                        השורה. מסגרת = כבוי, מלא = דלוק, וזו הסיבה שהידית
                        מחליפה צבע ולא רק מקום: ידית קרם על מסלול קרם נמדדה
                        1.35:1 ונעלמה.
                      */}
                      <span
                        aria-hidden="true"
                        className={`relative h-6 w-11 flex-none rounded-pill border-2 transition-colors ${
                          on ? 'border-lavender bg-lavender' : 'border-ink/60 bg-ground'
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 h-4 w-4 rounded-full shadow-bubble transition-[inset-inline-start] ${
                            on ? 'bg-ground' : 'bg-ink/60'
                          }`}
                          style={{ insetInlineStart: on ? '1.375rem' : '0.125rem' }}
                        />
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>

            {/* ── איפוס, הצהרה, פנייה ── */}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-ink/15 px-4 pb-4 pt-3.5">
              <button
                type="button"
                onClick={reset}
                className={`rounded-pill border border-lavender bg-transparent py-2.5 text-label font-semibold text-lavender transition-colors hover:bg-lavender hover:text-ground ${FOCUS}`}
              >
                {d.reset}
              </button>
              <Link
                href={statementHref}
                className={`w-fit text-label text-lavender underline underline-offset-4 transition-colors hover:text-lavender-press ${FOCUS}`}
              >
                {d.statement}
              </Link>
              <p className="text-label text-ink-soft">
                {d.contactIntro}{' '}
                <a
                  href={buildWhatsAppUrl(WHATSAPP_PHONE, d.contactMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-lavender underline underline-offset-4 transition-colors hover:text-lavender-press ${FOCUS}`}
                >
                  {d.contactCta}
                </a>
                <br />
                {d.shortcut}
              </p>
            </div>
          </div>
        </div>

        {/*
          הכפתור הצף. אותו עיגול בדיוק כמו WhatsAppFloat.tsx שישב במשבצת
          הזאת: h-14 w-14, bg-lavender, shadow-float, hover:scale-105.
          אותו אובייקט, כדי שהפינה תיראה כחלק מהאתר ולא כתוסף שהודבק.
        */}
        <button
          ref={launcherRef}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={d.launcherAria}
          title={d.launcherTitle}
          className={`pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-lavender text-ground shadow-float transition-transform hover:scale-105 ${FOCUS}`}
        >
          <A11yGlyph />
        </button>
      </div>
    </>
  )
}
