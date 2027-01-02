import { describe, expect, it } from 'vitest'
import { ALL_QUESTIONS, LESSONS, LEVELS, ROUTE, UNITS, WORDS } from './course'
import { TALKS } from './extra'
import { TOP, VERBS } from './verbs'
import { EXPLICA, whyOf } from './explica'
import { EX_TALKS } from './explica-charlas'
import { matches } from '../lib/util'

describe('contenido del curso', () => {
  it('va de A2 a B2 y todas las lecciones están en un tema de su nivel, una sola vez', () => {
    expect(LEVELS.map(l => l.id)).toEqual(['A2', 'B1', 'B2'])
    expect([...ROUTE].sort()).toEqual(LESSONS.map(l => l.id).sort())
    expect(new Set(ROUTE).size).toBe(ROUTE.length)
    for (const u of UNITS) for (const id of u.lessons) expect(LESSONS.find(l => l.id === id)!.level, id).toBe(u.level)
  })
  it.each(LESSONS.map(l => [l.id, l] as const))('%s está completa', (_, l) => {
    expect(l.explain.length).toBeGreaterThanOrEqual(4)
    expect(l.phrases.length).toBe(5)
    expect(l.dialog.length).toBe(4)
    expect(l.questions.length).toBeGreaterThanOrEqual(4)
    expect(l.words.length).toBeGreaterThanOrEqual(6)
    for (const t of l.explain) expect(t.split('**').length % 2, t).toBe(1)
    for (const o of l.order) { const w = o.split(' '); expect(w.length).toBeGreaterThan(2); }
    for (const g of l.gaps) { expect(g[0].split('___').length, g[0]).toBe(2); expect(new Set(g.slice(1)).size).toBe(3) }
  })
  it('las preguntas tienen respuestas válidas y opciones distintas', () => {
    for (const q of ALL_QUESTIONS) {
      if (q.kind === 'c') { expect(q.options).toHaveLength(3); expect(new Set(q.options).size, q.prompt).toBe(3) }
      else expect(matches(q.answers[0], q.answers), q.prompt).toBe(true)
    }
  })
  it('cada turno de conversación tiene una única respuesta buena', () => { for (const t of TALKS) for (const x of t.turns) expect(x.options.filter(o => o[1]), x.them).toHaveLength(1) })
  it('verbos y palabras sin huecos ni repetidos', () => {
    for (const v of VERBS) { expect(v).toHaveLength(4); expect(v.every(Boolean)).toBe(true) }
    for (const t of TOP) expect(VERBS.some(v => v[0] === t), t).toBe(true)
    expect(new Set(WORDS.map(w => w.id)).size).toBe(WORDS.length)
  })
  it('cada respuesta tiene su explicación: la buena y cada opción mala', () => {
    const clear = (s: string | undefined, at: string) => { expect(s, at).toBeTruthy(); expect(s!.length, at).toBeGreaterThan(20); expect(s!.split('**').length % 2, at + ': ' + s).toBe(1) }
    expect(Object.keys(EXPLICA).sort()).toEqual(LESSONS.map(l => l.id).sort())
    for (const l of LESSONS) {
      const e = EXPLICA[l.id]
      expect([e.q.length, e.g.length, e.o.length], l.id).toEqual([l.questions.length, l.gaps.length, l.order.length])
      for (const t of [...e.g, ...e.o]) clear(t, l.id)
    }
    for (const q of ALL_QUESTIONS) {
      expect(EXPLICA[q.lesson].q[Number(q.id.split('-').at(-1))], q.id).toHaveLength(q.kind === 'c' ? 3 : 1)
      const e = whyOf(q); clear(e.why, q.id); for (const o of e.others) clear(o.why, q.id + ' ' + o.option)
    }
    for (const t of TALKS) t.turns.forEach((x, i) => { expect(EX_TALKS[t.id][i], t.id + i).toHaveLength(x.options.length); for (const s of EX_TALKS[t.id][i]) clear(s, t.id + i) })
  })
})
