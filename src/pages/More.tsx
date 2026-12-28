import { useEffect, useState } from 'react'
import { getLesson, LESSONS, LEVELS, ROUTE, WORDS } from '../data/course'
import { NAV } from '../data/nav'
import type { Level } from '../data/types'
import { href } from '../lib/router'
import { fresh, getState, patch, setState, streak, touch, useStore, validate } from '../lib/store'
import { dayKey, fmtDate, pick } from '../lib/util'
import { Icon } from '../components/Icon'
import { askClaude } from '../components/Ask'
import { Talk, type Step } from '../components/Talk'
import { confirmDialog, Empty, Fav, PageHead, Progress, toast } from '../components/ui'
import { canSpeak, Phrase, Say, speak } from '../components/Speech'
import { History } from './Exams'

export const NotFound = () => <Empty icon="search" title="Esta página no existe">Vuelve al <a href={href('/')}>inicio</a> o usa el buscador.</Empty>

/* ---------- Confianza ---------- */
const MOOD: Record<string, number> = { 'Genial': 5, 'Bien': 4, 'Regular': 3, 'Mal': 2, 'Fatal': 1 }
const TALK: Step[] = [
  { id: 'mood', ask: '¡Hola! Antes de nada, ¿cómo estás hoy?', chips: Object.keys(MOOD), ack: v => MOOD[v[0]] >= 4 ? '¡Qué bien! Vamos a aprovecharlo.' : MOOD[v[0]] === 3 ? 'Un día normal. Nos vale.' : 'Gracias por contármelo. Hoy iremos con calma.' },
  { id: 'energy', ask: '¿Y la cabeza, cómo la tienes?', chips: ['Con ganas', 'Normal', 'Con poca energía'] },
  { id: 'block', ask: '¿Qué te frena hoy con el inglés?', chips: ['Me da corte hablar', 'No tengo tiempo', 'Hay algo que no entiendo', 'Nada, voy bien'], text: 'Con tus palabras…', optional: true, ack: v => /corte|verg/i.test(v[0] ?? '') ? 'Prueba a decir en voz alta cinco frases de hoy, a solas. Cuenta como hablar.' : /tiempo/i.test(v[0] ?? '') ? 'Con diez minutos ya sumas.' : /entiendo/i.test(v[0] ?? '') ? 'Apúntalo y pregúntalo en «Preguntar a la IA».' : undefined },
  { id: 'goal', ask: '¿Qué te gustaría hacer hoy?', chips: ['Una lección', 'Repasar palabras', 'Practicar una conversación'], text: 'Tu objetivo de hoy…', optional: true },
]
export function ConfidencePage() {
  const checkins = useStore(s => s.checkins)
  const completed = useStore(s => s.completed)
  const [again, setAgain] = useState(false)
  const last = checkins[0]
  const today = last && dayKey(new Date(last.date)) === dayKey()
  const tip = last && (last.energy === 'Con poca energía' || last.mood <= 2) ? ['Hoy, algo ligero: diez tarjetas de vocabulario y listo.', '/examenes/tarjetas', 'Repasar palabras'] : /conversa/i.test(last?.goal ?? '') ? ['Buen día para hablar. Elige una situación y contesta en voz alta.', '/conversaciones', 'Ir a conversaciones'] : ['Tienes energía: aprovecha y haz la lección que toca.', '/academia', 'Ir a la academia']
  return <div style={{ maxWidth: 900, margin: '0 auto' }}><PageHead eyebrow="Aprender" title="Confianza">El inglés se bloquea más por vergüenza que por gramática. Aquí se entrena eso.</PageHead>
    {!today || again ? <Talk steps={TALK} bye="¡Gracias! Te dejo mi consejo para hoy." onDone={a => setTimeout(() => { setState(s => touch({ ...s, checkins: [{ date: new Date().toISOString(), mood: MOOD[a.mood[0]], energy: a.energy[0], block: a.block[0] ?? '', goal: a.goal[0] ?? '' }, ...s.checkins.filter(c => dayKey(new Date(c.date)) !== dayKey())] })); setAgain(false) }, 1400)} />
      : <div className="card hero-card"><div className="eyebrow">Tu consejo de hoy</div><h2 style={{ fontSize: '1.600rem' }}>{tip[0]}</h2><div className="row"><a className="btn" href={href(tip[1])}>{tip[2]}</a><button className="btn" onClick={() => setAgain(true)}>Repetir la charla</button></div></div>}
    <div className="card mt"><h2>Lecciones de confianza</h2><ul className="unit-list">{LESSONS.filter(l => l.confidence).map(l => <li key={l.id} className={completed[l.id] ? 'done' : ''}><a href={href(`/academia/${l.id}`)}><Icon name={completed[l.id] ? 'check' : 'heart'} />{l.title}<span className="small muted" style={{ marginLeft: 'auto' }}>{l.level}</span></a></li>)}</ul></div>
    <div className="card mt"><h2>Botiquín: frases para salir del paso</h2><div className="grid g2" style={{ gap: 8 }}>{getLesson('salvavidas')!.phrases.map(p => <Phrase key={p[0]} en={p[0]} es={p[1]} />)}<Phrase en="Let me put it another way." es="Te lo digo de otra manera." /></div></div>
    {checkins.length > 0 && <div className="card mt"><h2>Tus últimas charlas</h2>{checkins.slice(0, 14).map(c => <div key={c.date} className="row between" style={{ padding: '6px 0', borderTop: '1px solid var(--border)' }}><span className="small">{fmtDate(c.date)}{c.block && `. ${c.block}`}</span><span className="dots-3" role="img" aria-label={`Ánimo ${c.mood} de 5`}>{[1, 2, 3, 4, 5].map(i => <i key={i} className={i <= c.mood ? 'on' : ''} />)}</span></div>)}<button className="btn ghost sm mt-s" onClick={async () => { if (await confirmDialog({ title: 'Borrar las charlas', body: 'Se borra el historial de charlas diarias.', confirm: 'Borrar' })) patch({ checkins: [] }) }}>Borrar historial</button></div>}
  </div>
}

