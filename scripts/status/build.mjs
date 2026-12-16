// תמונת מצב — גנרטור תצוגה
//
// קורא את TASKS.md ו-STATUS.md ומייצר מהם status.html.
//
// ── למה גנרטור ולא קובץ שני ──
// ב-15/12/2026 התגלה ש-TASKS.md סימנה 12 פריטים כפתוחים אחרי שכבר
// בוצעו. הסיבה היא שהיא נתחזקה ביד. תצוגה שמתוחזקת ביד תסבול מאותו
// דבר, ולכן אין כאן תוכן משלה: ה-MD הוא מקור האמת היחיד, וזה רק
// מציג אותו. אם משהו כאן שגוי — התיקון הוא ב-MD, לא כאן.
//
// ── למה HTML, ולמה בכל זאת ה-MD נשאר ──
// קים הביא את הטענה של Thariq Shihipar מצוות Claude Code (05/2026):
// "I tend to not actually read more than a 100-line markdown file".
// TASKS.md הוא 264 שורות, וזו בדיוק הייתה התלונה שלו. המסקנה שלו
// היא ש-HTML הוא מה שבן אדם קורא.
//
// מה שהמקורות שלו **לא** דנים בו הוא גיט. HTML עושה diff בלתי קריא,
// ו-HTML שנערך ביד יסחף בדיוק כמו 12 הפריטים. לכן החלוקה:
//   ה-MD   = איפה קלוד עובד, ומה שנכנס לגיט.
//   ה-HTML = איפה קים קורא. נגזר, אף פעם לא נערך ביד.
//
// המטרה המוצהרת: שקים לא יצטרך לפתוח את ה-MD בכלל. כל מה שבשני
// הקבצים מופיע כאן — הנימוקים, ההחלטות, הטבלאות ויומן הסשנים.
//
// הרצה:  npm run status
// פלט:   status.html (ב-.gitignore — תוצר נגזר, לא נכס)
//        + בלוק mermaid בתוך TASKS.md, בין סמנים. הוא נגזר במלואו
//          מהתגים ומהסימונים, ולכן אי אפשר שיסחף. אל תערוך אותו ביד:
//          ההרצה הבאה תדרוס. הבלוק נכתב רק אם התוכן באמת השתנה.
//
// אפס תלויות. Node בלבד. שום דבר בפלט לא נטען מהרשת.

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

/** הכתובת הפומבית של הלוח. מתעדכנת רק כשמפרסמים מחדש, לא בכל הרצה. */
const PUBLISHED_URL = 'https://claude.ai/artifact/QsoANAzKDyFVUmZTjBdRGh'

const MARK_A = '<!-- status:start · נוצר ב-npm run status · אל תערוך ביד -->'
const MARK_B = '<!-- status:end -->'

const read = (f) => {
  try {
    return readFileSync(join(ROOT, f), 'utf8')
  } catch {
    return null
  }
}

/** הבלוק הנגזר יורד לפני הפרסור, כדי שהגנרטור לא יקרא את הפלט של עצמו. */
const stripGenerated = (md) => {
  if (!md) return md
  const a = md.indexOf(MARK_A)
  const b = md.indexOf(MARK_B)
  if (a === -1 || b === -1 || b < a) return md
  return md.slice(0, a) + md.slice(b + MARK_B.length)
}

// ────────────────────────────── טקסט ──────────────────────────────

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** מסיר סימוני Markdown כדי שכותרת פריט תהיה קריאה כטקסט גולמי. */
const plain = (s) =>
  String(s)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/~~/g, '')
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/`/g, '')
    .replace(/\s+/g, ' ')
    .trim()

/**
 * Markdown בשורה אחת -> HTML.
 * סדר הפעולות חשוב: קודם בריחה, אחר כך code spans שמוחלפים בסמן
 * ומוגנים מהשאר, ורק אז הדגשות וקישורים. אחרת `**` בתוך קוד נאכל.
 */
function inline(s) {
  const code = []
  let t = esc(s).replace(/`([^`]+)`/g, (_, c) => {
    code.push(c)
    return '\u0000' + (code.length - 1) + '\u0000'
  })
  t = t
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, txt, href) =>
      /^https?:\/\//.test(href)
        ? '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + txt + '</a>'
        : '<span class="path">' + txt + '</span>'
    )
    .replace(/~~([^~]+)~~/g, '<del>$1</del>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => '<code>' + code[+i] + '</code>')
}

