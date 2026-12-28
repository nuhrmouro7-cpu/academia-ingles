import { useEffect, useState } from 'react'
import { Icon } from './Icon'
import { Modal } from './ui'

/** Ventana «Preguntar a Claude»: copiar la pregunta, abrir Claude y pegarla. Sin coste ni claves en la web. */
let open: ((q: string) => void) | null = null
export const askClaude = (q: string) => open?.(q)

export function AskHost() {
  const [q, setQ] = useState<string | null>(null)
  const [msg, setMsg] = useState('')
  useEffect(() => { open = x => { setQ(x); setMsg('') }; return () => { open = null } }, [])
  if (q === null) return null
  const copy = async () => {
    try { await navigator.clipboard.writeText(q); setMsg('Copiada') } catch { setMsg('No se ha podido copiar: selecciona el texto y usa Ctrl + C') }
  }
  return <Modal title="Preguntar a Claude" onClose={() => setQ(null)}>
    <ol className="ask-steps">
      <li><b>Revisa y copia tu pregunta</b>
        <textarea className="mt-s" rows={6} value={q} onChange={e => { setQ(e.target.value); setMsg('') }} aria-label="Tu pregunta" />
        <div className="row mt-s"><button className="btn primary" onClick={copy}><Icon name="copy" /> Copiar</button><span className="small" role="status">{msg}</span></div>
      </li>
      <li><b>Abre Claude</b><div className="mt-s"><a className="btn" href="https://claude.ai/new" target="_blank" rel="noopener noreferrer"><Icon name="external" /> Abrir Claude</a></div></li>
      <li><b>Pega la pregunta y envíala</b><div className="small muted">Ctrl + V en el ordenador. En el móvil, mantén pulsado y elige Pegar.</div></li>
    </ol>
  </Modal>
}
