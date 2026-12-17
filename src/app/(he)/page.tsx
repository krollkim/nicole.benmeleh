import HomePage from '@/lib/i18n/HomePage'
import { getDictionary } from '@/dictionaries'

/**
 * דף הבית בעברית, ב-/.
 *
 * ההרכב עצמו - תשעת הסקשנים והסדר שלהם - נמצא ב-@/lib/i18n/HomePage,
 * ומשותף לשתי השפות. הקובץ הזה בוחר שפה ותו לא.
 */
export default function Home() {
  return <HomePage locale="he" dict={getDictionary('he')} />
}