/**
 * Markdown מלא -> HTML. מכסה את מה ששני הקבצים משתמשים בו בפועל:
 * כותרות, פסקאות, רשימות, טבלאות, ציטוטים, קו מפריד וגדרות קוד.
 * זה לא פרסר תקני ולא מתיימר להיות.
 */
function mdToHtml(md) {
  if (!md) return '<p class="none">אין תוכן.</p>'
  const lines = md.split(/\r?\n/)
  const out = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    // גדר קוד
    if (/^```/.test(line)) {
      const lang = line.slice(3).trim()
      const body = []
      i++
      while (i < lines.length && !/^```/.test(lines[i])) body.push(lines[i++])
      i++
      out.push(
        '<pre class="code"' +
          (lang ? ' data-lang="' + esc(lang) + '"' : '') +
          '>' +
          esc(body.join('\n')) +
          '</pre>'
      )
      continue
    }

    // כותרת
    const h = line.match(/^(#{1,4})\s+(.+)$/)
    if (h) {
      const lvl = Math.min(h[1].length + 1, 5)
      out.push('<h' + lvl + ' class="md-h">' + inline(h[2]) + '</h' + lvl + '>')
      i++
      continue
    }

    // קו מפריד
    if (/^(-{3,}|\*{3,})\s*$/.test(line)) {
      out.push('<hr>')
      i++
      continue
    }

    // טבלה
    if (/^\s*\|/.test(line) && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1] || '')) {
      const head = line.split('|').slice(1, -1).map((c) => c.trim())
      i += 2
      const rows = []
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        rows.push(lines[i].split('|').slice(1, -1).map((c) => c.trim()))
        i++
      }
      out.push(
        '<div class="tablewrap"><table><thead><tr>' +
          head.map((c) => '<th>' + inline(c) + '</th>').join('') +
          '</tr></thead><tbody>' +
          rows
            .map((r) => '<tr>' + r.map((c) => '<td>' + inline(c) + '</td>').join('') + '</tr>')
            .join('') +
          '</tbody></table></div>'
      )
      continue
    }

    // ציטוט
    if (/^>\s?/.test(line)) {
      const body = []
      while (i < lines.length && /^>\s?/.test(lines[i])) body.push(lines[i++].replace(/^>\s?/, ''))
      out.push('<blockquote>' + inline(body.join(' ')) + '</blockquote>')
      continue
    }

    // רשימה
    if (/^\s*[-*]\s+/.test(line)) {
      const items = []
      while (i < lines.length) {
        const m = lines[i].match(/^\s*[-*]\s+(.*)$/)
        if (m) {
          items.push(m[1])
          i++
          while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*[-*]\s+/.test(lines[i])) {
            items[items.length - 1] += ' ' + lines[i].trim()
            i++
          }
        } else if (lines[i].trim() === '' && /^\s*[-*]\s+/.test(lines[i + 1] || '')) {
          i++
        } else break
      }
      out.push('<ul>' + items.map((x) => '<li>' + inline(x) + '</li>').join('') + '</ul>')
      continue
    }

    // פסקה
    if (line.trim() === '') {
      i++
      continue
    }
    const para = []
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,4}\s|```|>|\s*[-*]\s|\s*\|)/.test(lines[i])
    ) {
      para.push(lines[i].trim())
      i++
    }
    if (para.length) out.push('<p>' + inline(para.join(' ')) + '</p>')
    else i++
  }
  return out.join('\n')
}

// ───────────────────────────── פרסור ─────────────────────────────

/**
 * פרסור TASKS.md.
 * כותרת:  ## א · מעבר קופי 🔴 `[קים + קלוד]`
 * פריט:   - [ ] `[ניקול]` טקסט   (+ שורות המשך מוזחות)
 *
 * הבעלות נקראת קודם כל מהתג של הפריט עצמו. תג הסקשן הוא רק נפילה
 * אחורה, לפריטים שעוד לא תויגו. בלי זה "על ניקול" לא היה מופיע
 * בכלל: השדות שחסומים עליה יושבים בסעיפים שמתויגים `[קלוד]`.
 */
function parseTasks(md) {
  if (!md) return { sections: [], updated: null }
  const updated = (md.match(/עודכן\s+(\d{2}\/\d{2}\/\d{4})/) || [])[1] || null

  const sections = []
  let section = null
  let item = null

  const closeItem = () => {
    if (item && section) section.items.push(item)
    item = null
  }

  for (const line of md.split(/\r?\n/)) {
    const h = line.match(/^##\s+(.+?)\s*$/)
    if (h) {
      closeItem()
      const raw = h[1]
      section = {
        title: plain(raw.replace(/`\[[^\]]+\]`/g, ''))
          .replace(/[🔴🟡✅]/g, '')
          .trim(),
        blocked: raw.includes('🔴'),
        owners: (raw.match(/`\[([^\]]+)\]`/g) || []).map((o) => o.replace(/[`[\]]/g, '')),
        items: [],
        notes: [],
      }
      sections.push(section)
      continue
    }

    const it = line.match(/^-\s+\[([ x])\]\s+(.*)$/)
    if (it && section) {
      closeItem()
      const tag = it[2].match(/`\[([^\]]+)\]`/)
      item = {
        done: it[1] === 'x',
        blocked: it[2].includes('🔴'),
        owner: tag ? tag[1] : null,
        title: plain(it[2].replace(/`\[[^\]]+\]`/, '').replace(/[🔴🟡✅⚠️]/g, '')),
        raw: it[2]
          .replace(/`\[[^\]]+\]`/, '')
          .replace(/[🔴🟡✅]/g, '')
          .trim(),
        detail: [],
      }
      continue
    }

    if (item && /^\s{4,}\S/.test(line)) {
      item.detail.push(line.trim())
      continue
    }
    if (item && line.trim() === '') continue
    if (item) closeItem()

    // טקסט חופשי בתוך סקשן. הקשר שאסור לאבד, כמו האזהרה המשפטית
    // בסעיף ו או הציון שההמלצות בסקשן 6 אסורות לשכתוב.
    // `---` הוא מפריד ויזואלי בין סעיפים ולא תוכן, ואם לא מסננים
    // אותו הוא נדבק לסוף ההערה כשלוש מקפים.
    if (
      section &&
      line.trim() !== '' &&
      !/^#/.test(line) &&
      !/^(-{3,}|\*{3,})\s*$/.test(line)
    )
      section.notes.push(line)
  }
  closeItem()

  return { sections: sections.filter((s) => s.items.length), updated }
}

