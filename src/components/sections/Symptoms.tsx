'use client'

import { useState } from 'react'
import Image from 'next/image'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { WhatsAppLeadButton } from '@/components/WhatsAppLeadButton'
import type { Dictionary } from '@/dictionaries/types'

/**
 * סקשן 2 - מה מביא נשים לקליניקה.
 *
 * מפת גוף: שש נקודות על צילום בובת העץ. מעבר עכבר / פוקוס / נגיעה
 * מחליפים את הכרטיס הצף. הטקסטים מילה במילה מ־docs/nicole-page-copy-v11.md.
 *
 * דורש: public/images/body-mannequin-848-g.webp
 *
 * ה-CTA כאן הוא לינק בתוך המשפט ולא כפתור - ראה ההערה מעל הפסקה.
 */

type Point = { top: string; left: string }

/* מיקום בועת הפרטים במובייל, כאחוז מגובה המכל ובאיזה צד פיזי היא
   נצמדת. מכוון ביד לכל תסמין בנפרד, בדיוק כמו point עצמה, ולא
   מחושב: הבועה גבוהה 29%–39% מהמכל לפי אורך הטקסט, והכלל הוא
   שהיא לא תשב על הנקודה של עצמה. לנקודות הגבוהות (ראש, צוואר)
   היא יורדת מתחתן, ולנמוכות היא עולה מעליהן.

   הצד הוא הרחוק מהנקודה, כדי שהנקודה תישאר חשופה. נמדד ב-390,
   שם המכל 358x533 והקיפול חותך ב-77.4% - ולכן שום בועה לא יורדת
   מתחת לזה. */
type Bubble = { top: string; side: 'left' | 'right' }

/**
 * הגיאומטריה בלבד. הטקסט של שש הכרטיסיות עבר למילון
 * (src/dictionaries/{he,en}.ts, symptoms.cards) - הוא קופי שמתורגם,
 * ואלה קואורדינטות שלא.
 *
 * ⚠️ הסדר כאן חייב להתאים לסדר של symptoms.cards במילון: האיבר ה-i
 * כאן הוא המיקום של הכרטיסייה ה-i שם. שש בדיוק, בשתי השפות.
 *
 * ⚠️ left/right כאן הם פיזיים בכוונה, ונשארים פיזיים גם באנגלית.
 * הם ממקמים נקודות על בובת העץ שבתצלום, והתצלום לא מתהפך כשהדף
 * עובר ל-LTR. תכונה לוגית (inset-inline-start) הייתה מזיזה את שש
 * הנקודות לצד הלא נכון של הדמות בדף האנגלי.
 */
interface SymptomGeometry {
  point: Point
  bubble: Bubble
}

/* y מתוך BODY_POINTS של הפרויקט; זוגות שנפלו על אותה נקודה הוזזו הצידה
   כדי ששתי הנקודות יישארו לחיצות. */
const GEOMETRY: SymptomGeometry[] = [
  { point: { top: '45.5%', left: '50%' }, bubble: { top: '6%', side: 'right' } }, // 01 פוריות והריון
  { point: { top: '43%', left: '40%' }, bubble: { top: '4%', side: 'right' } }, // 02 וסת ואיזון הורמונלי
  { point: { top: '39.5%', left: '61%' }, bubble: { top: '0%', side: 'left' } }, // 03 כאב שיש מתחתיו עוד משהו
  { point: { top: '37.6%', left: '50%' }, bubble: { top: '1%', side: 'left' } }, // 04 מערכת עיכול
  { point: { top: '22.9%', left: '57%' }, bubble: { top: '30%', side: 'left' } }, // 05 צוואר וכתפיים
  { point: { top: '15%', left: '50%' }, bubble: { top: '23%', side: 'right' } }, // 06 מיגרנות
]

const ARCH = { borderRadius: '200px 200px 40px 40px' } as const

export interface SymptomsProps {
  d: Dictionary['symptoms']
  common: Dictionary['common']
  whatsappMessage: string
}

