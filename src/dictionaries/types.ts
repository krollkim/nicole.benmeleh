/**
 * החוזה של המילון. מפתח אחד לכל מחרוזת שמופיעה על המסך.
 *
 * למה כל כך שטוח: הקופי העברי עדיין זז (TASKS.md סעיף א׳ הוא מעבר
 * קופי פתוח), והאנגלית היא תרגום שלו. מפתח אחד לכל מחרוזת אומר
 * שעריכה של משפט נוגעת בשורה אחת בקובץ מילון, ולא בקומפוננטה שיש
 * בה 300 שורות של החלטות עיצוב.
 *
 * הגיאומטריה לא כאן. המיקומים של שש הנקודות על בובת העץ (Symptoms),
 * שמות הקבצים של התמונות, והמשקלים של הרשת נשארים בקומפוננטות - הם
 * לא תלויי שפה, ומילון שמחזיק אותם הופך לקובץ תצורה שאי אפשר לערוך
 * בלי לשבור את העמוד.
 */

/** פריט ניווט. `href` כולל כבר את תחילית השפה. */
export interface NavLinkDict {
  label: string
  href: string
}

export interface SymptomCardDict {
  /** '01'..'06'. נשאר במילון כי הוא נקרא על המסך. */
  n: string
  title: string
  body: string
}

export interface SessionStepDict {
  title: string
  /**
   * גוף השלב. `{strong}` הוא מציין מיקום אופציונלי להדגשה אחת -
   * הקומפוננטה מפצלת עליו ועוטפת את `strong` ב-<strong>.
   * קיים בגלל "עם בגדים" בשלב 1, שחייב להיות מודגש: זו התשובה
   * לשאלה הכי נפוצה ב-FAQ, והיא צריכה להיקרא בלי לקרוא את המשפט.
   */
  body: string
  /** הטקסט שיוחלף ב-`{strong}`. חסר = אין הדגשה. */
  strong?: string
  alt: string
}

export interface FaqItemDict {
  q: string
  a: string
}

/**
 * מפתחות ההתאמות של תוסף הנגישות. נוצר 17/12/2026.
 *
 * שתי הרשימות האלה הן מקור אמת אחד לשני דברים שחייבים להתאים:
 * ה-`Prefs` של src/components/AccessibilityWidget.tsx, והמילון שמחזיק
 * את הכיתובים שלהן. הן יושבות כאן ולא בקומפוננטה כי המילון הוא החוזה,
 * ו-types.ts הוא קובץ טיפוסים טהור שקומפוננטת 'use client' יכולה
 * לייבא ממנו בלי לגרור שום דבר נוסף לבאנדל.
 *
 * ⚠️ תוספת מפתח כאן נכשלת בקומפילציה בשלושה מקומות בבת אחת (he.ts,
 * en.ts והקומפוננטה) עד שכולם מעודכנים. זה בדיוק מה שהיא אמורה לעשות:
 * כפתור בלי כיתוב, או כיתוב בלי כפתור, הם בדיוק סוג הבאג שתוסף נגישות
 * לא יכול להרשות לעצמו.
 */
export type A11yToggleKey =
  | 'font'
  | 'spacing'
  | 'links'
  | 'stopMotion'
  | 'bigCursor'
  | 'guide'
  | 'hideImages'

/** ארבעת מצבי הניגודיות. 'none' הוא ברירת המחדל, כלומר העיצוב כמו שהוא. */
export type A11yContrastKey = 'none' | 'dark' | 'light' | 'mono'

/** שורת מתג בפאנל: כותרת שנקראת לבד, והסבר קצר מתחתיה. */
export interface A11yToggleDict {
  label: string
  /** מה הכפתור עושה בפועל. חייב לתאר את התוצאה, לא את השם. */
  hint: string
}

export interface ReviewDict {
  name: string
  /** שעה. אותה שעה בשתי השפות - זה צילום מסך של הודעה אמיתית. */
  time: string
  text: string
}

export interface Dictionary {
  /** <title> ו-<meta name="description">. */
  meta: {
    title: string
    description: string
    /** og:site_name. שם המותג כפי שהוא נקרא בשפה הזאת. */
    siteName: string
    /** og:image:alt - תיאור כרטיס השיתוף, לקוראי מסך ולמי שהתמונה לא נטענה אצלו. */
    ogImageAlt: string
  }

  /** מחרוזות שחוזרות ביותר ממקום אחד. */
  common: {
    skipToContent: string
    menuAria: string
    /** הכיתוב על כל כפתורי הוואטסאפ. */
    whatsappCta: string
    /** aria-label של אותם כפתורים. */
    whatsappAria: string
    /** השורה מתחת לכפתור. מופיעה בסקשן 7 בלבד. */
    whatsappSubtext: string
    /** הקישור הטקסטואלי בנאבבר. */
    navTalk: string
    /** aria-label של הלוגו בנאבבר. */
    homeAria: string
  }