const tasksRaw = read('TASKS.md')
const statusRaw = read('STATUS.md')
const tasks = parseTasks(stripGenerated(tasksRaw))

/** `[אני]` היה הכינוי שלי ב-MD. מנורמל כדי שלא יופיעו שני שמות לאותו אדם. */
const normalizeOwner = (o) => o.replace(/\bאני\b/g, 'קלוד').replace(/\s+/g, ' ').trim()

/**
 * בעלות: התג של הפריט גובר תמיד. תג הסקשן הוא נפילה אחורה בלבד.
 * 'לא משויך' נשאר קטגוריה אמיתית - עדיף להראות פער מלהמציא בעלים.
 */
const ownerOf = (section, item) => {
  if (item.owner) return normalizeOwner(item.owner)
  if (section.owners.length) return normalizeOwner(section.owners[0])
  return 'לא משויך'
}

// מעשיר כל פריט בבעלות, מצב ומחרוזת חיפוש, כדי שהסינון בדפדפן
// יהיה השוואת מחרוזות ולא עבודה.
for (const s of tasks.sections)
  for (const i of s.items) {
    i.ownerName = ownerOf(s, i)
    i.state = i.done ? 'done' : i.blocked ? 'blocked' : 'open'
    i.sectionTitle = s.title
    i.search = (i.title + ' ' + i.detail.join(' ') + ' ' + s.title + ' ' + i.ownerName).toLowerCase()
  }

const all = tasks.sections.flatMap((s) => s.items)
const open = all.filter((i) => !i.done)
const done = all.filter((i) => i.done)
const blocked = open.filter((i) => i.blocked)

const byOwner = new Map()
for (const i of open) {
  if (!byOwner.has(i.ownerName)) byOwner.set(i.ownerName, [])
  byOwner.get(i.ownerName).push(i)
}
const owners = [...byOwner.keys()].sort((a, b) => byOwner.get(b).length - byOwner.get(a).length)

/**
 * "החלטות" הן פריטים סגורים שנסגרו בהכרעה ולא בביצוע.
 * הזיהוי הוא לפי מילה בטקסט, כלומר היוריסטיקה. הספירה מוצגת בלשונית
 * בכוונה: אם היא נראית נמוכה מדי, זה סימן שהניסוח ב-MD השתנה.
 */
const decisions = done.filter((i) =>
  /הוכרע|התייתר|ירד מהרשימה|נדחה/.test(i.title + i.detail.join(' '))
)

