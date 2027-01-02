import { describe, expect, it } from 'vitest'
import { grade10, matches, normalize, polish, review, shuffle } from './util'
import { fresh, streak, validate } from './store'
import { programStatus } from './program'

describe('utilidades', () => {
  it('compara respuestas sin exigir signos ni forma larga o corta', () => {
    expect(matches("i'm not tired", ['I am not tired'])).toBe(true)
    expect(matches('I’ll call you!', ['I will call you'])).toBe(true)
    expect(matches("I can't sleep", ['I cannot sleep'])).toBe(true)
    expect(matches('I dont know', ['I do not know'])).toBe(true)
    expect(matches('', ['had'])).toBe(false)
    expect(matches('I am tired', ['I am not tired'])).toBe(false)
    expect(normalize('How are you?')).toBe('how are you')
  })
  it('nota sobre 10', () => { expect(grade10(3, 4)).toMatchObject({ score: 7.5, label: 'Bien' }); expect(grade10(0, 0).score).toBe(0); expect(grade10(5, 5).label).toBe('Perfecto') })
  it('baraja sin perder nada y siempre igual', () => { const a = [1, 2, 3, 4, 5]; expect(shuffle(a, 'x')).toEqual(shuffle(a, 'x')); expect([...shuffle(a, 'x')].sort()).toEqual(a) })
  it('repaso espaciado', () => { const d = new Date(2026, 0, 1); expect(review(undefined, 'good', d)).toEqual({ box: 1, due: '2026-01-02' }); expect(review({ box: 4 }, 'again', d)).toEqual({ box: 1, due: '2026-01-01' }) })
  it('racha: cuenta hasta ayer si hoy aún no hay actividad', () => { const t = new Date(2026, 0, 3); expect(streak({ '2026-01-01': 1, '2026-01-02': 1 }, t)).toBe(2); expect(streak({ '2026-01-01': 1 }, t)).toBe(0) })
  it('copia de seguridad: acepta la propia y rechaza otras', () => { expect(validate(fresh())).toEqual(fresh()); expect(validate({ v: 1 })).toBeNull(); expect(validate({ ...fresh(), exams: 'x' })!.exams).toEqual([]) })
  it('programa: ritmo y retraso', () => {
    const p = { createdAt: new Date(2026, 0, 5).toISOString(), why: '', goal: '', days: ['L', 'X', 'V'] as ('L' | 'X' | 'V')[], minutes: 30, slot: '', focus: [], worry: '', ifSkip: '' }
    const s = programStatus(p, {}, 40, new Date(2026, 0, 20)); expect(s).toMatchObject({ perWeek: 4, weeks: 2, diff: -8, weeksLeft: 10 })
  })
})

describe('apóstrofos, comas y mayúsculas no restan', () => {
  it.each([
    ['im learning english', 'I am learning English'], ['i m learning english', "I'm learning English"], ['Ill call you', 'I will call you'], ['ive never been to rome', "I've never been to Rome"],
    ['its raining', 'It is raining'], ['lets go', "Let's go"], ['I dont know', 'I do not know'], ['i don t know', "I don't know"], ['were late', "We're late"], ['cant', 'cannot'], ['sorry im late', "Sorry, I'm late."],
    ['where were you', 'Where were you?'], ['hes gone', "He's gone"], ['he has gone', "He's gone"], ['id love to', "I'd love to"], ['however', 'However,'],
  ])('«%s» vale por «%s»', (given, answer) => { expect(matches(given, [answer])).toBe(true) })
  it('pero los errores de verdad siguen contando', () => {
    for (const [g, a] of [['I learning English', 'I am learning English'], ['I call you', 'I will call you'], ['he is ill', 'he is well'], ['I no know', 'I do not know'], ['Where was you', 'Where were you?'], [',', 'had']]) expect(matches(g, [a]), g).toBe(false)
  })
  it('aconseja la forma más profesional sin quitar puntos', () => {
    expect(polish('im tired', ['I am tired'])).toContain("**I'm**, no «im»")
    expect(polish('Ill call you', ['I will call you'])).toContain("**I'll**")
    expect(polish("I'm tired", ['I am tired'])).toBe('')
    expect(polish('I am tired', ['I am tired'])).toBe('')
    expect(polish('He is ill', ['He is ill'])).toBe('')
    expect(polish('i am tired', ['I am tired'])).toContain('mayúscula')
    expect(polish('this is it', ['This is it'])).toBe('')
    expect(polish('im hungry', ['I am tired'])).toBe('')
  })
})