  /** ההודעות המוכנות מראש בוואטסאפ. נשלחות בשם הגולשת, בשפה שלה. */
  whatsapp: {
    message: string
    reviewsMessage: string
  }

  nav: {
    links: NavLinkDict[]
  }

  hero: {
    h1: string
    lead: string
    imageAlt: string
  }

  symptoms: {
    h2: string
    lead: string
    closing: string
    cards: SymptomCardDict[]
    mannequinAlt: string
  }

  approach: {
    eyebrow: string
    /** הכותרת נשברת לשלוש שורות בדסקטופ. שורה אחת לכל איבר. */
    h2Lines: string[]
    body: string
  }

  session: {
    h2: string
    lead: string
    steps: SessionStepDict[]
  }

  about: {
    h2: string
    paragraphs: string[]
    stats: {
      yearsLabel: string
      patientsLabel: string
      lecturer: string
    }
    portraitAlt: string
  }

  reviews: {
    badge: string
    h2: string
    lead: string
    phoneTitle: string
    /**
     * 'N הודעות' / 'N messages'. `{n}` הוא מציין מיקום למספר.
     *
     * מחרוזת ולא פונקציה, וזה אילוץ אמיתי: המילון עובר מ-Server
     * Component ל-Client Component כ-props, ופונקציה לא ניתנת
     * לסריאליזציה מעבר לגבול הזה - Next היה נופל בזמן ריצה.
     */
    messagesCount: string
    today: string
    /** האות בעיגול בראש מסך הוואטסאפ. */
    avatarInitial: string
    inputPlaceholder: string
    sendAria: string
    items: ReviewDict[]
  }

  faq: {
    h2: string
    items: FaqItemDict[]
    /** שתי שורות הפלייסהולדר של תמונת הדיקור שטרם צולמה. */
    needlePlaceholder: [string, string]
  }

  howItWorks: {
    h2: string
    paragraphs: string[]
  }

  /**
   * הפוטר. `tagline` ו-`disclaimer` עוברים כ-props ונכנסים לתוקף מיד.
   * השאר הוא מה ש-Footer.tsx מחזיק קשיח - ראה docs/i18n-followups.md.
   */
  footer: {
    tagline: string
    disclaimer: string
    clinicName: string
    address: string
    accessNote: string
    whatsappLabel: string
    rights: string
    legalLinkLabel: string
  }

  /**
   * תוסף הנגישות הצף. נוצר 17/12/2026.
   *
   * כל מחרוזת שהתוסף מציג נמצאת כאן, כולל ה-aria-label-ים - תוסף נגישות
   * שמדבר עברית בדף האנגלי הוא בדיוק הסוג של כשל שהוא בא למנוע.
   *
   * מה שלא נמצא כאן בכוונה: שם רכז נגישות, כתובת מייל ומספר טלפון
   * ייעודי. לקליניקה הזאת אין רכז/ת נגישות ואין תיבת מייל ציבורית, ולכן
   * ערוץ הפנייה היחיד הוא הוואטסאפ של ניקול. הצהרת נגישות שממציאה
   * ערוץ פנייה גרועה מהצהרה שאומרת "וואטסאפ בלבד".
   */
  a11y: {
    /** aria-label של הכפתור הצף. */
    launcherAria: string
    /** ה-title שלו, כלומר ה-tooltip. מחזיק גם את קיצור המקלדת. */
    launcherTitle: string
    /** aria-label של ה-dialog עצמו. */
    panelAria: string
    /** הכותרת שנקראת בראש הפאנל. */
    title: string
    /** שורת ההסבר מתחתיה. */
    subtitle: string
    closeAria: string
    /** כותרת מקטע הגדלת הטקסט. */
    textSizeLabel: string
    decreaseAria: string
    increaseAria: string
    /** כותרת מקטע הניגודיות. */
    contrastLabel: string
    contrast: Record<A11yContrastKey, string>
    /** כותרת מקטע המתגים. */
    readingLabel: string
    toggles: Record<A11yToggleKey, A11yToggleDict>
    reset: string
    /** הקישור להצהרת הנגישות המלאה - /legal/accessibility. */
    statement: string
    /** השורה שמעל קישור הוואטסאפ. */
    contactIntro: string
    /** הכיתוב על קישור הוואטסאפ עצמו. */
    contactCta: string
    /** ההודעה המוכנה מראש. נשלחת בשם הגולשת, בשפה שלה. */
    contactMessage: string
    /** 'קיצור מקלדת: Alt + A'. */
    shortcut: string
  }
}
