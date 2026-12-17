'use client'

import { useState } from 'react'
import WaveMark from '@/components/ui/WaveMark'
import { WhatsAppLeadButton } from '@/components/WhatsAppLeadButton'
import { WHATSAPP_PHONE, buildWhatsAppUrl } from '@/lib/whatsapp'
import LocaleSwitch from '@/lib/i18n/LocaleSwitch'
import type { Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/dictionaries/types'

/**
 * Fixed RTL navbar (landing mode: lives in page.tsx, PIC pattern).
 *
 * The brand name is rendered as a <span>, never an <h1> - the page has
 * exactly one <h1>, in the hero section.
 *
 * The navbar CTA is the real <WhatsAppLeadButton />, not an anchor to
 * #contact. This page has exactly one conversion, so the CTA in the navbar
 * has to BE that conversion rather than a shortcut to it: a button reading
 * "בואי נדבר בוואטסאפ" that merely scrolls somewhere is a broken promise,
 * and this page's whole thesis is that it doesn't make those.
 *
 * It therefore carries the `accent` colour like every other WhatsApp CTA.
 * That is inside the "accent is reserved for the WhatsApp CTA" rule, not an
 * exception to it - this IS a WhatsApp CTA.
 */
export interface NavLink {
  label: string
  href: string
}

interface NavbarProps {
  brand: string
  links: NavLink[]
  /** השפה שהדף מוצג בה. מועבר ל-LocaleSwitch. */
  locale: Locale
  /** המחרוזות החוזרות: כיתוב ה-CTA, "תפריט", aria של הלוגו. */
  common: Dictionary['common']
  /** ההודעה המוכנה מראש, בשפת הדף. */
  whatsappMessage: string
  /** לאן הלוגו מוביל. '#hero' בעברית, '/en#hero' באנגלית. */
  homeHref: string
}

export default function Navbar({
  brand,
  links,
  locale,
  common,
  whatsappMessage,
  homeHref,
}: NavbarProps) {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-ground">
      <div className="relative max-w-voice mx-auto h-16 px-4 md:px-8 flex items-center justify-between">
        {/* Brand - sits at the start (right) in RTL.
            הגל לפני השם, כלומר מימינו, כמו בלוגו המקורי. */}
        <a href={homeHref} className="flex select-none items-center gap-3" aria-label={common.homeAria}>
          <WaveMark className="h-5 w-7 flex-none" />
          <span className="font-display font-semibold text-ink">{brand}</span>
        </a>

        {/* Desktop links (center).
            lg ולא md (26/11/2026): עם חמישה פריטים md עבד, ועם
            שבעה הוא נשבר. נמדד ב-768 - הקישורים נגעו גם במותג וגם
            ב-CTA, ניגוד 0 משני הצדדים. ב-1024 נשארו 23px, וב-1440
            יש 143. אז הסרגל האופקי מתחיל ב-lg, ומתחתיו ההמבורגר
            שכבר קיים לוקח את התפקיד. */}
        <nav className="hidden lg:flex gap-6 flex-1 justify-center">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-ink transition-colors hover:text-lavender">
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA - the real conversion. Compact: no subtext in the bar.
            The wrapper does the responsive hiding: WhatsAppLeadButton's own
            root carries `inline-flex`, which beats a `hidden` passed through
            className, so hiding has to happen on an element outside it. */}
        {/* A text link, not a fifth filled button. The primary style appears
            exactly once on the page - in the hero - which is the only way it
            keeps meaning anything. */}
        {/* ה-CTA ומחליף השפה יושבים יחד בקצה הסיום של הסרגל, בדיוק
            כמו ב-smileysolution.com - שם EN/HE הוא האיבר האחרון
            בניווט הדסקטופ, אחרי הקישורים וה-CTA. */}
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={buildWhatsAppUrl(WHATSAPP_PHONE, whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            {common.navTalk}
          </a>
          <LocaleSwitch locale={locale} />
        </div>

        {/* Mobile: מחליף השפה *מחוץ* לתפריט ההמבורגר, לצידו.
            מעבר שפה הוא לא פריט תוכן - אישה שנחתה על הדף בשפה הלא
            נכונה צריכה לראות את הדרך החוצה בלי לפתוח תפריט קודם.
            זה גם מה ש-smileysolution עושה בפועל: EN/HE מופיע גם
            בסרגל וגם בתפריט הפתוח. */}
        <div className="flex items-center gap-1 lg:hidden">
          <LocaleSwitch locale={locale} />
          <button
            type="button"
            className="-me-2 flex h-11 w-11 items-center justify-center text-h3 text-ink"
            aria-label={common.menuAria}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="lg:hidden bg-ground px-4 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-ink hover:text-lavender transition-colors"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          {/* Same real CTA in the mobile menu. The wrapper closes the menu on
              tap (the button itself opens WhatsApp in a new tab, so the page
              stays behind it and shouldn't be left with the menu open). */}
          <div onClick={() => setOpen(false)}>
            <WhatsAppLeadButton
              className="w-full"
              buttonClassName="w-full justify-center"
              copy={common}
              message={whatsappMessage}
            />
          </div>
        </nav>
      )}
    </header>
  )
}
