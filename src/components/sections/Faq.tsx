'use client'

import ScrollReveal from '@/components/ui/ScrollReveal'
import StaggerReveal from '@/components/ui/StaggerReveal'

/**
 * Section 8 - "שאלות שחוזרות" (docs/nicole-page-copy-v11.md).
 *
 * All seven Q&As, verbatim, in doc order. Built as a native <details>/
 * <summary> accordion - no JS needed, keyboard-operable and correctly
 * exposed to assistive tech out of the box.
 *
 * "את מטפלת רק בנשים?" - corrected from "אתה" in copy doc v1.3 (the source had
 * a typo; the visitor asks in her own voice, so the address is female like the
 * rest of the page). The same string is mirrored in src/lib/schema.ts
 * (faqPageJsonLd) - if it ever changes again, change BOTH or the page and its
 * structured data desync.
 *
 * "כמה זה עולה?" deliberately answers with no price. DECIDED 01/12/2026
 * by Kim after a research round. Do not add one without reading this.
 *
 * It is NOT "transparency hurts conversion". Both sides are empirically thin:
 *
 *   The one experiment close to the question (vacation packages, PMC9822728)
 *   found transparency lowered purchase intent, but with NO significant
 *   difference at high consumer involvement. A woman in pain choosing a
 *   practitioner is high involvement, so for this audience the effect is
 *   roughly neutral either way. The healthcare price-transparency literature
 *   also finds patients barely price-shop (scoping review: weak effect, low
 *   uptake; New Hampshire: no switching to cheaper providers), which weakens
 *   the opposite argument that a number commoditises you. No study exists of
 *   a self-pay solo practitioner.
 *
 * The decision first rested on ANCHORING - she charged 250 and wanted to
 * raise it, so publishing 250 would have fixed a public reference point on
 * the number she was leaving. THAT ARGUMENT IS GONE: on the evening of
 * 01/12/2026 she set her new price at 300. Recorded here so nobody later
 * reads a "revisit when she sets her price" note, finds that she did, and
 * cannot tell whether the silence was a decision or an oversight.
 *
 * It was a decision. What holds it up now:
 *   - the evidence above, which is neutral for this audience;
 *   - Kim: whoever walks the whole flow and reaches WhatsApp gets every
 *     detail from ניקול directly, so the page costs them nothing;
 *   - ניקול's own market read: "אם אני מסתכלת על אתרים של מטפלים אני לא
 *     רואה מחירים ברובם".
 *
 * REVISIT only on evidence, not on opinion: once the site has a domain and
 * analytics, a month with and a month without, counting WhatsApp enquiries.
 * If it is ever published, publish 300 as a floor ("מפגש בודד מ-300 ₪"),
 * never as a price list - the series is built after the diagnosis and
 * genuinely varies.
 *
 * The answer text is mirrored in src/lib/schema.ts faqPageJsonLd - if it
 * ever changes, change BOTH.
 */

interface QA {
  q: string
  a: string
}

