/**
 * JSON-LD structured-data builders (schema.org) for the ניקול בן מלך site.
 *
 * One graph, cross-linked by `@id` (pattern from the seo-geo-audit skill):
 * ProfessionalService (the clinic) ↔ Person (ניקול) ↔ WebSite. Render
 * `siteGraph(...)` once (root layout); render `faqPageJsonLd(...)` on the
 * page that has the FAQ section.
 *
 * HARD RULES for this project (see docs/nicole-page-copy-v11.md legal note):
 *  - No price anywhere: no `offers`, no `priceRange`, no price field of any
 *    kind, on any node.
 *  - No healing claims / outcome promises: no `MedicalCondition`,
 *    `MedicalTherapy` efficacy fields, `healthCondition`. The page talks
 *    about symptoms that changed and about process - schema must not assert
 *    more than that.
 *  - No `AggregateRating` / `Review`: the testimonials are unapproved for
 *    publication (docs/nicole-page-copy-v11.md §6) - emitting review markup
 *    would fabricate it.
 *  - Every Hebrew string here is lifted verbatim from
 *    docs/nicole-page-copy-v11.md (v1.2) / design/out/brand.json. Do not
 *    paraphrase, shorten, or "helpfully" complete a sentence (see the FAQ
 *    "כמה זה עולה?" entry, which deliberately gives no number).
 *  - Only describe what is actually on the page.
 *
 * ── דו-לשוניות (17/12/2026) ──
 *
 * הבונים מקבלים שפה ומילון ומחזירים גרף לאותה שפה. שלושה כללים:
 *
 *  1. הקליניקה וניקול הן אותן ישויות אמיתיות בשתי השפות, ולכן ה-@id
 *     שלהן זהה - CLINIC_ID ו-PERSON_ID נגזרים מ-SITE_URL בלי תחילית
 *     שפה. גרף שמייצר clinic-he ו-clinic-en מספר למנועים שיש שתי
 *     קליניקות באחד העם 89, וזה בדיוק מה שאסור. ה-name וה-description
 *     כן מתורגמים - זה הנוהג לדפים מתורגמים, ומנוע קורא אותם בהקשר
 *     של <html lang> של הדף שבו הם יושבים.
 *
 *  2. FAQPage כן מקבל @id לכל שפה. בניגוד לקליניקה זו ישות של *דף*
 *     ולא של העולם: / ו-/en הם שני דפים עם תשע שאלות שונות בכל אחד,
 *     ו-@id משותף היה מצהיר ששני טקסטים שונים הם אותו דבר.
 *
 *  3. inLanguage של WebSite הוא שתי השפות, כי זו ישות אחת והאתר באמת
 *     דו-לשוני. של ProfessionalService ושל FAQPage הוא השפה של הדף,
 *     כי הוא מתאר את הטקסט שבצומת עצמו.
 *
 * ⚠️ מה שלא נוסף: availableLanguage על הקליניקה. השדה הזה אומר שהשירות
 * *ניתן* באנגלית, ואף אחד לא שאל את ניקול אם היא מטפלת באנגלית.
 * inLanguage מתאר את שפת הרשומה; availableLanguage מתאר את שפת הטיפול,
 * והשני הוא טענה על עסק אמיתי. ראה docs/i18n-followups.md.
 */
