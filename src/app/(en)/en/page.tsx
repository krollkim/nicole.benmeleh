import HomePage from '@/lib/i18n/HomePage'
import { getDictionary } from '@/dictionaries'

/**
 * The English home page, at /en.
 *
 * ⚠️ Every English string on it is a DRAFT TRANSLATION awaiting Nicole's
 * approval - see the header of src/dictionaries/en.ts for the list of items
 * that specifically need her eyes (patient names, the college name, the
 * certifying body, and the four translated testimonials).
 *
 * The composition itself lives in @/lib/i18n/HomePage and is shared with the
 * Hebrew page; this file only picks a language.
 */
export default function EnHome() {
  return <HomePage locale="en" dict={getDictionary('en')} />
}
