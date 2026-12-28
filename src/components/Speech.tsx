import { useEffect, useState } from 'react'
import { Icon } from './Icon'
import { getState } from '../lib/store'

/** Voz inglesa del propio dispositivo: gratis y sin servicios externos. */
const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined
export const canSpeak = !!synth
let token = 0

export function speak(text: string, opts: { slow?: boolean; onEnd?: () => void } = {}) {
  if (!synth) { opts.onEnd?.(); return }
  const me = ++token
  synth.cancel()
  const { accent, rate } = getState()
  const u = new SpeechSynthesisUtterance(text)
  const vs = synth.getVoices()
  const v = vs.find(x => x.lang.replace('_', '-') === accent) ?? vs.find(x => x.lang.startsWith('en'))
  u.lang = accent
  if (v) u.voice = v
  u.rate = opts.slow ? 0.6 : rate
  u.onend = u.onerror = () => { if (me === token) opts.onEnd?.() }
  synth.speak(u)
}
export const stopSpeech = () => { token++; synth?.cancel() }

export function Say({ text, label }: { text: string; label?: string }) {
  const [on, setOn] = useState(false)
  useEffect(() => () => stopSpeech(), [text])
  if (!canSpeak) return <span />
  return <button className="say" aria-pressed={on} aria-label={label ?? 'Escuchar: ' + text} onClick={() => { if (on) { stopSpeech(); setOn(false) } else { setOn(true); speak(text, { onEnd: () => setOn(false) }) } }}><Icon name="sound" /></button>
}
export function Phrase({ en, es }: { en: string; es: string }) {
  return <div className="phrase"><Say text={en} /><div><b lang="en">{en}</b><div className="small muted">{es}</div></div></div>
}