import type { Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/dictionaries/types'
import {
  SITE_URL,
  PERSON_NAME,
  CLINIC_COUNTRY,
  CLINIC_PHONE,
  CLINIC_LAT,
  CLINIC_LNG,
  INSTAGRAM_URL,
  absoluteUrl,
} from '@/lib/site'
import { localePath } from '@/lib/i18n/config'

const CLINIC_ID = `${SITE_URL}/#clinic`
const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`

/**
 * מחרוזות שקיימות רק בנתונים המובנים ולא על המסך, ולכן אינן במילון.
 *
 * העברית כאן זהה מילה במילה למה שישב בקובץ לפני פיצול השפות, והיא
 * verbatim מ-docs/nicole-page-copy-v11.md §5 / §9 כמו קודם.
 *
 * ⚠️ האנגלית היא טיוטת תעתיק שממתינה לאישור של ניקול, בדיוק כמו
 * src/dictionaries/en.ts. במיוחד: שם המכללה ושם האיגוד המסמיך הם
 * תעתיקים שלי ולא שמות רשמיים מאומתים.
 */
const SCHEMA_TEXT: Record<
  Locale,
  {
    personName: string
    jobTitle: string
    streetAddress: string
    city: string
    services: string[]
    knowsAbout: string[]
    collegeName: string
    credentialName: string
  }
> = {
  he: {
    personName: PERSON_NAME,
    jobTitle: 'מטפלת ברפואה סינית',
    // נקי, בלי הערת הכוונה שבפוטר: גוגל מצליב NAP מול ציטוטים אחרים,
    // והערה בתוך שדה כתובת שוברת את ההצלבה.
    streetAddress: 'אחד העם 89',
    city: 'תל אביב',
    // verbatim: "דיקור, שיאצו, טווינה, כוסות רוח ופורמולות צמחים".
    // טווינה נוסף 16/12/2026 - הוא היה חסר מכל רשימה באתר.
    services: ['דיקור', 'שיאצו', 'טווינה', 'כוסות רוח', 'פורמולות צמחים'],
    knowsAbout: [
      'דיקור',
      'שיאצו',
      'טווינה',
      'כוסות רוח',
      'פורמולות צמחים',
      'אבחנות בטן',
      'דיקור קרקפת בשיטת YNSA',
    ],
    // verbatim, §5: "למדתי ארבע שנים במכללת תמורות".
    collegeName: 'מכללת תמורות',
    // verbatim, §5: "אני מוסמכת מטעם האיגוד העולמי של רפואה סינית".
    credentialName: 'מוסמכת מטעם האיגוד העולמי של רפואה סינית',
  },
  en: {
    personName: 'Nicole Ben Melech',
    // "practitioner", לא "licensed practitioner" ולא "doctor": רפואה
    // סינית אינה מקצוע מוסדר בישראל.
    jobTitle: 'Chinese medicine practitioner',
    streetAddress: "Ahad Ha'am 89",
    city: 'Tel Aviv',
    services: ['Acupuncture', 'Shiatsu', 'Tuina', 'Cupping', 'Herbal formulas'],
    knowsAbout: [
      'Acupuncture',
      'Shiatsu',
      'Tuina',
      'Cupping',
      'Herbal formulas',
      'Abdominal diagnosis',
      'YNSA scalp acupuncture',
    ],
    collegeName: 'Temurot College',
    credentialName: 'Certified by the World Federation of Chinese Medicine Societies',
  },
}

// ── The clinic ───────────────────────────────────────────────────────────
//
// Type choice: `ProfessionalService`, not `Organization` and not
// `MedicalClinic` / `Hospital` / `Physician`. Those last three sit under
// schema.org's `MedicalOrganization` branch, which search/AI engines read as
// a claim of licensed, regulated clinical care - exactly what the page's own
// legal note (docs/nicole-page-copy-v11.md, "הערה משפטית") and the footer
// disclaimer ("טיפולים משלימים ואינם מהווים תחליף לייעוץ, אבחון או טיפול
// רפואי") explicitly disclaim. `ProfessionalService` is schema.org's neutral
// type for a service business with a physical address (supports
// `address`/`areaServed`/`sameAs`/`founder` etc.) without importing any
// regulated-provider semantics, and it's the type the seo-geo-audit skill
// recommends over plain `Organization` for a clinic/studio/agency.
// `telephone` is ניקול's number (site.ts `CLINIC_PHONE`) - structured data
// only; the page itself shows no phone and has no `tel:` link, because the
// funnel is WhatsApp-first.
//
// ── `openingHoursSpecification` is in, Friday is still out (16/12/2026) ──
//
// What ניקול actually said, across two messages:
//   01/12  "אמצע שבוע עד השעה 20"  ·  "שבת לא זמינה"
//   16/12  "בימים שהיא עובדת מהבוקר זה מ-8 בבוקר"
//
// FRIDAY IS STILL UNANSWERED and is therefore ABSENT below, not marked
// closed. "אמצע שבוע" does not say what happens on Friday, and an omitted
// day makes no claim while a wrong one sends someone to a closed door.
// Saturday is absent for the opposite reason: she said it is closed, and
// omission is how schema.org states that.
//
// `priceRange`: deliberately absent, and note it is NOT the same as putting
//   a price on the page - it is a symbolic band ("₪₪") visible only to
//   engines. Kim's call, not taken yet. The no-price decision itself is
//   documented at the top of src/components/sections/Faq.tsx.
//
// `aggregateRating`/`review`: deliberately absent. Google dropped support for
//   self-serving review markup about your own business, so the four real
//   testimonials stay page content only.
export function professionalServiceJsonLd(locale: Locale, dict: Dictionary) {
  const t = SCHEMA_TEXT[locale]
  return {
    '@type': 'ProfessionalService',
    '@id': CLINIC_ID,
    name: dict.footer.clinicName,
    description: dict.meta.description,
    url: SITE_URL,
    inLanguage: locale,
    telephone: CLINIC_PHONE,
    address: {
      '@type': 'PostalAddress',
      streetAddress: t.streetAddress,
      addressLocality: t.city,
      addressCountry: CLINIC_COUNTRY,
    },
    // Added 14/12/2026. Decoded from the Plus Code Kim read off Google Maps -
    // the derivation and the verification live on the constants in site.ts.
    geo: {
      '@type': 'GeoCoordinates',
      latitude: CLINIC_LAT,
      longitude: CLINIC_LNG,
    },
    // Added 16/12/2026. Sunday–Thursday only - see the Friday note above.
    //
    // READ THIS AS AN ENVELOPE, NOT A ROSTER. ניקול said "on days she works
    // from the morning it is from 8", which is an earliest start, not a
    // promise that every one of these days opens at 8. 08:00–20:00 is the
    // outer window in which she may be reachable; the actual appointment is
    // always settled over WhatsApp, which is what the whole page is built
    // around. Narrowing this would cost her enquiries; widening it would
    // make a claim she did not make.
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '08:00',
        closes: '20:00',
      },
    ],
    areaServed: {
      '@type': 'City',
      name: t.city,
    },
    // Added 14/12/2026 (GEO audit). schema.org recommends `image` on a local
    // business and we had none. Three real photographs of the clinic, not the
    // share card: the room twice and ניקול inside it. Absolute URLs, so they
    // follow SITE_URL when the domain lands.
    image: [
      absoluteUrl('/images/room-empty-1200-gc.webp'),
      absoluteUrl('/images/I-room-1920-g.webp'),
      absoluteUrl('/images/about-profile-image.jpeg'),
    ],
    // Added 14/12/2026 (GEO audit). Without this an assistant could say where
    // she is and who she is, but not what she actually does. The five names
    // are the modalities named in the copy.
    // No per-service description: the page gives none, and inventing one would
    // be a claim about a real practice.
    makesOffer: t.services.map((name) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name,
        serviceType: locale === 'he' ? 'רפואה סינית' : 'Chinese medicine',
      },
    })),
    founder: { '@id': PERSON_ID },
    employee: { '@id': PERSON_ID },
    sameAs: [INSTAGRAM_URL],
  }
}

// ── Person (ניקול) ──────────────────────────────────────────────────────
//
// `knowsAbout` mirrors - not invents - the credentials written as real body
// text in docs/nicole-page-copy-v11.md §5. Every Hebrew entry is a verbatim
// substring of that section.
//
// `description` is the first paragraph of the About section, taken from the
// dictionary rather than retyped - so it cannot drift from what the page
// actually says. (It used to be a hand-copy of §5 with an em dash where the
// page has a colon; the dictionary value is the page's own wording.)
export function personJsonLd(locale: Locale, dict: Dictionary) {
  const t = SCHEMA_TEXT[locale]
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: t.personName,
    jobTitle: t.jobTitle,
    description: dict.about.paragraphs[0],
    worksFor: { '@id': CLINIC_ID },
    url: SITE_URL,
    sameAs: [INSTAGRAM_URL],
    knowsAbout: t.knowsAbout,
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: t.collegeName,
    },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'certification',
      name: t.credentialName,
    },
  }
}

// ── WebSite ─────────────────────────────────────────────────────────────
//
// One entity, one @id, both languages. `inLanguage` lists both rather than
// flipping per page: the same @id cannot honestly claim to be Hebrew on one
// URL and English on another, and the site genuinely is both.
// (no `locale` parameter: nothing in this node varies by language, which is
// the whole point of rule 3 in the header.)
export function websiteJsonLd(dict: Dictionary) {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: dict.meta.siteName,
    description: dict.meta.description,
    inLanguage: ['he', 'en'],
    publisher: { '@id': CLINIC_ID },
  }
}

/** Global graph - render once, in the root layout, via <JsonLd data={siteGraph(locale, dict)} />. */
export function siteGraph(locale: Locale, dict: Dictionary) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      professionalServiceJsonLd(locale, dict),
      personJsonLd(locale, dict),
      websiteJsonLd(dict),
    ],
  }
}

// ── FAQPage ─────────────────────────────────────────────────────────────
//
// THE NINE Q&As NOW COME FROM THE DICTIONARY, and that is a fix, not a
// refactor for its own sake. Until 17/12/2026 they were hand-copied into
// BOTH this file and src/components/sections/Faq.tsx, and both files carried
// a warning telling the next person to remember to change the other one.
// Now `src/dictionaries/{he,en}.ts` holds them once and both readers import
// it, so the visible accordion and the structured data cannot drift apart.
//
// The editorial decisions that used to live on individual entries here moved
// to the dictionary, next to the text they are about. The ones that matter:
//   · "כמה זה עולה?" deliberately gives NO price (see Faq.tsx header).
//   · "כמה זמן לוקח לך לחזור אליי?" - ניקול said only "בין שעה לשלוש";
//     the caveat and the closing promise are our wording and still want her
//     explicit sign-off.
//   · "יש מצבים שאת לא האדם הנכון?" came from a WhatsApp exchange she
//     approved, NOT from docs/nicole-page-copy-v11.md. Do not "restore" it away.
export function faqPageJsonLd(locale: Locale, dict: Dictionary) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    // Per-locale, unlike the clinic/person ids - see rule 2 in the header.
    '@id': `${absoluteUrl(localePath(locale, '/'))}#faq`,
    inLanguage: locale,
    mainEntity: dict.faq.items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}
