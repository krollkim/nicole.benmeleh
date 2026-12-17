import Link from 'next/link'

import Footer from '@/components/Footer'
import WaveMark from '@/components/ui/WaveMark'
import brand from '../../../../brand.json'
import { getDictionary } from '@/dictionaries'

/**
 * המעטפת של ארבעת הדפים המשפטיים. נוצר 17/12/2026.
 *
 * ⚠️ אני לא עורך דין, וגם קים לא. ארבעת הדפים האלה הם גילוי נאות -
 * תיאור כן של מה שבאמת קורה באתר ובקליניקה - ולא חוות דעת משפטית.
 * תקנות שוויון זכויות לאנשים עם מוגבלות (ת"י 5568) חלות על עסקים
 * שנותנים שירות לציבור, עם ספי פטור לפי גודל ומחזור, וייתכן בהחלט
 * שמטפלת עצמאית פטורה. לא נכתב כאן שיש פטור ולא שיש עמידה מלאה -
 * נכתבות עובדות בלבד. כל טענה מעבר לכך היא שאלה לעורך/ת דין, לפני
 * שמוסיפים אותה.
 *
 * ── למה התיקייה יושבת בתוך (he) ──
 * ב-17/12/2026 עבר ה-root layout מ-src/app/layout.tsx לקבוצות הניתוב
 * (he) ו-(en), כחלק מהמעבר לאתר דו-לשוני. משמעות הדבר שאין יותר layout
 * שורשי מעל src/app/, וכל נתיב שיושב שם נשאר בלי `<html>` ובלי `<body>`.
 * הדפים האלה אכן נשברו כך למשך כמה דקות - Next החזיר NEXT_MISSING_ROOT_TAGS
 * והגיש דף שגיאה בארבע הכתובות. ההעברה ל-(he)/legal פתרה את זה, והיא
 * גם הנכונה: הדפים יורשים את הפונטים, את globals.css, את קישור הדילוג
 * ואת `<html lang="he" dir="rtl">` במקום לשכפל אותם.
 * סוגריים בשם תיקייה הן קבוצת ניתוב ולא מקטע URL - /legal נשאר /legal.
 *
 * ── למה יש כאן main#main ולא רק בדף הבית ──
 * קישור הדילוג ב-src/app/(he)/layout.tsx מצביע על `#main`, והוא הדבר
 * הראשון שמקבל פוקוס בכל דף באתר. בלי main#main כאן הוא היה מופיע גם
 * בדפים האלה ולא מוביל לשום מקום - כלומר כלי הנגישות היחיד בדף היה
 * שבור דווקא בדף הנגישות. tabIndex={-1} מאותה סיבה שהוא קיים ב-
 * src/app/(he)/page.tsx: בלעדיו הדפדפן גולל לעוגן והפוקוס נשאר בקישור.
 *
 * ── למה אין כאן את ה-Navbar ──
 * שבעת הקישורים ב-Navbar הם עוגנים בתוך דף הבית (#hero, #faq וכו'),
 * וב-/legal הם מצביעים על אלמנטים שלא קיימים - סרגל ניווט שבו כל
 * פריט לא עושה כלום. במקומו כותרת צרה שבה שם המותג מוביל לדף הבית,
 * וזה גם הדרך חזרה.
 *
 * הפוטר כן נשאר, ובמלואו: הוא מחזיק את הכתובת, את הדיסקליימר הרפואי
 * ואת כפתור הוואטסאפ. דף משפטי בלי שום דרך לחזור לשיחה הוא מבוי סתום,
 * ומי שהגיעה לכאן בדרך כלל בדקה משהו ספציפי לפני שהיא כותבת.
 */
export default function LegalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <header className="w-full bg-ground">
        <div className="mx-auto flex w-full max-w-voice items-center px-shell py-6">
          {/* Link ולא <a>: אלה ניווטים פנימיים אמיתיים, ולא עוגנים
              בתוך אותו דף כמו בנאבבר. הגל לפני השם, כלומר מימינו,
              בדיוק כמו בנאבבר ובפוטר. */}
          <Link
            href="/"
            className="flex select-none items-center gap-3 rounded-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2"
          >
            <WaveMark className="h-5 w-7 flex-none" />
            <span className="font-display font-semibold text-ink">
              {brand.brand.name}
            </span>
            <span className="sr-only">- חזרה לדף הבית</span>
          </Link>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        {children}
      </main>

      {/* הדפים המשפטיים יושבים בתוך (he), ולכן הפוטר שלהם עברי.
          מאז 17/12/2026 הפוטר דורש את copy ואת legal, אחרת שש
          מחרוזות בתוכו חוזרות להיות קשיחות. ראה docs/i18n-followups.md §1. */}
      <Footer
        brand={brand.brand.name}
        tagline={brand.footer.tagline}
        disclaimer={brand.footer.disclaimer}
        copy={getDictionary('he').footer}
        legal={{ href: '/legal', label: getDictionary('he').footer.legalLinkLabel }}
      />
    </>
  )
}
