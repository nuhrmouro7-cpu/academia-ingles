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
const FULL: [RegExp, string][] = [
  [/\bcan'?t\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/\bwon'?t\b/g, 'will not'], [/\b(do|does|did|is|are|was|were|has|have|had|would|could|should|must)n'?t\b/g, '$1 not'],
  [/\bi'?m\b/g, 'i am'], [/\b(you|we|they)'re\b/g, '$1 are'], [/\b(it|he|she|what|where|who|that|there|how)'s\b/g, '$1 is'],
  [/\b(i|you|we|they|he|she|it)'ll\b/g, '$1 will'], [/\b(i|you|we|they)'ve\b/g, '$1 have'], [/\bdont\b/g, 'do not'],
]
/** Quita mayúsculas, signos y contracciones: «I'm not tired.» = «i am not tired». */
export function normalize(t: string): string {
  let s = t.toLowerCase().replace(/[’‘`´]/g, "'").trim()
  for (const [r, v] of FULL) s = s.replace(r, v)
  return s.replace(/[^a-z0-9ñáéíóúü']+/g, ' ').trim()
}
export const matches = (given: string, answers: string[]) => !!normalize(given) && answers.some(a => normalize(a) === normalize(given))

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
