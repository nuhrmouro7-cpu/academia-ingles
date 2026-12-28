import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

/** Charla guiada: una pregunta cada vez, con botones rápidos o texto libre. */
export interface Step { id: string; ask: string | ((a: Record<string, string[]>) => string); chips?: string[]; multi?: string[]; text?: string; optional?: boolean; ack?: (v: string[]) => string | undefined }

export function Talk({ steps, onDone, bye }: { steps: Step[]; onDone: (a: Record<string, string[]>) => void; bye: string }) {
  const say = (s: Step, a: Record<string, string[]>) => typeof s.ask === 'string' ? s.ask : s.ask(a)
  const [i, setI] = useState(0)
  const [a, setA] = useState<Record<string, string[]>>({})
  const [log, setLog] = useState<{ me?: boolean; t: string }[]>([{ t: say(steps[0], {}) }])
  const [draft, setDraft] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' }) }, [log])
  const s = steps[i] as Step | undefined
  const send = (v: string[]) => {
    if (!s) return
    const next = { ...a, [s.id]: v }
    const out = [{ me: true, t: v.join(', ') || 'Prefiero no contestar' }] as typeof log
    const ack = s.ack?.(v); if (ack) out.push({ t: ack })
    out.push({ t: i + 1 < steps.length ? say(steps[i + 1], next) : bye })
    setA(next); setLog(l => [...l, ...out]); setI(i + 1); setDraft(''); setPicked([])
    if (i + 1 >= steps.length) onDone(next)
  }
  return <div className="card talk">
    <div className="talk-log" ref={box} aria-live="polite">{log.map((m, k) => <div key={k} className={'bubble ' + (m.me ? 'me' : 'bot')}>{m.t}</div>)}</div>
    {s && <div className="stack">
      {s.chips && <div className="row">{s.chips.map(c => <button key={c} className="chip" onClick={() => s.text ? setDraft(c) : send([c])}>{c}</button>)}</div>}
      {s.multi && <><div className="row">{s.multi.map(c => <button key={c} className="chip" aria-pressed={picked.includes(c)} onClick={() => setPicked(p => p.includes(c) ? p.filter(x => x !== c) : [...p, c])}>{c}</button>)}</div>
        <div><button className="btn primary" disabled={!picked.length} onClick={() => send(s.multi!.filter(x => picked.includes(x)))}>Listo</button></div></>}
      {s.text && <form className="row" onSubmit={e => { e.preventDefault(); if (draft.trim()) send([draft.trim()]) }}>
        <input style={{ flex: 1, minWidth: 150 }} maxLength={280} placeholder={s.text} value={draft} onChange={e => setDraft(e.target.value)} aria-label="Tu respuesta" />
        <button className="btn primary" disabled={!draft.trim()}><Icon name="play" /> Enviar</button>
        {s.optional && <button type="button" className="btn ghost" onClick={() => send([])}>Saltar</button>}
      </form>}
      <div className="xs muted">Pregunta {i + 1} de {steps.length}. Se guarda solo en este navegador.</div>
    </div>}
  </div>
}
