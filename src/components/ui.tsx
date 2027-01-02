import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from './Icon'
import { toggleFav, useStore } from '../lib/store'
import { fmtScore, grade10 } from '../lib/util'

/* ---------- Avisos y confirmaciones ---------- */
type Confirm = { title: string; body: ReactNode; confirm: string; resolve: (v: boolean) => void }
let toasts: { id: number; text: string; error?: boolean }[] = []
let req: Confirm | null = null
let seq = 0
const subs = new Set<() => void>()
const emit = () => subs.forEach(s => s())
export function toast(text: string, error = false) {
  const id = ++seq
  toasts = [...toasts, { id, text, error }]; emit()
  setTimeout(() => { toasts = toasts.filter(t => t.id !== id); emit() }, 3800)
}
export const confirmDialog = (o: { title: string; body: ReactNode; confirm: string }) => new Promise<boolean>(resolve => { req = { ...o, resolve }; emit() })

export function UiHost() {
  const [, force] = useState(0)
  useEffect(() => {
    const f = () => force(x => x + 1)
    const err = () => toast('No se ha podido guardar en este navegador.', true)
    subs.add(f); window.addEventListener('academia:save-error', err)
    return () => { subs.delete(f); window.removeEventListener('academia:save-error', err) }
  }, [])
  const close = (v: boolean) => { req?.resolve(v); req = null; emit() }
  return <>
    <div className="toasts" role="status" aria-live="polite">{toasts.map(t => <div key={t.id} className={'toast' + (t.error ? ' error' : '')}>{t.text}</div>)}</div>
    {req && <Modal title={req.title} onClose={() => close(false)}>
      <p>{req.body}</p>
      <div className="row" style={{ justifyContent: 'flex-end' }}><button className="btn ghost" onClick={() => close(false)}>Cancelar</button><button className="btn primary" onClick={() => close(true)}>{req.confirm}</button></div>
    </Modal>}
  </>
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
      if (e.key !== 'Tab' || !ref.current) return
      const f = [...ref.current.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input, textarea, select')]
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1)?.focus() }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0]?.focus() }
    }
    window.addEventListener('keydown', key)
    ref.current?.querySelector<HTMLElement>('input, textarea, .btn.primary, button')?.focus()
    return () => { window.removeEventListener('keydown', key); prev?.focus?.() }
  }, [])
  return (
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} ref={ref}>
        <div className="modal-head"><h2>{title}</h2><button className="btn ghost icon-btn" onClick={onClose} aria-label="Cerrar"><Icon name="x" /></button></div>
        {children}
      </div>
    </div>
  )
}

/* ---------- Piezas ---------- */
export function PageHead({ eyebrow, title, children, actions }: { eyebrow?: string; title: string; children?: ReactNode; actions?: ReactNode }) {
  return <div className="page-head"><div style={{ minWidth: 0, flex: 1 }}>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h1>{title}</h1>{children && <p>{children}</p>}</div>{actions && <div className="row">{actions}</div>}</div>
}
export function Empty({ icon, title, children }: { icon: string; title: string; children?: ReactNode }) {
  return <div className="empty"><Icon name={icon} /><h3>{title}</h3>{children && <p className="small" style={{ maxWidth: 520, margin: '0 auto' }}>{children}</p>}</div>
}
export function Progress({ value, label }: { value: number; label: string }) {
  const v = Math.round(Math.max(0, Math.min(1, value || 0)) * 100)
  return <div className="progress" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label}><span style={{ width: v + '%' }} /></div>
}
export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: [T, string][]; value: T; onChange: (t: T) => void }) {
  return <div className="row mb" role="group" aria-label="Apartados">{tabs.map(([id, l]) => <button key={id} className="chip" aria-pressed={id === value} onClick={() => onChange(id)}>{l}</button>)}</div>
}
export function Fav({ id, label }: { id: string; label: string }) {
  const on = useStore(s => s.favs.includes(id))
  return <button className="btn ghost icon-btn fav" aria-pressed={on} aria-label={(on ? 'Quitar de favoritos: ' : 'Guardar en favoritos: ') + label} onClick={() => toggleFav(id)}><Icon name="star" /></button>
}
/** Texto con **inglés** resaltado. */
export function Rich({ text }: { text: string }) {
  return <>{text.split('**').map((p, i) => i % 2 ? <span key={i} className="en" lang="en">{p}</span> : p)}</>
}

/* ---------- Nota sobre 10 ---------- */
export interface Miss { prompt: string; given: string; right?: string; why: string; whyNot?: string }
export function ScoreCard({ correct, total, misses = [], onRetry, children }: { correct: number; total: number; misses?: Miss[]; onRetry?: () => void; children?: ReactNode }) {
  const g = grade10(correct, total)
  const color = g.tone === 'ok' ? 'var(--ok)' : g.tone === 'amber' ? 'var(--amber)' : 'var(--red)'
  return (
    <div className="card score-card" style={{ borderColor: color }} role="status">
      <div className="score-top">
        <div className="score-big" style={{ color }}>{fmtScore(g.score)}<span>/10</span></div>
        <div><div className="score-label" style={{ color }}>{g.emoji} {g.label}</div><div className="small muted">{correct} de {total} bien</div></div>
      </div>
      <p style={{ margin: 0 }}><b>¿Y ahora qué?</b> {g.advice}</p>
      {misses.length > 0 && <div className="stack" style={{ gap: 8 }}>
        <b>En qué has fallado y qué corregir</b>
        {misses.map((m, i) => <div key={i} className="score-miss">
          <div className="small"><b>{m.prompt}</b></div>
          <div className="small">Pusiste: <b className="neg">{m.given}</b>{m.right && <> · Lo correcto: <b className="pos">{m.right}</b></>}</div>
          <div className="small"><Rich text={m.why} /></div>
          {m.whyNot && <div className="small"><b>Por qué no la tuya:</b> <Rich text={m.whyNot} /></div>}
        </div>)}
      </div>}
      <div className="row">{onRetry && <button className="btn" onClick={onRetry}><Icon name="replay" /> {g.passed ? 'Repetir para subir nota' : 'Repetir ahora'}</button>}{children}</div>
    </div>
  )
}
