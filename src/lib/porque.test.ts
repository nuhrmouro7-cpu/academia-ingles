import { describe, expect, it } from 'vitest'
import { VERBS } from '../data/verbs'
import { dictationWhy, shortForms, verbWhy } from './porque'

const verb = (v: string) => VERBS.find(x => x[0] === v)!
describe('explicaciones según lo que se escribe', () => {
  it('dictado: dice qué falta y qué sobra', () => {
    expect(dictationWhy('I was at home last night.', 'I was home last night')).toContain('Te ha faltado: **at**')
    expect(dictationWhy('I want to help.', 'I want help you')).toMatch(/faltado: \*\*to\*\*.*no está: \*\*you\*\*/)
    expect(dictationWhy('The film was great.', 'the film was great')).toContain('pillado entera')
    expect(dictationWhy('The film was great.', '')).toContain('Escúchala otra vez')
  })
  it('formas cortas', () => {
    expect(shortForms("I'm sorry, I didn't catch that.")).toEqual([["I'm", 'I am'], ["didn't", 'did not']])
    expect(shortForms("She's a friend of Ana's.")).toEqual([])
    expect(shortForms("We can't and won't.")).toEqual([["can't", 'cannot'], ["won't", 'will not']])
  })
  it('verbos: explica el fallo concreto', () => {
    expect(verbWhy(verb('go'), 'goed', 'gone').fix).toContain('irregular')
    expect(verbWhy(verb('go'), 'goed', 'gone').fix).not.toContain('participio has')
    expect(verbWhy(verb('go'), 'gone', 'went').fix).toContain('al revés')
    expect(verbWhy(verb('buy'), 'bought', '').fix).toContain('en blanco')
    expect(verbWhy(verb('be'), 'were', 'been').fix).toBe('')
    expect(verbWhy(verb('cut'), 'cut', 'cut').why).toContain('no cambia')
    expect(verbWhy(verb('come'), 'came', 'come').why).toContain('vuelve a ser **come**')
  })
})
