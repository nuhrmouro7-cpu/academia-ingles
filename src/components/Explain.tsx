import type { ReactNode } from 'react'
import { Icon } from './Icon'
import { Rich } from './ui'

/** Explicación que sale siempre al responder, tanto si se acierta como si se falla. */
export function Explain({ ok, skipped, right, also, tip, why, picked, others = [], children }: {
  ok: boolean
  skipped?: boolean
  /** La respuesta correcta; se enseña al fallar. */
  right?: string
  also?: string[]
  /** Consejo para escribir mejor una respuesta ya correcta. */
  tip?: string
  why: string
  /** La opción elegida, para explicar primero por qué no era esa. */
  picked?: string
  others?: { option: string; why: string }[]
  children?: ReactNode
}) {
  const mine = ok ? undefined : others.find(o => o.option === picked)
  const rest = others.filter(o => o !== mine)
  return <div className={'explain ' + (ok ? 'ok' : 'bad')} role="status">
    <div className="explain-head"><Icon name={ok ? 'check' : 'x'} /><span>{ok ? '¡Correcto!' : right ? <>{skipped ? 'La dejaste sin responder.' : 'No es esa.'} La correcta es <b lang="en">{right}</b></> : 'Casi. Mira por qué:'}</span></div>
    <div className="explain-part"><b>Por qué es así</b><p><Rich text={why} /></p></div>
    {tip && <div className="explain-part tip"><b>Para quedar más profesional</b><p><Rich text={tip} /></p></div>}
    {mine && <div className="explain-part mine"><b>Por qué no es «{mine.option}»</b><p><Rich text={mine.why} /></p></div>}
    {also && also.length > 0 && <div className="explain-part"><b>También vale</b><p lang="en">{also.join(' · ')}</p></div>}
    {rest.length > 0 && <div className="explain-part"><b>{mine ? rest.length > 1 ? 'Y las otras tampoco' : 'Y la otra tampoco' : 'Por qué no las otras'}</b><ul>{rest.map(o => <li key={o.option}>«{o.option}»: <Rich text={o.why} /></li>)}</ul></div>}
    {children}
  </div>
}
