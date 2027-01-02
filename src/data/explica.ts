import type { Question } from './types'
import { EX_A2 } from './explica-a2'
import { EX_B1 } from './explica-b1'
import { EX_B2 } from './explica-b2'

export interface Explica {
  /** Una por pregunta: [por qué es la correcta, por qué no la 2.ª opción, por qué no la 3.ª] */
  q: [string, ...string[]][]
  /** Una por hueco. */
  g: string[]
  /** Una por frase para ordenar. */
  o: string[]
}
export const EXPLICA: Record<string, Explica> = { ...EX_A2, ...EX_B1, ...EX_B2 }

export interface Why { why: string; others: { option: string; why: string }[] }

/** El id de cada pregunta es «lección-número». */
export function whyOf(q: Question): Why {
  const [why, ...no] = EXPLICA[q.lesson].q[Number(q.id.slice(q.lesson.length + 1))]
  return { why, others: q.options.slice(1).map((option, i) => ({ option, why: no[i] })) }
}
/** Lo mismo, para el resumen de fallos que acompaña a la nota. */
export function missWhy(q: Question, given: string | undefined) {
  const e = whyOf(q)
  return { why: e.why, whyNot: e.others.find(o => o.option === given)?.why }
}