const faqs: QA[] = [
  {
    q: 'זה כואב?',
    a: 'שיאצו לא כואב, הוא נעים ומרפה. בדיקור מרגישים דקירה קלה ברגע ההחדרה, וכשהמחטים בפנים זה לא כואב. רוב הנשים נרגעות ונרדמות.',
  },
  {
    q: 'צריך להתפשט?',
    a: 'לא. הטיפול נעשה עם בגדים.',
  },
  {
    q: 'כמה זמן זה לוקח?',
    a: 'המפגש הוא בערך 45 דקות. המפגש הראשון קצת ארוך יותר כי הוא כולל אבחון ושיחה.',
  },
  {
    q: 'כמה טיפולים אני צריכה?',
    a: 'תלוי בך ובמה שהגוף מראה באבחון. אני לא נוקבת במספר לפני שראיתי אותך. בדרך כלל עובדות בסדרה, בערך פעם בשבוע, ומתאימות את הקצב לתגובה.',
  },
  {
    q: 'כמה זה עולה?',
    a: 'זה תלוי בסוג הטיפול ובסדרה שנבנה יחד. כתבי לי ונדבר על זה בפתיחות.',
  },
  {
    // Known copy issue, intentionally preserved - see file header comment.
    q: 'את מטפלת רק בנשים?',
    a: 'רוב מי שמגיע אליי הן נשים, ובעיקר בנושאים של פוריות, הריון ואיזון הורמונלי. אני מטפלת גם בגברים.',
  },
  {
    q: 'זה במקום רופא?',
    a: 'לא. רפואה סינית היא טיפול משלים. היא לא מחליפה בדיקות, אבחנות או טיפול רפואי, ואני תמיד אשמח שנעבוד לצד הגורמים המטפלים שלך.',
  },
  {
    // נוסף 16/12/2026. המקור הוא שיחת וואטסאפ של קים עם ניקול:
    // "המענה שלה זה בין שעה לשלוש". זה כל מה שהיא אמרה.
    //
    // התוספת "אם כתבת בשעה שאני בטיפול" ו"אני חוזרת לכל פנייה" הן
    // ניסוח שלנו, לא ציטוט - שווה שניקול תאשר אותן במפורש.
    //
    // כאן ולא מתחת לכפתור בסקשן 8: קים ביקש שזה ייכנס כשאלה.
    // התפקיד זהה - אישה שכותבת בלילה ולא מקבלת תשובה מתחילה לנחש,
    // וחצי שעה של שקט נקראת כ"היא לא עונה". משפט אחד מנטרל את זה.
    q: 'כמה זמן לוקח לך לחזור אליי?',
    a: 'בדרך כלל בין שעה לשלוש. אם כתבת בשעה שאני בטיפול, זה ייקח קצת יותר - אבל אני חוזרת לכל פנייה.',
  },
  {
    // נוסף 01/12/2026. המקור אינו docs/nicole-page-copy-v11.md כמו שאר
    // השאלות, אלא שיחת וואטסאפ של קים עם ניקול באותו ערב שבה היא
    // אישרה את הניסוח ("שנכון").
    //
    // אחרון בכוונה: ה-FAQ נגמר בכך שהיא מוכנה להגיד "לא אני", ומיד
    // אחריו בא סקשן 8 שהוא הבקשה. מי שקוראת את זה פוגשת מטפלת שלא
    // מנסה למכור לה, ואז מתבקשת לכתוב.
    //
    // ניקול חששה שזה יותר מדי מידע ושזה נדיר. שתי ההסתייגויות שלה
    // נמצאות בתשובה עצמה - "נדיר" ו"רק מתוך השיחה והאבחון" - כדי
    // שהיא לא תתחייב ליותר ממה שהיא יכולה לעמוד בו.
    q: 'יש מצבים שאת לא האדם הנכון?',
    a: 'יש. זה תלוי במה שעולה באבחון - אם מה שאת צריכה דורש מומחיות אחרת, או טיפול שאני לא נותנת, אני אומרת את זה ומפנה אותך הלאה. זה נדיר, ואני יודעת את זה רק מתוך השיחה והאבחון. אבל אם זה המצב, תשמעי את זה ממני.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto w-full max-w-measure-wide">
        <ScrollReveal>
          <h2 className="text-start font-display text-h2 font-medium text-ink">
            שאלות שחוזרות
          </h2>
        </ScrollReveal>

        <StaggerReveal stagger={0.1} columns={1} className="mt-12 flex flex-col border-t border-ink/15">
          {faqs.map((item) => {
            const isPainQuestion = item.q === 'זה כואב?'
            return (
              <div key={item.q}>
                <details className="group border-b border-ink/15 py-5">
                  <summary
                    className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-display text-h3 font-medium text-ink [&::-webkit-details-marker]:hidden [&::marker]:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2"
                  >
                    <span>{item.q}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-5 w-5 flex-shrink-0 text-lavender transition-transform duration-200 group-open:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>

                  <p className="mt-3 max-w-measure text-body text-ink-soft">{item.a}</p>

                  {isPainQuestion && (
                    <>
                      {/* PLACEHOLDER - no acupuncture/needle photo exists yet (assets map §"מה חסר", item 1).
                          Do NOT substitute another image. Remove this block when the real photo arrives. */}
                      <div
                        role="note"
                        className="mt-5 flex min-h-[200px] items-center justify-center border-2 border-dashed border-ink/20 p-6 text-center"
                      >
                        <span className="text-label text-ink-soft">
                          מקום שמור לתמונת דיקור
                          <br />
                          טרם צולמה
                        </span>
                      </div>
                    </>
                  )}
                </details>
              </div>
            )
          })}
        </StaggerReveal>

        {/* הסקשן היחיד בלי CTA, וזו החלטה (13/10/2026). שלוש סיבות:
            הכפתור היה יושב אחרי אקורדיון, כלומר במיקום שמשתנה לפי כמה
            שאלות נפתחו · ה-FAQ הוא סקשן עיון ולא שכנוע, היא הגיעה
            אליו לחפש תשובה אחת · והוא יושב מיד לפני סקשן 8, שהוא
            הבקשה - שתי בקשות במרחק מסך זו מזו. */}
      </div>
    </section>
  )
}
