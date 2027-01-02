import { useEffect, useRef, useState } from 'react'
import type { Lesson, Pair, Question } from '../data/types'
import { matches, polish, shuffle } from '../lib/util'
import { canSpeak, speak, stopSpeech } from './Speech'
import { Explain } from './Explain'
import { Icon } from './Icon'
import { Rich } from './ui'
import { EXPLICA, whyOf } from '../data/explica'
import { dictationWhy } from '../lib/porque'

/* ---------- Preguntas ---------- */
export const isRight = (q: Question, given: string) => q.kind === 'c' ? given === q.answers[0] : matches(given, q.answers)

/** La explicación completa de una pregunta ya contestada (o saltada). */
export function Answered({ q, given }: { q: Question; given?: string }) {
  const e = whyOf(q)
  const ok = given !== undefined && isRight(q, given)
  const also = q.kind === 'w' ? q.answers.filter((a, i) => !matches(a, q.answers.slice(0, i)) && !(given && matches(given, [a]))).filter(a => a !== q.answers[0]) : []
  return <Explain ok={ok} skipped={given === undefined} right={q.answers[0]} also={also} tip={q.kind === 'w' && ok ? polish(given, q.answers) : ''} why={e.why} picked={given} others={e.others} />
}

/** `exam`: se puede cambiar la respuesta y no se dice nada hasta el final. Una respuesta vacía la borra. */
export function QuestionView({ q, index, given, onAnswer, exam = false, onEnter }: { q: Question; index?: number; given?: string; onAnswer: (g: string) => void; exam?: boolean; onEnter?: () => void }) {
  const [text, setText] = useState(given ?? '')
  const locked = !exam && given !== undefined
  return (
    <div className="stack" style={{ gap: 10 }}>
      <div style={{ fontWeight: 650 }}>{index !== undefined && `${index + 1}. `}{q.prompt}</div>
      {q.kind === 'c' ? shuffle(q.options, q.id).map((o, i) => (
        <button key={o} className={'option' + (locked ? o === q.answers[0] ? ' right' : o === given ? ' wrong' : '' : o === given ? ' sel' : '')} disabled={locked} aria-pressed={given === o} onClick={() => onAnswer(o)}>
          <span className="badge">{'ABC'[i]}</span><span>{o}</span>
        </button>
      )) : (
        <form className="row" onSubmit={e => { e.preventDefault(); if (exam) onEnter?.(); else if (text.trim()) onAnswer(text.trim()) }}>
          <input style={{ flex: 1, minWidth: 160 }} value={text} disabled={locked} onChange={e => { setText(e.target.value); if (exam) onAnswer(e.target.value.trim()) }} placeholder="Escribe en inglés…" aria-label="Tu respuesta" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
          {!locked && !exam && <button className="btn" disabled={!text.trim()}>Responder</button>}
        </form>
      )}
      {locked && <Answered q={q} given={given} />}
    </div>
  )
}

/* ---------- Ejercicios ---------- */
function Done({ hits, total, onAgain }: { hits: number; total: number; onAgain: () => void }) {
  return <div className={'callout ' + (hits >= total * .7 ? 'ok' : 'warn')} role="status"><div className="row between"><span><b>{hits} de {total}.</b> {hits === total ? '¡Impecable!' : hits >= total * .7 ? '¡Muy bien! Casi lo tienes.' : 'Dale otra vuelta, a la segunda sale mejor.'}</span><button className="btn sm" onClick={onAgain}><Icon name="replay" /> Repetir</button></div></div>
}

/** Hueco: elegir la palabra que falta. */
export function Gaps({ items, lesson }: { items: Lesson['gaps']; lesson: string }) {
  const [ans, setAns] = useState<Record<number, string>>({})
  const hits = items.filter((g, i) => ans[i] === g[1]).length
  return <div className="stack" style={{ gap: 18 }}>
    {items.map((g, i) => {
      const [a, b] = g[0].split('___')
      const got = ans[i]
      return <div key={i} className="stack" style={{ gap: 8 }}>
        <div style={{ fontSize: '1.120rem' }} lang="en">{a}<span className="gap-in">{got ?? '\u00a0'}</span>{b}</div>
        <div className="row">{shuffle(g.slice(1), g[0]).map(o => <button key={o} disabled={!!got} className={'word' + (got ? o === g[1] ? ' ok' : o === got ? ' bad' : '' : '')} onClick={() => setAns(x => ({ ...x, [i]: o }))}>{o}</button>)}</div>
        {got && <Explain ok={got === g[1]} right={g[1]} why={EXPLICA[lesson].g[i]} />}
      </div>
    })}
    {Object.keys(ans).length === items.length && <Done hits={hits} total={items.length} onAgain={() => setAns({})} />}
  </div>
}