export default function Symptoms({ d, common, whatsappMessage }: SymptomsProps) {
  const [active, setActive] = useState(0)
  // הטקסט מהמילון, המיקום מ-GEOMETRY, לפי אותו אינדקס.
  const cards = d.cards.map((c, i) => ({ ...c, ...GEOMETRY[i] }))
  const card = cards[active]

  return (
    <section id="symptoms" className="px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-voice">
        <ScrollReveal>
          {/* ── הסדר במובייל (25/11/2026) ──
              עד lg זה טור אחד, והסדר הנכון הוא
              כותרת → ליד → צ'יפים → בובה → "לא מצאת" → כפתור:
              הצ'יפים שולטים בבובה ולכן צמודים אליה, והבקשה סוגרת.
              קודם הכפתור ישב בתוך טור הטקסט, כלומר נחת בין הצ'יפים
              לבובה וחתך את מפת הגוף לשניים.

              הבובה היא אחות של טור הטקסט ולא של ילדיו, ו-order עובד
              רק בין אחים - לכן הטור מקבל `contents`: עד lg הוא
              מתמוסס, ששת האלמנטים הופכים לילדי הרשת ישירות, ו-order
              מסדר את כולם יחד. מ-lg הוא חוזר להיות flex-col אמיתי
              וכל ה-order מבוטלים ב-lg:order-none, כך שהדסקטופ נשאר
              מה שהיה.

              למה לא פיצול לשלושה ילדי רשת, שהוא הפתרון המתבקש:
              הבובה 700px והטקסט ~548, ו-152px העודף היו מתחלקים בין
              שני בלוקי הטקסט במקום לשבת מחוץ לטור - הרווח בין
              הצ'יפים לפסקה היה קופץ מ-24 ל-100.

              display:contents על div חסר סמנטיקה בטוח נגישותית. הבאג
              הידוע נוגע ל-ul, table וכפתורים, לא לעטיפה ריקה. */}
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_470px] lg:gap-14">
            {/* טקסט */}
            <div className="contents lg:flex lg:flex-col lg:gap-6">
              <h2 className="order-1 font-display text-h2 font-medium text-ink lg:order-none">
                {d.h2}
              </h2>
              <p className="order-2 max-w-measure text-ink-soft lg:order-none">{d.lead}</p>

              <div className="order-3 flex flex-wrap gap-2.5 lg:order-none">
                {cards.map((c, i) => (
                  <button
                    key={c.title}
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={i === active}
                    className={
                      'rounded-pill border px-5 py-2.5 text-start transition-colors ' +
                      // bg-primary/8 ו-hover:bg-primary/15 היו כאן ולא ייצרו CSS
                      // כלל - הטוקן primary נמחק, וסיומת השקיפות הסתירה אותם
                      // מההמרה. התוצאה: הצ'יפים הלא-פעילים היו טקסט מרחף בלי
                      // גלולה, ולכן שורות הצ'יפים נקראו מפוזרות ושבורות.
                      // דיו ולא לבנדר: לבנדר שמור לכפתורים ולמצב פעיל אחד,
                      // וצ'יפ במנוחה הוא לא מצב פעיל.
                      (i === active
                        ? 'border-transparent bg-ink font-semibold text-ground'
                        : 'border-transparent bg-ink/8 text-ink hover:bg-ink/15')
                    }
                  >
                    {c.title}
                  </button>
                ))}
              </div>

              {/* "כתבי לי בכל זאת" היה טקסט מת - הקופי הזמין לפעולה ולא
                  היה לאן ללחוץ. ניסיתי לינק בתוך המשפט והוא נפסל: הסקיל
                  אוסר ghost buttons בנימוק ש"אנשים לא רואים אותם ולא
                  לוחצים עליהם", ולינק טקסט חלש מ-ghost button, כלומר
                  אותו נימוק פוסל אותו. והוא גם פוגע בהיררכיה - רמת
                  הדגשה שלישית שאינה כותרת ואינה כפתור, רעש בלי משקל.

                  הכפתור זהה לזה שבהירו, במלוא עוצמתו. "עד שלוש הופעות"
                  ירד מהבריף: כלל הדילול הוא על אלמנטים שמתחרים באותו
                  מסך, לא על חזרות לאורך גלילה. */}
              <p className="order-5 max-w-measure text-ink-soft lg:order-none">{d.closing}</p>

              {/* המרכוז יושב על ההורה ולא על הקומפוננטה: העטיפה שלה היא
                  inline-flex עם items-start, ו-className חיצוני היה מתנגש
                  בה בסגירות שווה - ה-JSDoc שלה מזהיר על זה. הורה עם
                  justify-center ממרכז את כל הבלוק בלי להילחם בפנים.

                  lg ולא md: הסקשן מתפצל לשני טורים ב-lg, אז בין 768
                  ל-1023 היה כאן כפתור צמוד לימין בתוך טור יחיד.

                  mt-2 במובייל מול mt-8 בדסקטופ: עם מרווח הרשת זה 32
                  מול 56. הדסקטופ נשאר 56 כמו שהיה. */}
              <div className="order-6 mt-2 flex justify-center lg:order-none lg:mt-8 lg:justify-start">
                <WhatsAppLeadButton
                  align="start"
                  funnel="symptoms"
                  showSubtext={false}
                  copy={common}
                  message={whatsappMessage}
                  buttonClassName="text-lead px-10 py-4"
                />
              </div>
            </div>

            {/* מפת הגוף. order-4 שם אותה בין הצ'יפים לפסקה במובייל;
                my-4 נותן לה 40 מהצ'יפים ומהפסקה במקום 24, כי קשת
                בגובה מסך צמודה לשורת צ'יפים נקראת כאילו היא חלק מהן.

                mb-16 ו-lg:mb-10 ירדו שניהם: הם פינו מקום לכרטיס
                שתלה 72px מתחת למכל, והכרטיס הזה כבר לא קיים בשום
                רוחב - הוא הפך לבועה בתוך המכל. */}
            <div
              className="relative order-4 mx-auto my-4 w-full max-w-[470px] lg:order-none lg:my-0"
              style={{ aspectRatio: '470 / 700' }}
            >
              <div className="absolute inset-0 overflow-hidden shadow-arch" style={ARCH}>
                <Image
                  src="/images/body-mannequin-848-g.webp"
                  alt={d.mannequinAlt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 470px"
                  className="object-cover"
                  priority={false}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(198,150,90,.12) 0%, rgba(245,238,228,.10) 45%, rgba(42,38,51,.18) 100%)',
                  }}
                />
              </div>

              {cards.map((c, i) => {
                const on = i === active
                return (
                  <button
                    key={c.title}
                    type="button"
                    aria-label={c.title}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={
                      'absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center ' +
                      // הפעילה מעל בועת המובייל, הרדומות מתחתיה. הן
                      // עדיין לחיצות כי הבועה היא pointer-events-none.
                      (on ? 'z-20' : 'z-0')
                    }
                    style={{ top: c.point.top, left: c.point.left }}
                  >
                    {on && (
                      <span className="absolute h-[30px] w-[30px] animate-ping rounded-pill border border-lavender" />
                    )}
                    <span
                      className={
                        'block rounded-pill transition-all duration-300 ' +
                        // bg-primary/60 היה כאן ולא ייצר CSS - חמש מתוך שש
                        // הנקודות היו בלתי נראות לגמרי, ורק הפעילה נראתה.
                        // shadow-sm מת גם הוא: המערכת מגדירה arch ו-float בלבד.
                        // ההילה עברה מ-rgba(251,247,241) לטוקן הקרקע; הראשון
                        // היה #FBF7F1, צבע שביעי שלא קיים בפלטה.
                        (on
                          ? 'h-5 w-5 bg-lavender shadow-[0_0_0_7px_rgb(245_239_228_/_0.55)]'
                          : 'h-3 w-3 bg-ground ring-1 ring-ink/25')
                      }
                    />
                  </button>
                )
              })}

              {/* ── מובייל · בועה בתוך הפריים (26/11/2026) ──
                  הכרטיס התחתון נפל מתחת לקיפול: ב-390 המכל הוא
                  358x533 והקיפול חותך ב-77.4% ממנו, כך שכדי לקרוא
                  מה נבחר היה צריך לגלול למטה - ואז לחזור למעלה
                  ללחוץ על הצ'יפ הבא.

                  הבועה יושבת בין 0% ל-30% מראש המכל לפי התסמין
                  (ראה Bubble למעלה), כלומר עמוק בתוך הפריים,
                  ומתחלפת בצד. key={active}
                  מרנדר אותה מחדש בכל בחירה וזה מה שמריץ שוב את
                  animate-bubble-in; --bubble-from קובע מאיזה צד
                  היא נכנסת.

                  pointer-events-none: הבועה שוכבת מעל חלק מהבובה,
                  וקליקים חייבים לעבור דרכה אל הנקודות שמתחתיה. רק
                  הנקודה הפעילה מצוירת מעליה (z-20), והשאר נשארות
                  מתחת - אחרת שישה עיגולים מרחפים על הקלף ונראים
                  כמו תקלה.

                  ── דסקטופ (26/11/2026) ──
                  אותה בועה, והכרטיס התחתון ירד. ההבדל הוא שני
                  משתנים, כי style אינו רספונסיבי:

                  רוחב - 66% במובייל מול 44% בדסקטופ. ב-390 המכל
                  358px ובועה צרה רק מתארכת ומכסה יותר; ב-470 בועה
                  של 207px נכנסת בשוליים האפורים לצד הדמות, ולכן
                  שם היא באמת יושבת *ליד* הנקודה ולא עליה.

                  גובה - במובייל זה bubble.top המכוון ביד, ובדסקטופ
                  זה נגזר מהנקודה עצמה: max(2%, point - 18%). בלי
                  קיפול שחותך אפשר פשוט לתלות את הבועה על הנקודה,
                  וה-max מונע ממנה לצאת מעל המכל כשהנקודה גבוהה
                  (מיגרנות ב-15% מחזירה calc שלילי). */}
              <div
                key={active}
                aria-live="polite"
                className="pointer-events-none absolute top-[var(--b-top)] z-10 w-[66%] animate-bubble-in rounded-arch bg-ground p-4 shadow-arch lg:top-[var(--b-top-lg)] lg:w-[44%] lg:p-6"
                style={{
                  ['--b-top' as string]: card.bubble.top,
                  ['--b-top-lg' as string]: `max(2%, calc(${card.point.top} - 18%))`,
                  [card.bubble.side]: '2%',
                  ['--bubble-from' as string]:
                    card.bubble.side === 'right' ? '16px' : '-16px',
                }}
              >
                <span className="text-label font-semibold text-lavender">{card.n}</span>
                <h3 className="mt-1 font-display text-h3 font-medium text-ink lg:mt-2">
                  {card.title}
                </h3>
                <p className="mt-1 text-ink-soft lg:mt-2">{card.body}</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