/* ---------- Vocabulario ---------- */
export function VocabPage({ q: q0 = '' }: { q?: string }) {
  const [q, setQ] = useState(q0)
  const [lv, setLv] = useState<Level | ''>('')
  useEffect(() => setQ(q0), [q0])
  const list = WORDS.filter(w => (!lv || w.level === lv) && (w.en + ' ' + w.es).toLowerCase().includes(q.toLowerCase().trim()))
  return <div><PageHead eyebrow="Aprender" title="Vocabulario" actions={<a className="btn primary" href={href('/examenes/tarjetas')}><Icon name="layers" /> Repasar con tarjetas</a>}>Las {WORDS.length} palabras y expresiones del curso, con audio.</PageHead>
    <div className="card mb stack"><input value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar en español o en inglés…" aria-label="Buscar palabra" /><div className="row"><button className="chip" aria-pressed={!lv} onClick={() => setLv('')}>Todas</button>{LEVELS.map(l => <button key={l.id} className="chip" aria-pressed={lv === l.id} onClick={() => setLv(l.id)}>{l.id}</button>)}<span className="small muted">{list.length} palabras</span></div></div>
    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,290px),1fr))', gap: 10 }}>{list.map(w => <div key={w.id} className="phrase" style={{ gridTemplateColumns: 'auto minmax(0,1fr) auto' }}><Say text={w.en} /><div><b lang="en">{w.en}</b><div className="small muted">{w.es}</div></div><Fav id={'w:' + w.id} label={w.en} /></div>)}</div>
    {!list.length && <Empty icon="search" title="No está en el curso">Prueba con otra palabra o pregúntala en «Preguntar a la IA».</Empty>}</div>
}

