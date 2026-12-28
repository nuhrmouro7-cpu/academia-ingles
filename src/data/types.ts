export type Level = 'A2' | 'B1' | 'B2'

/** c: elegir una opción (la correcta va primera; se barajan al mostrarse) · w: escribir la respuesta */
export interface Question {
  id: string
  kind: 'c' | 'w'
  prompt: string
  options: string[]
  answers: string[]
  why: string
  lesson: string
  level: Level
}
export type RawQ = { kind: 'c'; prompt: string; right: string; wrong: string[]; why: string } | { kind: 'w'; prompt: string; answers: string[]; why: string }

export const c = (prompt: string, right: string, wrong: string[], why: string): RawQ => ({ kind: 'c', prompt, right, wrong, why })
export const w = (prompt: string, answers: string[], why: string): RawQ => ({ kind: 'w', prompt, answers, why })

export type Pair = [en: string, es: string]

export interface RawLesson {
  id: string
  title: string
  minutes: number
  goal: string
  /** Lección de confianza (perder la vergüenza, desbloquearse) intercalada en el tema. */
  confidence?: boolean
  explain: string[]
  phrases: Pair[]
  dialog: [who: string, en: string, es: string][]
  /** Frases para ordenar. */
  order: string[]
  /** Hueco ___ · primera opción = correcta. */
  gaps: [sentence: string, ...options: string[]][]
  mistakes: [wrong: string, right: string, why: string][]
  summary: string[]
  words: Pair[]
  questions: RawQ[]
}
export interface Lesson extends Omit<RawLesson, 'questions'> { level: Level; questions: Question[] }
export interface Unit { id: string; level: Level; title: string; goal: string; lessons: string[] }
