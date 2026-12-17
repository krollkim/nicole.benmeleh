import type { Dictionary } from '@/dictionaries/types'

/**
 * ⚠️⚠️ כל מחרוזת בקובץ הזה היא טיוטת תרגום שממתינה לאישור של ניקול. ⚠️⚠️
 *
 * אף משפט כאן לא נכתב על ידה ואף אחד לא עבר עליו מולה. זה תרגום נאמן
 * של הקופי העברי שב-src/dictionaries/he.ts, ולא קופי אנגלי מקורי -
 * כלומר הוא גם יורש את מה שעוד פתוח בעברית (TASKS.md סעיף א׳).
 *
 * לפני שהדף הזה מפורסם כרשמי, ניקול צריכה לעבור על:
 *   1. שמות הפרטי - שי/נופר/נועה/הדר תועתקו לאנגלית (Shai, Nofar, Noa,
 *      Hadar). אלה נשים אמיתיות, וההמלצות שלהן נשלחו לה אישית בוואטסאפ.
 *      התעתיק הוא ניחוש, וגם ההחלטה להציג אותן באנגלית בכלל.
 *   2. "מכללת תמורות" → "Temurot College". אין לי שם אנגלי רשמי של
 *      המכללה, וזה תעתיק שלי.
 *   3. "האיגוד העולמי של רפואה סינית" → "World Federation of Chinese
 *      Medicine Societies". זה השם של גוף אמיתי, אבל לא אומת שזה הגוף
 *      שהיא מוסמכת מטעמו. ⚠️ זו הצהרת הסמכה על אדם אמיתי.
 *   4. ארבע ההמלצות תורגמו במלואן, כולל טענות של המטופלות עצמן
 *      ("the dizziness disappeared", "I conceived"). אלה המילים שלהן
 *      ולא שלנו, בדיוק כמו בעברית - אבל תרגום הוא ניסוח מחדש, וטענה
 *      רפואית בניסוח מחדש היא עניין אחר מציטוט.
 *
 * מה *לא* נוסף כאן, ואסור להוסיף:
 *   · מחיר. אין מספר באף מקום, בדיוק כמו בעברית. ראה את ההערה בראש
 *     src/components/sections/Faq.tsx לפני שנוגעים בזה.
 *   · "licensed" / "licensed practitioner". רפואה סינית אינה מקצוע
 *     מוסדר בישראל, ו-licensed באנגלית נקרא כרישיון ממשלתי. המילה
 *     שנבחרה היא certified, שהיא תרגום של "מוסמכת" ולא יותר מזה.
 *   · שעות פתיחה ביום שישי. לא נענה - ראה src/lib/schema.ts.
 *
 * הפנייה בעברית היא בגוף שני נקבה, כי קהל היעד הוא נשים. באנגלית
 * "you" חסר מגדר, ולכן הזהות הזאת נשמרת דרך התוכן ("women come to
 * me with...") ולא דרך הדקדוק.
 */
