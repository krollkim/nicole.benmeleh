import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import JsonLd from '@/components/seo/JsonLd'
import { faqPageJsonLd } from '@/lib/schema'
import { type Locale, localePath } from '@/lib/i18n/config'
import type { Dictionary } from '@/dictionaries/types'

import Hero from '@/components/sections/Hero'
import Symptoms from '@/components/sections/Symptoms'
import Approach from '@/components/sections/Approach'
import Session from '@/components/sections/Session'
import About from '@/components/sections/About'
import Reviews from '@/components/sections/Reviews'
import HowItWorks from '@/components/sections/HowItWorks'
import Faq from '@/components/sections/Faq'

/**
 * דף הבית, בשפה אחת. src/app/(he)/page.tsx ו-src/app/(en)/en/page.tsx
 * שניהם מרנדרים את זה, ונבדלים בשני ארגומנטים בלבד.
 *
 * הרכב אחד ולא שניים, בכוונה: תשעת הסקשנים והסדר שלהם הם החלטת מוצר,
 * לא החלטת שפה. שני קבצים היו נפרדים זה מזה בשקט ברגע שמישהו מוסיף
 * סקשן לדף אחד.
 *
 * התשעה עוקבים אחרי docs/nicole-page-copy-v11.md בסדר שלו. המספור
 * בהערות הוא המספור של מסמך הקופי - לשמור אותם מסונכרנים.
 *
 * <Reviews /> מרנדר את ארבע ההמלצות האמיתיות מהמילון.
 */
export interface HomePageProps {
  locale: Locale
  dict: Dictionary
}

export default function HomePage({ locale, dict }: HomePageProps) {
  // '#hero' בעברית (עוגן באותו דף), '/en#hero' באנגלית.
  const homeHref = `${localePath(locale, '/') === '/' ? '' : localePath(locale, '/')}#hero`

  return (
    <>
      {/* FAQPage יושב כאן ולא ב-RootShell, כי רק שני דפי הבית מרנדרים
          את <Faq />. ב-RootShell הוא היה נפלט גם בארבעת הדפים
          המשפטיים, כלומר מצהיר שגם /legal/privacy מחזיק תשע שאלות
          נפוצות - נתונים מובנים שלא תואמים את תוכן הדף.

          הוא נשאר נכס SEO שאין לו תחליף, וזה למה הוא קיים בכלל. */}
      <JsonLd data={faqPageJsonLd(locale, dict)} />

      {/* No ctaLabel: the navbar renders the real <WhatsAppLeadButton />,
          whose wording comes from dict.common so the CTA copy can't drift. */}
      <Navbar
        brand={dict.meta.siteName}
        links={dict.nav.links}
        locale={locale}
        common={dict.common}
        whatsappMessage={dict.whatsapp.message}
        homeHref={homeHref}
      />

      {/* id ו-tabIndex הם היעד של קישור הדילוג ב-RootShell. בלי
          tabIndex={-1} הדפדפן רק גולל לעוגן והפוקוס נשאר בקישור,
          כלומר ה-Tab הבא מחזיר לנאבבר - בדיוק מה שהדילוג בא למנוע. */}
      <main id="main" tabIndex={-1}>
        {/* 1 - Hero, the page's only <h1> */}
        <Hero d={dict.hero} common={dict.common} whatsappMessage={dict.whatsapp.message} />
        {/* 2 - מה מביא נשים לקליניקה */}
        <Symptoms d={dict.symptoms} common={dict.common} whatsappMessage={dict.whatsapp.message} />
        {/* 3 - לא כל אחת מקבלת את אותו טיפול */}
        <Approach d={dict.approach} common={dict.common} whatsappMessage={dict.whatsapp.message} />
        {/* 4 - בלי הפתעות: ככה נראית שעה אצלי */}
        <Session d={dict.session} common={dict.common} whatsappMessage={dict.whatsapp.message} />
        {/* 5 - נעים להכיר, אני ניקול בן מלך */}
        <About d={dict.about} common={dict.common} whatsappMessage={dict.whatsapp.message} />
        {/* 6 - מה מספרות המטופלות */}
        <Reviews d={dict.reviews} whatsappMessage={dict.whatsapp.reviewsMessage} />
        {/* ה-FAQ עלה לפני הבקשה (09/10/2026). קודם הוא ישב אחריה, כלומר
            אחרי שהיא כבר החליטה הוגשו לה תשע שאלות כולל "כמה זה עולה?".
            מסירים ספק לפני שמבקשים, לא אחרי. */}
        {/* 7 - שאלות שחוזרות */}
        <Faq d={dict.faq} />
        {/* 8 - אין פה כפתור "קבעי תור". הדף נגמר בבקשה */}
        <HowItWorks
          d={dict.howItWorks}
          common={dict.common}
          whatsappMessage={dict.whatsapp.message}
        />
      </main>

      {/* ⚠️ Footer.tsx שייך לסוכן המשפטי, ומקבל שלוש מחרוזות בלבד.
          השאר (שם הקליניקה, הכתובת, הערת הנגישות, "וואטסאפ", הקישור
          המשפטי ו"כל הזכויות שמורות") קשיח שם בעברית, ולכן הוא נשאר
          עברי גם ב-/en. המחרוזות האנגליות כבר מוכנות במילון תחת
          `footer`, והשינוי הנדרש כתוב ב-docs/i18n-followups.md. */}
      {/* ארבעת הדפים המשפטיים קיימים בעברית בלבד (ראה
          docs/i18n-followups.md §4), ולכן גם הדף האנגלי מקשר
          ל-/legal העברי. הכיתוב מתורגם, היעד לא - עדיף קישור
          לתוכן בשפה אחרת מאשר אין קישור בכלל. */}
      <Footer
        brand={dict.meta.siteName}
        tagline={dict.footer.tagline}
        disclaimer={dict.footer.disclaimer}
        copy={dict.footer}
        legal={{ href: '/legal', label: dict.footer.legalLinkLabel }}
      />
    </>
  )
}
