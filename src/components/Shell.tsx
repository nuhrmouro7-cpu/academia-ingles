import { useMemo, useRef, useState } from 'react'
import { ITEMS } from '../data/nav'
import { LESSONS, ROUTE, UNITS, WORDS } from '../data/course'
import { href, navigate } from '../lib/router'
import { useStore } from '../lib/store'
import { dayKey } from '../lib/util'
import { Icon, Logo } from './Icon'
import { Modal } from './ui'

/* ---------- Portada ---------- */
const WORDS_BG = ['Hello!', 'How are you?', 'Let\'s go!', 'See you soon', 'No worries', 'Sounds good!', 'Really?', 'I\'d love to', 'Cheers!', 'It depends', 'Well done!', 'Of course!']
const SEEN = 'academia-nuhr:portada'
export function Splash() {
  const name = useStore(s => s.name)
  const back = useStore(s => Object.keys(s.completed).length > 0)
  const start = useRef<number | null>(null)
  const [drag, setDrag] = useState(0)
  const [st, setSt] = useState<'show' | 'leaving' | 'gone'>(() => {
    if (/[?&]portada\b/.test(location.search)) return 'show'
    try { return sessionStorage.getItem(SEEN) ? 'gone' : 'show' } catch { return 'show' }
  })
  if (st === 'gone') return null
  const enter = () => {
    if (st !== 'show') return
    try { sessionStorage.setItem(SEEN, '1') } catch { /* sin almacenamiento */ }
    setDrag(0); setSt('leaving'); document.body.classList.add('app-entering')
    setTimeout(() => setSt('gone'), 1500); setTimeout(() => document.body.classList.remove('app-entering'), 1900)
  }
  const up = () => { if (start.current === null) return; if (drag < -70) enter(); else setDrag(0); start.current = null }
  const row = (k: number) => WORDS_BG.map((w, i) => <span key={k + '-' + i} lang="en" className={'say-b' + ['', ' f', ' y'][i % 3]} style={{ marginTop: `${9 + 7.5 * Math.sin((i / WORDS_BG.length) * Math.PI * 4)}vh`, animationDelay: `${-(i % 5) * .7}s` }}>{w}</span>)
  return (
    <div className={'splash' + (st === 'leaving' ? ' leaving' : '')} role="dialog" aria-modal="true" aria-label="Bienvenida"
      onPointerDown={e => { if ((e.target as Element).closest('button')) return; start.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId) }}
      onPointerMove={e => { if (start.current !== null) setDrag(Math.min(0, e.clientY - start.current)) }} onPointerUp={up} onPointerCancel={up}
      onWheel={e => { if (Math.abs(e.deltaY) > 10) enter() }}
      onKeyDown={e => { if (['ArrowUp', 'ArrowDown', 'PageDown', ' ', 'Enter', 'Escape'].includes(e.key)) { e.preventDefault(); enter() } }}
      style={drag ? { transform: `translateY(${drag}px)`, transition: 'none' } : undefined}>
      <div className="splash-inner">
        <Logo className="splash-logo" />
        <h1 className="splash-title">{back ? <>¡Hola otra vez{name && `, ${name}`}!</> : 'English Academy'}</h1>
        <div className="splash-by">{back ? 'English Academy by Nuhr' : 'by Nuhr'}</div>
        <p className="splash-sub">{back ? 'Tu programa te espera. Un paso más hoy, sin prisa.' : 'Ya sabes algo de inglés. Ahora toca soltarte: de A2 a B2, paso a paso y hablando desde el primer día.'}</p>
        <button className="btn primary splash-btn" onClick={enter} autoFocus>{back ? 'Continuar' : 'Empezar'} <Icon name="up" /></button>
        <div className="splash-swipe">o desliza hacia arriba</div>
      </div>
      <div className="splash-track" aria-hidden>{row(0)}{row(1)}</div>
    </div>
  )
}