/** Ordenar palabras para formar la frase. */
export function Order({ items, lesson }: { items: string[]; lesson: string }) {
  const [n, setN] = useState(0)
  const [used, setUsed] = useState<number[]>([])
  const [checked, setChecked] = useState(false)
  const [hits, setHits] = useState(0)
  if (n >= items.length) return <Done hits={hits} total={items.length} onAgain={() => { setN(0); setHits(0); setUsed([]); setChecked(false) }} />
  const target = items[n].split(' ')
  let words = shuffle(target, items[n])
  if (words.join(' ') === items[n]) words = [...words.slice(1), words[0]]
  const built = used.map(i => words[i]).join(' ')
  const ok = built === items[n]
  return <div className="stack">
    <div className="small muted">Frase {n + 1} de {items.length}. Toca las palabras en orden; toca una colocada para quitarla.</div>
    <div className="slot" lang="en" aria-label="Tu frase">{used.map((i, k) => <button key={i} className={'word' + (checked ? ok ? ' ok' : ' bad' : ' sel')} disabled={checked} onClick={() => setUsed(u => u.filter((_, x) => x !== k))}>{words[i]}</button>)}</div>
    <div className="row" lang="en">{words.map((x, i) => !used.includes(i) && <button key={i} className="word" onClick={() => setUsed(u => [...u, i])}>{x}</button>)}</div>
    {checked && <Explain ok={ok} right={items[n]} why={EXPLICA[lesson].o[n]} />}
    <div>{!checked ? <button className="btn primary" disabled={used.length < words.length} onClick={() => { setChecked(true); if (ok) setHits(h => h + 1); speak(items[n]) }}>Comprobar</button>
      : <button className="btn primary" onClick={() => { setN(n + 1); setUsed([]); setChecked(false) }}>{n + 1 < items.length ? 'Siguiente frase' : 'Ver resultado'}</button>}</div>
  </div>
}

/** Emparejar inglés y español. */
export function Match({ pairs, seed }: { pairs: Pair[]; seed: string }) {
  const [round, setRound] = useState(0)
  const [sel, setSel] = useState<string | null>(null)
  const [done, setDone] = useState<string[]>([])
  const [bad, setBad] = useState<string | null>(null)
  const [fails, setFails] = useState<string[]>([])
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const list = pairs.slice(0, 6)
  const tryIt = (en: string) => {
    if (!sel) return
    const es = list.find(p => p[0] === en)![1]
    setMsg(en === sel ? { ok: true, text: `¡Eso es! **${en}** significa «${es}».` } : { ok: false, text: `No. «${es}» se dice **${en}**. Busca otro significado para **${sel}**.` })
    if (en === sel) { setDone(d => [...d, en]); setSel(null) }
    else { setBad(en); setFails(f => f.includes(sel) ? f : [...f, sel]); clearTimeout(timer.current); timer.current = setTimeout(() => setBad(null), 600) }
  }
  return <div className="stack">
    <div className="small muted">Toca una palabra en inglés y luego su significado.</div>
    <div className="match">
      <div lang="en">{shuffle(list, seed + round).map(([en]) => <button key={en} className={'word' + (done.includes(en) ? ' ok' : sel === en ? ' sel' : '')} disabled={done.includes(en)} aria-pressed={sel === en} onClick={() => { setSel(en); speak(en) }}>{en}</button>)}</div>
      <div>{shuffle(list, seed + round + 'es').map(([en, es]) => <button key={en} className={'word' + (done.includes(en) ? ' ok' : bad === en ? ' bad' : '')} disabled={done.includes(en)} onClick={() => tryIt(en)}>{es}</button>)}</div>
    </div>
    {msg && <p className={'callout ' + (msg.ok ? 'ok' : 'danger')} role="status" style={{ margin: 0 }}><Rich text={msg.text} /></p>}
    {done.length === list.length && <Done hits={list.length - fails.length} total={list.length} onAgain={() => { setRound(r => r + 1); setDone([]); setFails([]); setSel(null); setMsg(null) }} />}
  </div>
}

/** Dictado: escuchar y escribir. */
export function Dictation({ items }: { items: Pair[] }) {
  const [n, setN] = useState(0)
  const [text, setText] = useState('')
  const [checked, setChecked] = useState(false)
  const [hits, setHits] = useState(0)
  useEffect(() => () => stopSpeech(), [])
  if (!canSpeak) return <p className="muted">Este navegador no puede leer en voz alta. Prueba con Chrome, Edge o Safari.</p>
  if (n >= items.length) return <Done hits={hits} total={items.length} onAgain={() => { setN(0); setHits(0); setText(''); setChecked(false) }} />
  const [en, es] = items[n]
  const ok = matches(text, [en])
  return <form className="stack" onSubmit={e => { e.preventDefault(); if (!checked && text.trim()) { setChecked(true); if (ok) setHits(h => h + 1) } }}>
    <div className="small muted">Audio {n + 1} de {items.length}. Escucha y escribe lo que oyes. Las mayúsculas, las comas y los apóstrofos no cuentan.</div>
    <div className="row"><button type="button" className="btn primary" onClick={() => speak(en)}><Icon name="sound" /> Escuchar</button><button type="button" className="btn" onClick={() => speak(en, { slow: true })}>Más despacio</button></div>
    <input value={text} disabled={checked} onChange={e => setText(e.target.value)} placeholder="Escribe lo que oyes…" aria-label="Lo que oyes" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
    {checked && <Explain ok={ok} right={en} tip={ok ? polish(text, [en]) : ''} why={`Significa «${es}». ${dictationWhy(en, text)}`} />}
    <div className="row">{!checked ? <><button className="btn" disabled={!text.trim()}>Comprobar</button><button type="button" className="btn ghost" onClick={() => setChecked(true)}>No lo pillo, enséñamela</button></>
      : <button type="button" className="btn primary" onClick={() => { setN(n + 1); setText(''); setChecked(false) }}>{n + 1 < items.length ? 'Siguiente audio' : 'Ver resultado'}</button>}</div>
  </form>
}