/* ---------- Progreso ---------- */
export function ProgressPage() {
  const s = useStore(x => x)
  const done = ROUTE.filter(id => s.completed[id]).length
  const st = streak(s.days)
  return <div><PageHead eyebrow="Tú" title="Mi progreso">Lo que llevas hecho, sin adornos.</PageHead>
    <div className="grid g4 kpis">{[['Curso', `${Math.round(done / ROUTE.length * 100)} %`, `${done} de ${ROUTE.length} lecciones`], ['Racha', `${st} ${st === 1 ? 'día' : 'días'}`, `${Object.keys(s.days).length} días en total`], ['Conversaciones', String(Object.keys(s.talks).length), 'situaciones hechas'], ['Textos escritos', String(s.diary.length), 'en tu diario']].map(k => <div key={k[0]} className="card kpi"><div className="label">{k[0]}</div><div className="value">{k[1]}</div><div className="sub">{k[2]}</div></div>)}</div>
    <div className="grid g2 mt"><div className="card"><h2>Por nivel</h2><div className="stack">{LEVELS.map(l => { const ls = LESSONS.filter(x => x.level === l.id), n = ls.filter(x => s.completed[x.id]).length; return <div key={l.id}><div className="row between small"><span>{l.title}</span><span className="num">{n}/{ls.length}</span></div><Progress value={n / ls.length} label={l.title} /></div> })}</div></div>
      <div className="card"><h2>Favoritos</h2>{s.favs.length ? <div className="stack" style={{ gap: 4 }}>{s.favs.map(f => { const l = f.startsWith('l:') ? getLesson(f.slice(2)) : undefined, w = f.startsWith('w:') ? WORDS.find(x => x.id === f.slice(2)) : undefined; return l ? <div key={f} className="row between"><a href={href(`/academia/${l.id}`)}>{l.title}</a><Fav id={f} label={l.title} /></div> : w ? <div key={f} className="row between"><span><b lang="en">{w.en}</b> <span className="muted">{w.es}</span></span><Fav id={f} label={w.en} /></div> : null })}</div> : <p className="muted">Marca con la estrella las lecciones y palabras que quieras tener a mano.</p>}</div></div>
    <h2 className="mt"><span className="section-title">Mis notas</span></h2><History /></div>
}

/* ---------- IA ---------- */
const ASKS: [string, string, string, string][] = [
  ['chat', 'Hablar conmigo', 'Una conversación por escrito, a tu nivel.', 'Quiero practicar inglés contigo. Mi nivel es [A2, B1 o B2]. Hazme preguntas en inglés, de una en una, sobre [tema]. Si cometo un error, corrígeme en español en una línea y sigue la conversación.'],
  ['edit', 'Corregir un texto', 'Con los errores explicados.', 'Corrige este texto en inglés. Explícame cada error en español de forma sencilla y dame al final una versión natural:\n\n[pega aquí tu texto]'],
  ['help', 'Resolver una duda', 'Gramática o vocabulario.', 'Explícame en español, de forma sencilla y con tres ejemplos, cuál es la diferencia entre [palabra o tiempo verbal] y [palabra o tiempo verbal] en inglés.'],
  ['work', 'Preparar una entrevista', 'Preguntas reales y mejora de respuestas.', 'Hazme una entrevista de trabajo en inglés para un puesto de [puesto]. Haz una pregunta cada vez, espera mi respuesta y dime en español cómo mejorarla.'],
]
export function AIPage() {
  return <div><PageHead eyebrow="Tú" title="Preguntar a la IA">Elige qué necesitas. Te preparo la pregunta, la copias y la pegas en Claude con tu cuenta.</PageHead>
    <div className="grid g2">{ASKS.map(a => <button key={a[1]} className="card tile" style={{ textAlign: 'left', font: 'inherit', cursor: 'pointer' }} onClick={() => askClaude(a[3])}><span className="ic"><Icon name={a[0]} /></span><b style={{ font: '700 1.300rem var(--display)' }}>{a[1]}</b><span className="muted">{a[2]}</span></button>)}</div>
    <p className="card small muted mt">La IA también se equivoca. Si algo te chirría, contrástalo con la lección. Y no pegues datos personales.</p></div>
}