export const en: Dictionary = {
  meta: {
    title: 'Nicole Ben Melech | Chinese Medicine for Women in Tel Aviv',
    description:
      'Chinese medicine for women, in a clinic in Tel Aviv. We start with a diagnosis, and treat the root from there.',
    siteName: 'Nicole Ben Melech',
    ogImageAlt:
      "Nicole Ben Melech's treatment room: a treatment bed facing a large window with a tree outside, beside the clinic's wave mark",
  },

  common: {
    skipToContent: 'Skip to content',
    menuAria: 'Menu',
    whatsappCta: "Let's talk on WhatsApp",
    whatsappAria: "Let's talk on WhatsApp with Nicole Ben Melech",
    whatsappSubtext: 'Nothing is booked before we have talked.',
    navTalk: "Let's talk",
    homeAria: 'Nicole Ben Melech',
  },

  // ההודעה נשלחת בשם הגולשת, אז היא באנגלית - אישה שגולשת באנגלית
  // ותשלח הודעה בעברית תיראה כאילו מישהו כתב בשבילה.
  whatsapp: {
    message: 'Hi Nicole, I came from your website and wanted to ask about treatment',
    reviewsMessage: 'Hi Nicole, I read the reviews and wanted to talk',
  },

  nav: {
    links: [
      { label: 'Why women come', href: '/en#symptoms' },
      { label: 'My approach', href: '/en#approach' },
      { label: 'In a session', href: '/en#session' },
      { label: 'About me', href: '/en#about' },
      { label: 'Reviews', href: '/en#reviews' },
      { label: 'Questions', href: '/en#faq' },
      { label: 'How we start', href: '/en#howitworks' },
    ],
  },

  hero: {
    h1: 'A period that hurts. Digestion that will not settle. Pain that keeps coming back.',
    lead: 'Chinese medicine for women, in a clinic in Tel Aviv. We start with a diagnosis, and treat the root from there.',
    imageAlt:
      "Nicole Ben Melech's treatment room: a treatment bed, a floor-to-ceiling window and a large tree outside",
  },

  symptoms: {
    h2: 'What brings women to the clinic',
    lead: 'Most women arrive with one thing, and find it is connected to three more.',
    closing:
      'Do not see yourself on the list? A lot of the women who come to me arrived with something they did not know what to call.',
    mannequinAlt: 'A standing wooden articulated figure, with six treatment areas marked on it',
    cards: [
      {
        n: '01',
        title: 'Fertility and pregnancy',
        body: 'Trying to conceive, support through pregnancy, and the body that needs to be balanced for both.',
      },
      {
        n: '02',
        title: 'Periods and hormonal balance',
        body: 'A painful or irregular cycle, symptoms that come back every month and disrupt your life.',
      },
      {
        n: '03',
        title: 'Pain with something underneath it',
        body: 'Back, shoulder and knee pain - orthopaedic cases whose root is not only physical.',
      },
      {
        n: '04',
        title: 'Digestive system',
        body: 'Bloating, heaviness, discomfort that has lasted years and that you "got used to".',
      },
      {
        n: '05',
        title: 'Neck and shoulders',
        body: 'Tightness, tension that will not release, a head that feels heavy by the end of the day.',
      },
      {
        n: '06',
        title: 'Migraines',
        body: 'Recurring headaches that dictate your day.',
      },
    ],
  },

  approach: {
    eyebrow: 'Not everyone gets the same treatment',
    h2Lines: ['The first session ', 'is not treatment. ', 'It is a diagnosis.'],
    body: 'I read your pulse, palpate your abdomen, and hear the whole story from you, not just the symptom that brought you in. Out of that I build a treatment strategy that fits you, and decide whether we work with shiatsu, acupuncture, or a combination.',
  },

  session: {
    h2: 'No surprises: this is what an hour with me looks like',
    lead: 'Most of the women who come to me are not afraid of the treatment. They are afraid of what is happening in their body. My first job is to create a safe place. Without that there is no treatment.',
    steps: [
      {
        title: 'You arrive at the clinic',
        body: 'A bright, pleasant room on Ahad Ha\'am street. You lie on a treatment bed, {strong}. There is nothing to bring.',
        strong: 'fully dressed',
        alt: 'The treatment room: a white treatment bed facing a large window with curtains',
      },
      {
        title: 'We talk',
        body: 'Before I touch, I listen. What hurts, what is changing, what is worrying you. Even if it sounds unrelated.',
        alt: 'Nicole Ben Melech by the window in the treatment room, a large tree beyond the glass',
      },
      {
        title: 'The treatment',
        body: 'About 45 minutes. Shiatsu is pressure and movement - it feels pleasant, it releases, and it moves blood through the body. Acupuncture is a light prick, and once the needles are in it does not hurt, quite the opposite. Most women fall asleep.',
        alt: 'Nicole treating a patient who is lying fully dressed on the treatment bed',
      },
      {
        title: 'Afterwards',
        body: 'You leave calm, sometimes a little floaty. The next day there is usually relief. Sometimes pain actually rises for a day or two, because the body has been through a change, and then it settles.',
        alt: "Nicole's hands on a patient's foot",
      },
    ],
  },

  about: {
    h2: 'Nice to meet you, I am Nicole Ben Melech',
    paragraphs: [
      'I practise Chinese medicine: acupuncture, shiatsu, tuina, cupping and herbal formulas.',
      'I studied for four years at Temurot College, did my clinical training at Bnai Zion hospital in Haifa, and today I lecture at the college and teach shiatsu classes from first year through third. I went on to advanced courses in abdominal diagnosis and in YNSA scalp acupuncture, and I am certified by the World Federation of Chinese Medicine Societies.',
      'Beyond the certificates, I have been through the things women come to me with myself. I know what it feels like to sit across from someone and not know whether she understands you. That is why I always start by listening.',
    ],
    stats: {
      yearsLabel: 'years of study',
      patientsLabel: 'patients',
      lecturer: 'Lecturer at Temurot College',
    },
    portraitAlt:
      'Nicole Ben Melech sitting by a window in soft daylight, potted plants behind her, smiling at the camera',
  },

  reviews: {
    badge: 'Reviews',
    h2: 'What her patients say',
    lead: 'Messages Nicole received from her patients, exactly as they were sent.',
    phoneTitle: 'Reviews about Nicole',
    messagesCount: '{n} messages',
    today: 'Today',
    avatarInitial: 'N',
    inputPlaceholder: 'Write to Nicole…',
    sendAria: 'Send a WhatsApp message to Nicole',
    items: [
      {
        name: 'Shai',
        time: '9:38',
        text: `One of the most amazing practitioners I have had the chance to meet - good energy, warm and very professional.
I came for a series of treatments and after every single one I left calmer than before.
An amazing touch, full of giving and with so much passion for what she does.`,
      },
      {
        name: 'Nofar',
        time: '11:31',
        text: `I met Nicole by chance a year ago.
She saw that I was suffering with pain in my leg and reached out to me.
A year later, I had an arthritis flare-up and could barely walk.
I remembered Nicole, who immediately made time to see me.
Nicole treated me with the utmost sensitivity and great professionalism, listening completely and paying attention to the smallest details.
We went through a deep process together, and after she healed me from the arthritis flare-up,
we moved on to treat other things that came up, and for those too - she found a solution.
I recommend Nicole with all my heart. Talented, professional, attentive. Amazing!`,
      },
      {
        name: 'Noa',
        time: '11:42',
        text: `I came to Nicole because of relentless, intrusive dizziness, after I had already tried almost everything - a neurologist, an ENT, a head scan and countless other tests.
I came to her in complete despair, but with a belief that maybe Chinese acupuncture of all things would manage to help me where nothing else had.

From the very first moment Nicole received me with love, sensitivity and dedication. She gave me time, asked dozens of questions, tried to understand in depth what I was going through, and we started treatment right away.

And the result was simply amazing - after only 2-3 treatments the dizziness disappeared completely!

But as far as I am concerned, it did not even end there. Within only six treatments with Nicole, two more things happened that were especially meaningful and moving for me: I conceived my first pregnancy, and a digestive problem that had been with me for 13 years, which no dietitian had managed to solve, improved significantly!

Beyond the results, every treatment with Nicole was an experience in itself - I felt I was in hands that were professional, attentive and genuinely caring.

I recommend her with all my heart. If you are hesitating about whether to try - just come and give it a chance. For me, it was worth every shekel ❤️`,
      },
      {
        name: 'Hadar',
        time: '10:59',
        text: `I want to recommend Nicole with all my heart ❤️

Nicole has been with me for a long stretch now, going back to the hormonal balancing stage, and the whole way through I felt I was getting far more from her than acupuncture treatment. She helped me bring more awareness to a healthy lifestyle, to nutrition, and above all she taught me to listen to my body and understand what it needs.

Through my pregnancy she carried on supporting me with sensitivity and professionalism, and helped me cope with the various things I experienced along the way, always in a way that was warm, attentive and containing.

But the thing I appreciate most about Nicole is that I never once felt we had to do a treatment "just because we had booked one". The opposite - she always listened to my body first, and we chose to do treatments only when we genuinely felt there was a need. To me that says a great deal about her professionalism, her honesty and her approach.

The whole way through I felt acceptance, containment and so much care from her. There is a rare combination in her of professionalism, sensitivity and real listening, and I am simply glad that she was and still is part of my path.

I recommend her with great love and with all my heart`,
      },
    ],
  },

  faq: {
    h2: 'Questions that come up',
    needlePlaceholder: ['Reserved for an acupuncture photo', 'Not yet shot'],
    items: [
      {
        q: 'Does it hurt?',
        a: 'Shiatsu does not hurt, it is pleasant and releasing. With acupuncture you feel a light prick at the moment of insertion, and once the needles are in it does not hurt. Most women relax and fall asleep.',
      },
      {
        q: 'Do I need to undress?',
        a: 'No. The treatment is done fully dressed.',
      },
      {
        q: 'How long does it take?',
        a: 'The session is about 45 minutes. The first session is a little longer, because it includes the diagnosis and a conversation.',
      },
      {
        q: 'How many treatments do I need?',
        a: 'It depends on you and on what your body shows in the diagnosis. I do not name a number before I have seen you. Usually we work in a series, roughly once a week, and adjust the pace to how you respond.',
      },
      {
        q: 'How much does it cost?',
        // בכוונה בלי מספר, בדיוק כמו בעברית. ראה את ההערה בראש Faq.tsx.
        a: 'It depends on the type of treatment and on the series we build together. Write to me and we will talk about it openly.',
      },
      {
        q: 'Do you only treat women?',
        a: 'Most of the people who come to me are women, mainly around fertility, pregnancy and hormonal balance. I treat men as well.',
      },
      {
        q: 'Is this instead of a doctor?',
        a: 'No. Chinese medicine is a complementary treatment. It does not replace tests, diagnoses or medical care, and I am always glad to work alongside the people treating you.',
      },
      {
        q: 'How long does it take you to get back to me?',
        a: 'Usually between one and three hours. If you wrote while I am in a treatment it will take a little longer - but I reply to everyone.',
      },
      {
        q: 'Are there situations where you are not the right person?',
        a: 'There are. It depends on what comes up in the diagnosis - if what you need calls for different expertise, or a treatment I do not give, I say so and refer you on. It is rare, and I only know it from the conversation and the diagnosis. But if that is the case, you will hear it from me.',
      },
    ],
  },

  howItWorks: {
    h2: 'There is no "book now" button here',
    paragraphs: [
      'When you write to me on WhatsApp, the first thing we do is talk. You tell me what is going on, I ask questions, sometimes we move to a phone call.',
      'Only after we have worked out whether I am the right person for you do we set a session. If I think I am not, I will tell you so.',
    ],
  },

  footer: {
    tagline:
      'Nicole Ben Melech · Chinese medicine practitioner · Certified by the World Federation of Chinese Medicine Societies',
    disclaimer:
      'The treatments offered on this site are complementary treatments and are not a substitute for medical advice, diagnosis or care. Nothing on this site is a promise of any particular result.',
    clinicName: '"Beit Marpe" clinic',
    address: "Ahad Ha'am 89 (corner of HaHashmonaim), Tel Aviv",
    accessNote:
      'There is no parking in the area, and it is close to the light rail. The entrance is half a flight up, with no lift.',
    whatsappLabel: 'WhatsApp',
    rights: 'All rights reserved.',
    // "Legal & accessibility" ולא "Legal" - אותו נימוק כמו בעברית:
    // הנגישות היא מה שמישהי באמת מחפשת כאן לפני שהיא קובעת.
    legalLinkLabel: 'Legal & accessibility',
  },

  /**
   * ⚠️ תוסף הנגישות - טיוטת תרגום שממתינה לאישור, כמו כל שאר הקובץ.
   * נוספה 17/12/2026. שלושה דברים שצריך עין לפני שזה נחשב סופי:
   *
   *   1. `statement` מוביל ל-/legal/accessibility, שקיים בעברית בלבד.
   *      אותה החלטה כמו הקישור המשפטי בפוטר (ראה src/lib/i18n/HomePage.tsx):
   *      הכיתוב מתורגם, היעד לא - עדיף הצהרת נגישות בשפה אחרת מאשר
   *      כפתור שלא מוביל לשום מקום. ⚠️ זה גם אומר שדוברת אנגלית לא יכולה
   *      לקרוא את ההצהרה שהתוסף מפנה אליה. אם תרגום הדפים המשפטיים
   *      נדחה, שווה לשקול שורה שאומרת שההצהרה בעברית.
   *   2. `contactMessage` נשלחת בשם הגולשת. באנגלית היא פונה לניקול
   *      בשמה הפרטי, בדיוק כמו בעברית.
   *   3. האיות בריטי ("colour", "Greyscale"), כמו "lift" בפוטר.
   */
  a11y: {
    launcherAria: 'Open the accessibility menu',
    launcherTitle: 'Accessibility options (Alt+A)',
    panelAria: 'Accessibility settings',
    title: 'Accessibility options',
    subtitle: 'Your choices are saved in this browser',
    closeAria: 'Close the accessibility menu',
    textSizeLabel: 'Text size',
    decreaseAria: 'Decrease text size',
    increaseAria: 'Increase text size',
    contrastLabel: 'Contrast and colour',
    contrast: {
      none: 'Default',
      dark: 'High contrast, dark',
      light: 'High contrast, light',
      mono: 'Greyscale',
    },
    readingLabel: 'Reading and navigation',
    toggles: {
      font: {
        label: 'Clear, bolder type',
        hint: 'Switches the headings to a sans face and thickens the text',
      },
      spacing: {
        label: 'Line and letter spacing',
        hint: 'Wider gaps between lines and characters',
      },
      links: {
        label: 'Highlight links',
        hint: 'An underline and a honey background on every link',
      },
      stopMotion: {
        label: 'Stop animations',
        hint: 'Turns off motion, transitions and flashing',
      },
      bigCursor: {
        label: 'Large cursor',
        hint: 'A bigger, high-contrast pointer',
      },
      guide: {
        label: 'Reading ruler',
        hint: 'A band that follows the pointer',
      },
      hideImages: {
        label: 'Hide images',
        hint: 'Hides the media and leaves the text',
      },
    },
    reset: 'Reset all adjustments',
    statement: 'Full accessibility statement',
    contactIntro: 'Run into an accessibility problem on this site?',
    contactCta: 'Message me on WhatsApp',
    contactMessage: 'Hi Nicole, I came from the website and ran into an accessibility problem',
    shortcut: 'Keyboard shortcut: Alt + A',
  },
}

export default en
