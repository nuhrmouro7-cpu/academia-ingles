export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x }
export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
export function hash(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}
export const pick = <T,>(list: readonly T[], seed: string): T => list[hash(seed) % list.length]
/** Baraja siempre igual para la misma semilla (no cambia al volver a pintar). */
export function shuffle<T>(list: readonly T[], seed: string): T[] {
  let s = hash(seed) || 1
  const rnd = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296 }
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

/* ---------- Comparar respuestas en inglés ---------- */
/** Formas cortas, buscadas sin apóstrofo: forma bien escrita y lo que puede significar. */
const SHORT = new Map<string, { nice: string; full: string[] }>()
const short = (nice: string, ...full: string[]) => SHORT.set(nice.toLowerCase().replace("'", ''), { nice, full: full.map(f => f.toLowerCase()) })
short("I'm", 'i am'); short("let's", 'let us'); short("can't", 'can not'); short("won't", 'will not')
for (const p of ['do', 'does', 'did', 'is', 'are', 'was', 'were', 'has', 'have', 'had', 'would', 'could', 'should', 'must', 'might', 'need']) short(`${p}n't`, `${p} not`)
for (const p of ['you', 'we', 'they']) short(`${p}'re`, `${p} are`)
for (const p of ['I', 'you', 'we', 'they']) short(`${p}'ve`, `${p} have`)
for (const p of ['I', 'you', 'we', 'they', 'he', 'she', 'it', 'that', 'there']) { short(`${p}'ll`, `${p} will`); short(`${p}'d`, `${p} would`, `${p} had`) }
for (const p of ['it', 'he', 'she', 'what', 'where', 'who', 'that', 'there', 'how', 'here', 'when']) short(`${p}'s`, `${p} is`, `${p} has`)
/** Sin apóstrofo también son otra palabra (ill = enfermo, were = eran): valen las dos lecturas. */
const TWO = new Set(['ill', 'were', 'well', 'its', 'id', 'hell', 'shell', 'wed', 'shed', 'lets'])

export interface Reading { text: string; /** Formas cortas que se han escrito sin apóstrofo, ya corregidas. */ fixes: string[] }
/** Todas las formas de entender un texto. No cuentan mayúsculas, comas, puntos ni apóstrofos: «im», «I'm» e «I am» son lo mismo. */
export function readings(t: string): Reading[] {
  const words = t.toLowerCase().replace(/[’‘`´]/g, "'").replace(/\bcannot\b/g, 'can not')
    .replace(/\b(i|you|we|they|he|she|it)\s*'?\s+(m|re|ll|ve)\b/g, "$1'$2").replace(/\b(\w+n)\s*'?\s+t\b/g, "$1't")
    .split(/[^a-z0-9ñáéíóúü']+/).filter(w => w.replace(/'/g, ''))
  let out: Reading[] = [{ text: '', fixes: [] }]
  for (const w of words) {
    const key = w.replace(/'/g, ''), s = SHORT.get(key), apos = w.replace(/^'|'$/g, '').includes("'")
    const opts: Reading[] = s ? [...(!apos && TWO.has(key) ? [{ text: key, fixes: [] }] : []), ...s.full.map(f => ({ text: f, fixes: apos ? [] : [s.nice] }))] : [{ text: key, fixes: [] }]
    out = out.flatMap(r => opts.map(o => ({ text: (r.text + ' ' + o.text).trim(), fixes: [...r.fixes, ...o.fixes] }))).slice(0, 64)
  }
  return out
}
/** La lectura principal: «I'm not tired.» = «i am not tired». */
export const normalize = (t: string) => readings(t)[0].text
const reading = (given: string, answers: string[]) => {
  const ok = new Set(answers.flatMap(a => readings(a).map(r => r.text)))
  return readings(given).find(r => r.text && ok.has(r.text))
}
export const matches = (given: string, answers: string[]) => !!reading(given, answers)

/** Consejo para una respuesta que ya es correcta pero se puede escribir mejor. */
export function polish(given: string, answers: string[]): string {
  const r = reading(given, answers)
  if (!r) return ''
  const tips: string[] = []
  const fixes = [...new Set(r.fixes)]
  if (fixes.length) tips.push(`Te la doy por buena, pero queda más correcto y profesional con apóstrofo: ${fixes.map(f => `**${f}**, no «${f.replace("'", '').toLowerCase()}»`).join('; ')}.`)
  if (/(^|[\s"«])i(?=$|[\s'’‘`´,.!?]|m\b|ve\b)/.test(given)) tips.push(`«Yo» en inglés se escribe siempre con mayúscula: **${fixes.find(f => f.startsWith('I')) ?? 'I'}**.`)
  return tips.join(' ')
}

/* ---------- Nota sobre 10 ---------- */
export type Tone = 'ok' | 'amber' | 'bad'
export interface Grade { score: number; label: string; emoji: string; tone: Tone; advice: string; passed: boolean }
export function grade10(correct: number, total: number): Grade {
  const score = total > 0 ? Math.round((correct / total) * 100) / 10 : 0
  if (score >= 9.5) return { score, label: 'Perfecto', emoji: '🏆', tone: 'ok', passed: true, advice: 'Lo dominas. Sigue con lo siguiente.' }
  if (score >= 8.5) return { score, label: 'Muy bien', emoji: '🌟', tone: 'ok', passed: true, advice: 'Casi perfecto. Mira el fallo y sigue.' }
  if (score >= 6.5) return { score, label: 'Bien', emoji: '👍', tone: 'ok', passed: true, advice: 'Lo has entendido. Repasa los fallos de abajo para que no se te escapen.' }
  if (score >= 5) return { score, label: 'Regular', emoji: '😐', tone: 'amber', passed: true, advice: 'Aprobado justo. Relee lo que has fallado y repítelo mañana.' }
  if (score >= 3) return { score, label: 'Mal', emoji: '😕', tone: 'bad', passed: false, advice: 'Todavía no está asentado. Vuelve a la lección, fíjate en los fallos y repítelo.' }
  return { score, label: 'Fatal', emoji: '😬', tone: 'bad', passed: false, advice: 'No pasa nada: así se aprende. Haz la lección con calma y vuelve a probar.' }
}
export const fmtScore = (s: number) => (Number.isInteger(s) ? String(s) : s.toFixed(1).replace('.', ','))

/* ---------- Repaso espaciado ---------- */
export const INTERVALS = [0, 1, 3, 7, 16, 35]
export function review(card: { box: number } | undefined, g: 'again' | 'hard' | 'good', today = new Date()) {
  const b = card?.box ?? 0
  const box = g === 'again' ? 1 : g === 'hard' ? Math.max(1, b) : Math.min(5, b + 1)
  return { box, due: dayKey(addDays(today, g === 'again' ? 0 : INTERVALS[box])) }
}