export function SectionsPage() {
  return <div><PageHead eyebrow="Tú" title="Todas las secciones">El mapa completo de la web.</PageHead>{NAV.map(g => <div key={g.label} className="stack mb"><h2 className="section-title">{g.label}</h2><div className="grid gauto">{g.items.filter(i => i.path !== '/secciones').map(i => <a key={i.path} className="card tile" href={href(i.path)}><span className="ic"><Icon name={i.icon} /></span><b>{i.label}</b><span className="small muted">{i.desc}</span></a>)}</div></div>)}</div>
}

/* ---------- Ajustes ---------- */
export function SettingsPage() {
  const s = useStore(x => x)
  const [code, setCode] = useState('')
  const copy = async () => { try { await navigator.clipboard.writeText(JSON.stringify(getState())); toast('Copia copiada. Pégala en un correo o una nota.') } catch { toast('Este navegador no ha dejado copiar.', true) } }
  const restore = async () => {
    let v = null
    try { v = validate(JSON.parse(code)) } catch { /* texto no válido */ }
    if (!v) { toast('Ese texto no es una copia de esta web.', true); return }
    if (await confirmDialog({ title: 'Restaurar la copia', body: 'Sustituye todo lo que hay ahora en este navegador.', confirm: 'Restaurar' })) { const n = v; setState(() => n); setCode(''); toast('Copia restaurada') }
  }
  return <div style={{ maxWidth: 820, margin: '0 auto' }}><PageHead eyebrow="Tú" title="Ajustes" />
    <div className="card stack"><label className="field">Tu nombre<input value={s.name} maxLength={40} onChange={e => patch({ name: e.target.value })} /></label>
      <label className="field">Colores<select value={s.theme} onChange={e => patch({ theme: e.target.value as 'light' | 'dark' })}><option value="light">Naranja, rosa y amarillo</option><option value="dark">Noche</option></select></label>
      <label className="field">Acento de la voz<select value={s.accent} onChange={e => patch({ accent: e.target.value as 'en-GB' | 'en-US' })}><option value="en-GB">Británico</option><option value="en-US">Americano</option></select></label>
      <label className="field">Velocidad de la voz<select value={s.rate} onChange={e => patch({ rate: +e.target.value })}><option value={0.7}>Lenta</option><option value={0.9}>Tranquila</option><option value={1}>Normal</option></select></label>
      {canSpeak && <div><button className="btn" onClick={() => speak(pick(['Nice to meet you. How are you today?', 'This is how I sound. Is it too fast?'], String(Date.now())))}><Icon name="sound" /> Probar la voz</button></div>}</div>
    <div className="card stack mt"><h2 style={{ margin: 0 }}>Copia de seguridad</h2><p style={{ margin: 0 }}>Tu progreso vive solo en este navegador. Copia este código y guárdalo para llevarlo a otro dispositivo.</p><div><button className="btn primary" onClick={copy}><Icon name="copy" /> Copiar mi progreso</button></div>
      <label className="field">¿Tienes una copia? Pégala aquí<textarea rows={3} value={code} onChange={e => setCode(e.target.value)} /></label><div><button className="btn" disabled={!code.trim()} onClick={restore}>Restaurar</button></div></div>
    <div className="card stack mt"><h2 style={{ margin: 0 }}>Empezar de cero</h2><p style={{ margin: 0 }}>Borra lecciones, notas, diario y apuntes de este navegador.</p><div><button className="btn danger" onClick={async () => { if (await confirmDialog({ title: 'Borrar todo', body: 'Se borrará todo tu progreso y no se podrá recuperar. Si dudas, haz antes una copia.', confirm: 'Borrar todo' })) { setState(fresh); toast('Todo a cero. ¡Empezamos!') } }}>Borrar todo mi progreso</button></div></div></div>
}