/* ---------- Guía de primeros pasos ---------- */
export function StartGuide() {
  const program = useStore(s => !!s.program)
  const checkin = useStore(s => s.checkins[0]?.date)
  const completed = useStore(s => s.completed)
  const exams = useStore(s => s.exams.length)
  const talks = useStore(s => Object.keys(s.talks).length)
  const [open, setOpen] = useState(false)
  const first = UNITS[0]
  const steps: [string, string, boolean][] = [
    ['Charla de bienvenida: cuéntanos tus metas', '/mi-programa', program],
    ['Prueba de nivel (15 preguntas)', '/examenes/nivel', exams > 0],
    ['Charla de hoy (1 minuto)', '/confianza', !!checkin && dayKey(new Date(checkin)) === dayKey()],
    ['Tu primera lección', `/academia/${ROUTE[0]}`, first.lessons.some(l => completed[l])],
    ['Tu primera conversación', '/conversaciones', talks > 0],
  ]
  const done = steps.filter(s => s[2]).length
  const next = steps.find(s => !s[2])
  if (!next) return null
  if (!open) return <button className="guide-pill" onClick={() => setOpen(true)}><Icon name="compass" /> {done ? `Por dónde empezar ${done}/${steps.length}` : '¿No sabes por dónde empezar? Pincha aquí'}</button>
  return <aside className="guide-card" aria-label="Guía de primeros pasos">
    <div className="row between"><b><Icon name="compass" /> Por dónde empezar</b><button className="btn ghost icon-btn" onClick={() => setOpen(false)} aria-label="Cerrar la guía"><Icon name="x" /></button></div>
    <div className="guide-bar"><div style={{ width: `${(done / steps.length) * 100}%` }} /></div>
    <ol className="guide-steps">{steps.map((s, i) => <li key={s[1]} className={s[2] ? 'done' : s === next ? 'next' : ''}><a href={href(s[1])} onClick={() => setOpen(false)}><span className="guide-num">{s[2] ? '✓' : i + 1}</span><span>{s[0]}</span></a></li>)}</ol>
    <a className="btn primary" href={href(next[1])} onClick={() => setOpen(false)}><Icon name="play" /> Siguiente paso</a>
  </aside>
}

/* ---------- Buscador ---------- */
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export function Search({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const all = useMemo(() => [
    ...ITEMS.map(i => ({ to: i.path, t: i.label, d: i.desc, icon: i.icon })),
    ...LESSONS.map(l => ({ to: `/academia/${l.id}`, t: l.title, d: `Lección ${l.level}. ${l.goal}`, icon: 'book' })),
    ...WORDS.map(w => ({ to: `/vocabulario/${encodeURIComponent(w.en)}`, t: w.en, d: w.es, icon: 'list' })),
  ].map(x => ({ ...x, k: plain(x.t + ' ' + x.d) })), [])
  const res = (q.trim() ? all.filter(x => plain(q).split(/\s+/).every(p => x.k.includes(p))) : all).slice(0, 9)
  const go = (to: string) => { onClose(); navigate(to) }
  return <Modal title="Buscar" onClose={onClose}>
    <input value={q} onChange={e => { setQ(e.target.value); setSel(0) }} placeholder="Lección, palabra o sección…" aria-label="Buscar" onKeyDown={e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(res.length - 1, s + 1)) }
      if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(0, s - 1)) }
      if (e.key === 'Enter' && res[sel]) { e.preventDefault(); go(res[sel].to) }
    }} />
    <div className="mt-s">{res.map((r, i) => <a key={r.to + r.t} className={'search-result' + (i === sel ? ' sel' : '')} href={href(r.to)} onClick={onClose}><Icon name={r.icon} /><span style={{ minWidth: 0 }}><b>{r.t}</b><br /><span className="small muted">{r.d}</span></span></a>)}
      {!res.length && <p className="muted" style={{ padding: 12 }}>No hay nada con «{q}». Prueba con otra palabra, en español o en inglés.</p>}</div>
  </Modal>
}