const blockedByOwner = new Map()
for (const i of blocked) {
  if (!blockedByOwner.has(i.ownerName)) blockedByOwner.set(i.ownerName, [])
  blockedByOwner.get(i.ownerName).push(i)
}

const pct = (n, d) => (d ? Math.round((n / d) * 100) : 0)
const now = new Date().toLocaleString('he-IL', { dateStyle: 'short', timeStyle: 'short' })

// ────────────────────── בלוק התרשים בתוך TASKS.md ──────────────────────

/**
 * תווית בטוחה ל-Mermaid.
 * - מסירה תווים ששוברים את הפרסר. `<` ו-`>` נכללים: Mermaid מפרש
 *   תגיות HTML בתוך תוויות, ו-`<meta name=robots>` בטקסט של פריט
 *   היה נבלע.
 * - חותכת במשפט הראשון ולא באמצע מילה, כי הכותרות כאן הן משפט
 *   ואחריו נימוק שלם.
 */
const label = (t, max = 46) => {
  let c = t.replace(/["#()[\]`|<>{}]/g, '').replace(/\s+/g, ' ').trim()
  const cut = c.search(/\.\s|\s—\s/)
  if (cut > 3 && cut < max) c = c.slice(0, cut)
  if (c.length <= max) return c
  const sp = c.lastIndexOf(' ', max - 1)
  return c.slice(0, sp > 12 ? sp : max - 1) + '…'
}

const diagram = () => {
  const L = ['```mermaid', 'flowchart RL']
  let n = 0
  if (blockedByOwner.size === 0) {
    L.push('  none["אין פריטים חסומים"]')
  } else {
    for (const [owner, items] of blockedByOwner) {
      const oid = 'w' + n++
      L.push('  ' + oid + '(["' + label('על ' + owner) + '"]):::who')
      for (const i of items)
        L.push('  ' + oid + ' --> b' + n++ + '["' + label(i.title) + '"]:::stop')
    }
  }
  L.push('  classDef who fill:#3D3358,stroke:#3D3358,color:#F5EFE4')
  L.push('  classDef stop fill:#B3261E18,stroke:#B3261E,color:#201B1B')
  L.push('```', '', '```mermaid', 'pie showData', '  title פתוחים לפי בעלות')
  for (const o of owners) L.push('  "' + label(o, 20) + '" : ' + byOwner.get(o).length)
  L.push('```')
  return L.join('\n')
}

// ──────────────────────────── רינדור ────────────────────────────

/** האם ההדגשות במחרוזת סגורות. משמש כדי לא לשבור פסקה באמצע הדגשה. */
const balanced = (s) => (s.split('**').length - 1) % 2 === 0 && (s.split('*').length - 1) % 2 === 0

/**
 * פריט ב-TASKS.md הוא פסקה אחת שנשברת לשורות בעריכה, ולכן הדגשה
 * יכולה להיפתח בשורת הכותרת ולהיסגר בשורת המשך. אם מרנדרים כל שורה
 * בנפרד, ה-`**` נשאר פתוח ודולף למסך כטקסט — זה בדיוק מה שקרה
 * ב-"סקשן 2" וב-"סקשן 5".
 *
 * לכן מאחדים קודם לפסקאות: שורה פותחת פסקה חדשה רק אם היא מתחילה
 * באזהרה או בהדגשה, הקודמת נגמרה במשפט שלם, **וגם** ההדגשות בקודמת
 * כבר סגורות.
 */
const toParagraphs = (lines) => {
  const out = []
  for (const line of lines) {
    const prev = out[out.length - 1]
    if (prev === undefined) {
      out.push(line)
      continue
    }
    const opensNew =
      /^(⚠️|\*\*)/.test(line) && /[.!?:״”"'»)]$/.test(prev.trim()) && balanced(prev)
    if (opensNew) out.push(line)
    else out[out.length - 1] = prev + ' ' + line
  }
  return out
}

const itemHtml = (i) => {
  const paras = toParagraphs([i.raw].concat(i.detail))
  const rest = paras.slice(1)
  return (
    '<li class="task ' +
    i.state +
    '" data-owner="' +
    esc(i.ownerName) +
    '" data-state="' +
    i.state +
    '" data-q="' +
    esc(i.search) +
    '"><span class="dot" aria-hidden="true"></span><div class="body"><p class="title">' +
    inline(paras[0] || '') +
    '</p><div class="meta"><span class="who">' +
    esc(i.ownerName) +
    '</span>' +
    (i.state === 'blocked' ? '<span class="chip stop">חסום</span>' : '') +
    (i.state === 'done' ? '<span class="chip ok">סגור</span>' : '') +
    '</div>' +
    (rest.length
      ? '<div class="detail">' + rest.map((p) => '<p>' + inline(p) + '</p>').join('') + '</div>'
      : '') +
    '</div></li>'
  )
}

const sectionHtml = (s) => {
  const d = s.items.filter((i) => i.done).length
  const t = s.items.length
  const notes = s.notes.join('\n').trim()
  return `
  <section class="card sec">
    <header>
      <h2>${esc(s.title)}${s.blocked ? ' <span class="chip stop">חסום</span>' : ''}</h2>
      <div class="meter" role="img" aria-label="${d} מתוך ${t} בוצעו">
        <div class="fill" style="width:${pct(d, t)}%"></div>
      </div>
      <span class="count"><b class="shown">${t}</b>/${t}</span>
    </header>
    ${notes ? '<div class="note">' + mdToHtml(notes) + '</div>' : ''}
    <ul class="tasks">${s.items.map(itemHtml).join('')}</ul>
    <p class="empty">שום פריט בסעיף הזה לא עונה לסינון.</p>
  </section>`
}

const tile = (n, lbl, cls) =>
  '<div class="tile ' + (cls || '') + '"><b>' + n + '</b><span>' + lbl + '</span></div>'

const html = `<!doctype html>
<html lang="he" dir="rtl">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>תמונת מצב — ניקול בן מלך</title>
<meta name="claude:search" content="לוח מצב של פרויקט אתר. מראה כמה משימות חסומות, פתוחות ובוצעו, מי הבעלים של כל משימה, והתקדמות לפי סעיף, עם חיפוש וסינון לפי בעלות ומצב, ולשוניות למשימות, למה שחוסם, להחלטות שהוכרעו וליומן העבודה. נוצר אוטומטית מקובצי המשימות והסטטוס של הפרויקט. דומה ללוח קנבן מצומצם או לדוח סטטוס.">
<style>
  :root{
    color-scheme: light;
    --ground:#F5EFE4; --card:#FBF8F2; --ink:#201B1B; --soft:#6F5E52;
    --lav:#6B5B95; --lav-deep:#3D3358; --honey:#CDB18D;
    --ok:#2E7D59; --stop:#B3261E; --line:#201B1B14;
  }
  *{box-sizing:border-box}
  body{margin:0;background:var(--ground);color:var(--ink);
    font:16px/1.65 system-ui,"Segoe UI",sans-serif;
    padding:0 16px max(32px,env(safe-area-inset-bottom))}
  .wrap{max-width:1100px;margin:0 auto}

  .top{position:sticky;top:0;z-index:20;background:var(--ground);
    padding:max(14px,env(safe-area-inset-top)) 0 10px;
    border-bottom:1px solid var(--line);margin-bottom:18px}
  h1{font-size:clamp(22px,4.4vw,32px);margin:0;font-weight:600;letter-spacing:-.01em}
  .sub{color:var(--soft);margin:3px 0 12px;font-size:13.5px}

  .tiles{display:grid;gap:8px;grid-template-columns:repeat(4,1fr);margin-bottom:12px}
  .tile{background:var(--card);border:1px solid var(--line);border-radius:12px;
    padding:9px 12px;display:flex;flex-direction:column;gap:1px}
  .tile b{font-size:clamp(19px,3.4vw,25px);line-height:1.15;font-weight:600}
  .tile span{font-size:12px;color:var(--soft)}
  .tile.stop b{color:var(--stop)} .tile.ok b{color:var(--ok)}

  .controls{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
  input[type=search]{flex:1 1 200px;min-width:0;font:inherit;font-size:14.5px;
    padding:8px 12px;border-radius:10px;border:1px solid var(--line);
    background:var(--card);color:var(--ink)}
  input[type=search]:focus{outline:2px solid var(--lav);outline-offset:1px}
  .filters{display:flex;gap:5px;flex-wrap:wrap}
  button{font:inherit;font-size:13px;padding:6px 12px;border-radius:99px;cursor:pointer;
    border:1px solid var(--line);background:var(--card);color:var(--soft)}
  button[aria-pressed=true],button[aria-selected=true]{background:var(--lav-deep);
    color:var(--ground);border-color:var(--lav-deep)}
  .tabs{display:flex;gap:5px;margin-top:10px;flex-wrap:wrap}

  .card{background:var(--card);border:1px solid var(--line);border-radius:16px;
    padding:16px 18px;margin-bottom:14px}
  .card header{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px}
  h2{font-size:17.5px;margin:0;font-weight:600;flex:1 1 auto}
  .meter{flex:1 1 90px;max-width:220px;height:6px;border-radius:99px;
    background:#201B1B12;overflow:hidden}
  .fill{height:100%;background:var(--lav);border-radius:99px}
  .count{font-size:13px;color:var(--soft);font-variant-numeric:tabular-nums}

  .note{font-size:14px;color:var(--soft);border-inline-start:3px solid var(--honey);
    padding-inline-start:12px;margin:0 0 12px}
  .note p{margin:.4em 0}

  ul.tasks{list-style:none;margin:0;padding:0}
  .task{display:flex;gap:10px;padding:11px 0;border-top:1px solid var(--line)}
  .task:first-child{border-top:0}
  .dot{width:9px;height:9px;border-radius:99px;margin-top:9px;flex:none;background:var(--honey)}
  .task.done .dot{background:var(--ok)} .task.blocked .dot{background:var(--stop)}
  .body{min-width:0;flex:1}
  .title{margin:0;font-size:15.5px}
  .task.done .title{color:var(--soft)}
  .meta{display:flex;gap:6px;flex-wrap:wrap;margin-top:5px}
  .who{font-size:12px;padding:1px 9px;border-radius:99px;background:#6B5B9518;color:var(--lav)}
  .task.done .who{background:#2E7D5915;color:var(--ok)}
  .chip{font-size:11.5px;padding:1px 9px;border-radius:99px;font-weight:600}
  .chip.stop{background:var(--stop);color:#fff}
  .chip.ok{background:#2E7D5918;color:var(--ok)}
  .detail{margin-top:7px;font-size:14px;color:var(--soft)}
  .detail p{margin:.45em 0}
  .empty{display:none;color:var(--soft);font-size:14px;margin:4px 0 0}
  .sec.allhidden ul.tasks{display:none}
  .sec.allhidden .empty{display:block}
  .task[hidden]{display:none}

  code,.path{font-family:ui-monospace,"Cascadia Code",Consolas,monospace;font-size:.88em;
    background:#201B1B0d;border-radius:5px;padding:1px 5px}
  .path{color:var(--lav)}
  a{color:var(--lav)}
  del{opacity:.75}
  .none{color:var(--soft);font-size:14.5px}

  .md-h{margin:1.4em 0 .4em;font-weight:600;line-height:1.3}
  h3.md-h{font-size:19px;border-bottom:1px solid var(--line);padding-bottom:6px}
  h4.md-h{font-size:16px} h5.md-h{font-size:14.5px;color:var(--soft)}
  .tablewrap{overflow-x:auto;margin:.8em 0}
  table{border-collapse:collapse;width:100%;font-size:14px;min-width:420px}
  th,td{border:1px solid var(--line);padding:7px 10px;text-align:start;vertical-align:top}
  th{background:#201B1B08;font-weight:600}
  blockquote{margin:.8em 0;padding:2px 14px;border-inline-start:3px solid var(--lav);
    color:var(--soft);font-size:14.5px}
  pre.code{background:#201B1B0a;border-radius:10px;padding:12px 14px;overflow-x:auto;
    font-family:ui-monospace,Consolas,monospace;font-size:13px;line-height:1.5;
    direction:ltr;text-align:left;margin:.7em 0}
  hr{border:0;border-top:1px solid var(--line);margin:1.4em 0}

  .view[hidden]{display:none}
  footer{color:var(--soft);font-size:13px;padding:18px 2px 0;
    border-top:1px solid var(--line);margin-top:8px;overflow-wrap:anywhere}

  @media (max-width:620px){
    /* הכותרת הדביקה נמדדה ב-444px על מסך 844 — 53% מהמסך על כלום.
       במובייל היא פשוט נגללת החוצה, והסינונים הופכים לשורה אחת
       שנגללת לצדדים במקום לעטוף לשלוש שורות. */
    .top{position:static}
    /* ההסבר על "נגזר, אין כאן תוכן משלו" חוזר בפוטר, ובמובייל הוא
       שלוש שורות שדוחפות את התוכן מתחת לקיפול. */
    .sub{display:none}
    .tiles{grid-template-columns:repeat(4,1fr);gap:6px}
    .tile{padding:7px 8px}
    .tile span{font-size:11px}
    .filters,.tabs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;
      -webkit-overflow-scrolling:touch}
    .filters::-webkit-scrollbar,.tabs::-webkit-scrollbar{display:none}
    .filters button,.tabs button{flex:none}
    .card{padding:14px}
    table{min-width:320px;font-size:13px}
  }
</style>

<div class="wrap">
  <div class="top">
    <h1>תמונת מצב</h1>
    <p class="sub">
      נגזר מ-<code>TASKS.md</code> ו-<code>STATUS.md</code> ב-${esc(now)}${
  tasks.updated ? ' · עודכן ' + esc(tasks.updated) : ''
}.
      <strong>אין כאן תוכן משלו</strong> — כל תיקון נעשה ב-MD, ואז <code>npm run status</code>.
    </p>

    <div class="tiles">
      ${tile(blocked.length, 'חסומים', 'stop')}
      ${tile(open.length, 'פתוחים', '')}
      ${tile(done.length, 'בוצעו', 'ok')}
      ${tile(pct(done.length, all.length) + '%', 'התקדמות', '')}
    </div>

    <div class="controls">
      <input type="search" id="q" placeholder="חיפוש בכל המשימות והנימוקים…" aria-label="חיפוש">
      <div class="filters" id="owners" role="group" aria-label="סינון לפי בעלות">
        <button data-owner="" aria-pressed="true">הכל</button>
        ${owners
          .map(
            (o) =>
              '<button data-owner="' +
              esc(o) +
              '" aria-pressed="false">' +
              esc(o) +
              ' · ' +
              byOwner.get(o).length +
              '</button>'
          )
          .join('')}
      </div>
      <div class="filters" id="states" role="group" aria-label="סינון לפי מצב">
        <button data-state="" aria-pressed="true">הכל</button>
        <button data-state="blocked" aria-pressed="false">חסום</button>
        <button data-state="open" aria-pressed="false">פתוח</button>
        <button data-state="done" aria-pressed="false">סגור</button>
      </div>
    </div>

    <div class="tabs" role="tablist">
      <button role="tab" data-view="tasks" aria-selected="true">משימות · ${all.length}</button>
      <button role="tab" data-view="blocked" aria-selected="false">מה חוסם · ${
        blocked.length
      }</button>
      <button role="tab" data-view="decisions" aria-selected="false">החלטות · ${
        decisions.length
      }</button>
      <button role="tab" data-view="log" aria-selected="false">יומן וסטטוס</button>
    </div>
  </div>

  <div class="view" id="v-tasks">
    ${tasks.sections.map(sectionHtml).join('')}
  </div>

  <div class="view" id="v-blocked" hidden>
    <section class="card">
      <header><h2>מה חוסם, ועל מי</h2></header>
      ${
        blocked.length === 0
          ? '<p class="none">אין פריטים חסומים.</p>'
          : [...blockedByOwner.entries()]
              .map(
                ([owner, items]) =>
                  '<h3 class="md-h">על ' +
                  esc(owner) +
                  ' · ' +
                  items.length +
                  '</h3><ul class="tasks">' +
                  items.map(itemHtml).join('') +
                  '</ul>'
              )
              .join('')
      }
    </section>
  </div>

  <div class="view" id="v-decisions" hidden>
    <section class="card">
      <header><h2>מה שהוכרע, ולמה</h2></header>
      <div class="note"><p>פריטים שנסגרו <strong>בהכרעה ולא בביצוע</strong>. הזיהוי הוא
      לפי מילה בטקסט, כלומר היוריסטיקה — אם המספר כאן נראה נמוך מדי, הניסוח
      ב-<code>TASKS.md</code> השתנה והקוד צריך לדעת על זה.</p></div>
      <ul class="tasks">${decisions.map(itemHtml).join('')}</ul>
    </section>
  </div>

  <div class="view" id="v-log" hidden>
    <section class="card">${mdToHtml(statusRaw)}</section>
  </div>

  <footer>
    נגזר אוטומטית מ-<code>TASKS.md</code> ו-<code>STATUS.md</code>.
    לוח פומבי: <a href="${PUBLISHED_URL}" target="_blank" rel="noopener">${PUBLISHED_URL}</a>
    — מתעדכן רק בפרסום מחדש, לא בכל הרצה.
  </footer>
</div>

<script>
(function () {
  var q = document.getElementById('q')
  var state = { owner: '', state: '', text: '' }

  function press(group, attr, value) {
    var list = group.querySelectorAll('button')
    for (var i = 0; i < list.length; i++)
      list[i].setAttribute('aria-pressed', String((list[i].dataset[attr] || '') === value))
  }

  function match(t, useState) {
    return (
      (!state.owner || t.dataset.owner === state.owner) &&
      (!useState || !state.state || t.dataset.state === state.state) &&
      (!state.text || t.dataset.q.indexOf(state.text) !== -1)
    )
  }

  function apply() {
    var secs = document.querySelectorAll('.sec')
    for (var s = 0; s < secs.length; s++) {
      var items = secs[s].querySelectorAll('.task')
      var shown = 0
      for (var i = 0; i < items.length; i++) {
        var ok = match(items[i], true)
        items[i].hidden = !ok
        if (ok) shown++
      }
      secs[s].classList.toggle('allhidden', shown === 0)
      var c = secs[s].querySelector('.shown')
      if (c) c.textContent = String(shown)
    }
    // בשאר הלשוניות המצב כבר קבוע מראש, אז רק בעלות וחיפוש חלים
    var rest = document.querySelectorAll('.view:not(#v-tasks) .task')
    for (var r = 0; r < rest.length; r++) rest[r].hidden = !match(rest[r], false)
  }

  q.addEventListener('input', function () {
    state.text = q.value.trim().toLowerCase()
    apply()
  })

  var og = document.getElementById('owners')
  og.addEventListener('click', function (e) {
    var b = e.target.closest('button')
    if (!b) return
    state.owner = b.dataset.owner || ''
    press(og, 'owner', state.owner)
    apply()
  })

  var sg = document.getElementById('states')
  sg.addEventListener('click', function (e) {
    var b = e.target.closest('button')
    if (!b) return
    state.state = b.dataset.state || ''
    press(sg, 'state', state.state)
    apply()
  })

  var tabs = document.querySelectorAll('[role=tab]')
  var names = ['tasks', 'blocked', 'decisions', 'log']
  function show(name) {
    for (var i = 0; i < tabs.length; i++)
      tabs[i].setAttribute('aria-selected', String(tabs[i].dataset.view === name))
    var views = document.querySelectorAll('.view')
    for (var v = 0; v < views.length; v++) views[v].hidden = views[v].id !== 'v-' + name
  }
  for (var t = 0; t < tabs.length; t++)
    tabs[t].addEventListener('click', function (e) {
      var n = e.currentTarget.dataset.view
      show(n)
      if (location.hash !== '#' + n) history.replaceState(null, '', '#' + n)
    })
  var start = (location.hash || '').replace('#', '')
  show(names.indexOf(start) !== -1 ? start : 'tasks')
})()
</script>
`

writeFileSync(join(ROOT, 'status.html'), html, 'utf8')

// ─────────────── הזרקת בלוק התרשים חזרה ל-TASKS.md ───────────────

const genBlock = [
  MARK_A,
  '',
  '**תמונת מצב — ' +
    blocked.length +
    ' חסומים · ' +
    open.length +
    ' פתוחים · ' +
    done.length +
    ' בוצעו.**',
  'נגזר מהקובץ הזה ב-`npm run status`. הלוח המלא, עם חיפוש וסינון: `status.html`.',
  '',
  diagram(),
  '',
  MARK_B,
].join('\n')

if (tasksRaw) {
  const a = tasksRaw.indexOf(MARK_A)
  const b = tasksRaw.indexOf(MARK_B)
  let next
  if (a !== -1 && b !== -1 && b > a) {
    next = tasksRaw.slice(0, a) + genBlock + tasksRaw.slice(b + MARK_B.length)
  } else {
    // ראשון: אחרי הקו המפריד שסוגר את המקרא
    const sep = tasksRaw.indexOf('\n---\n')
    next =
      sep === -1
        ? genBlock + '\n\n' + tasksRaw
        : tasksRaw.slice(0, sep + 5) + '\n' + genBlock + '\n' + tasksRaw.slice(sep + 5)
  }
  if (next !== tasksRaw) {
    writeFileSync(join(ROOT, 'TASKS.md'), next, 'utf8')
    console.log('בלוק התרשים ב-TASKS.md עודכן')
  }
}

console.log('תמונת מצב נוצרה  ->  status.html')
console.log(
  '  ' + blocked.length + ' חסומים · ' + open.length + ' פתוחים · ' + done.length + ' בוצעו'
)
console.log('  ' + decisions.length + ' החלטות · ' + tasks.sections.length + ' סעיפים')
for (const o of owners) console.log('  על ' + o + ': ' + byOwner.get(o).length)
