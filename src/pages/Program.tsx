import { useState } from 'react'
import { getLesson, ROUTE } from '../data/course'
import { href } from '../lib/router'
import { programStatus, WEEK_DAYS } from '../lib/program'
import { patch, setState, useStore, type Program, type WeekDay } from '../lib/store'
import { Icon } from '../components/Icon'
import { Talk, type Step } from '../components/Talk'
import { confirmDialog, PageHead, Progress } from '../components/ui'

const TIME: Record<string, number> = { '15 min': 15, '20 min': 20, '30 min': 30, '45 min': 45, '1 hora': 60 }
const FOCUS = ['Hablar', 'Entender cuando hablan', 'Escribir', 'Viajar', 'El trabajo', 'Un examen oficial']
const STEPS: Step[] = [
  { id: 'name', ask: '¡Hola! Aquí empieza tu inglés. Antes quiero conocerte un poco para prepararte un programa a medida. ¿Cómo te llamas?', text: 'Tu nombre…' },
  { id: 'why', ask: a => `¡Qué alegría verte por aquí, ${a.name[0]}! ¿Para qué quieres mejorar tu inglés?`, chips: ['Para el trabajo', 'Para viajar', 'Para estudiar fuera', 'Es una espinita que tengo'], text: 'Con tus palabras…', ack: v => /espinita/i.test(v[0]) ? 'Pues nos la vamos a sacar.' : 'Buen motivo. Te lo recordaré cuando dé pereza.' },
  { id: 'goal', ask: 'Y cuando termines el curso, ¿qué te gustaría poder hacer?', chips: ['Mantener una conversación sin bloquearme', 'Tener una reunión en inglés', 'Ver series sin subtítulos', 'Presentarme al B2'], text: 'Tu meta…', ack: () => 'Apuntado. Esa es tu meta.' },
  { id: 'days', ask: '¿Qué días puedes estudiar?', multi: WEEK_DAYS.map(d => d.short), ack: v => v.length >= 6 ? 'Muchos días. Descansar también cuenta.' : 'Genial. Pocos días y constantes funciona muy bien.' },
  { id: 'minutes', ask: '¿Cuánto tiempo, más o menos, esos días?', chips: Object.keys(TIME) },
  { id: 'slot', ask: '¿A qué hora te viene mejor?', chips: ['Por la mañana', 'A mediodía', 'Por la tarde', 'Por la noche'] },
  { id: 'focus', ask: '¿Qué quieres trabajar más? Marca lo que quieras.', multi: FOCUS },
  { id: 'worry', ask: '¿Hay algo que te frene con el inglés?', chips: ['Me da vergüenza hablar', 'No entiendo cuando hablan', 'Me cuesta ser constante', 'Se me olvida todo'], text: 'Escríbelo con tus palabras…', optional: true,
    ack: v => /verg/i.test(v[0] ?? '') ? 'Le pasa a casi todo el mundo. Por eso hay lecciones de confianza dentro del curso.' : /entiendo/i.test(v[0] ?? '') ? 'Lo trabajaremos con audios en cada lección.' : /constan/i.test(v[0] ?? '') ? 'Cada semana verás lo que toca. Sin pensar.' : /olvida/i.test(v[0] ?? '') ? 'Para eso están las tarjetas de repaso.' : undefined },
  { id: 'ifSkip', ask: 'Última: si un día no puedes, ¿qué harás?', chips: ['Lo recupero otro día', 'Sigo al día siguiente sin agobios', 'Hago al menos 5 minutos'] },
]
const FOCUS_LESSONS: Record<string, string[]> = { 'Hablar': ['verguenza', 'opinar', 'debatir'], 'Entender cuando hablan': ['salvavidas', 'escuchar'], 'Escribir': ['emails', 'conectores'], 'Viajar': ['aeropuerto-hotel', 'medico'], 'El trabajo': ['emails', 'entrevista', 'reuniones'], 'Un examen oficial': ['conectores', 'tercer-condicional', 'pasiva'] }

export function ProgramCard() {
  const p = useStore(s => s.program)
  const completed = useStore(s => s.completed)
  if (!p) return <div className="callout mb row between"><span style={{ flex: 1, minWidth: 220 }}><b>Empieza por aquí: charla de bienvenida (2 min).</b> Cuéntame tus metas y tu tiempo y te preparo el programa.</span><a className="btn primary" href={href('/mi-programa')}><Icon name="target" /> Empezar</a></div>
  const st = programStatus(p, completed, ROUTE.length)
  return <div className="card mb"><div className="row between"><div style={{ flex: 1, minWidth: 220 }}><b>Esta semana: {st.thisWeek} de {st.perWeek} lecciones</b><div className="small muted">{st.today ? 'Hoy es día de inglés.' : 'Hoy descansas, salvo que te apetezca.'} Tu meta: {p.goal}</div></div><a className="btn" href={href('/mi-programa')}>Ver mi programa</a></div><div className="mt-s"><Progress value={st.thisWeek / st.perWeek} label="Lecciones de esta semana" /></div></div>
}

export function ProgramPage() {
  const p = useStore(s => s.program)
  const completed = useStore(s => s.completed)
  const [talking, setTalking] = useState(false)
  if (!p || talking) return <div style={{ maxWidth: 820, margin: '0 auto' }}><PageHead eyebrow="Tu plan" title="Mi programa">Contesta unas preguntas y te preparo el plan a tu medida.</PageHead>
    <Talk steps={STEPS} bye="¡Listo! Ya tengo tu programa." onDone={a => {
      const days = (a.days ?? []).map(d => WEEK_DAYS.find(x => x.short === d)!.id) as WeekDay[]
      const program: Program = { createdAt: new Date().toISOString(), why: a.why[0], goal: a.goal[0], days, minutes: TIME[a.minutes[0]] ?? 30, slot: a.slot[0], focus: a.focus ?? [], worry: a.worry[0] ?? '', ifSkip: a.ifSkip[0] }
      setTimeout(() => { setState(s => ({ ...s, name: a.name[0], program })); setTalking(false) }, 1400)
    }} /></div>
  const st = programStatus(p, completed, ROUTE.length)
  const todo = ROUTE.filter(id => !completed[id]).slice(0, Math.max(1, st.perWeek - st.thisWeek))
  const focus = [...new Set(p.focus.flatMap(f => FOCUS_LESSONS[f] ?? []))]
  const toggle = (d: WeekDay) => { const days = p.days.includes(d) ? p.days.filter(x => x !== d) : [...p.days, d]; if (days.length) patch({ program: { ...p, days } }) }
  return <div>
    <PageHead eyebrow="Tu plan" title="Mi programa" actions={<button className="btn" onClick={async () => { if (await confirmDialog({ title: 'Repetir la charla', body: 'Volverás a contestar las preguntas y se creará un programa nuevo. Tus lecciones y notas no se borran.', confirm: 'Repetir' })) setTalking(true) }}><Icon name="replay" /> Repetir la charla</button>}>{p.goal}</PageHead>
    <div className="grid g3">
      <div className="card kpi"><div className="label">Ritmo</div><div className="value">{st.perWeek} por semana</div><div className="sub">lecciones, con {p.minutes} min al día</div></div>
      <div className="card kpi"><div className="label">Terminarías hacia</div><div className="value">{st.finish.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}</div><div className="sub">quedan {ROUTE.length - st.done} lecciones, unas {st.weeksLeft} semanas</div></div>
      <div className="card kpi"><div className="label">Cómo vas</div><div className="value">{st.weeks === 0 ? 'Primera semana' : st.diff > 0 ? `+${st.diff} de ventaja` : st.diff === 0 ? 'Al día' : `${-st.diff} por recuperar`}</div><div className="sub">{st.diff < 0 ? p.ifSkip : 'Sigue así'}</div></div>
    </div>
    <div className="grid g2 mt">
      <div className="card"><h2>Lo que toca ahora</h2><ul className="unit-list">{todo.map(id => <li key={id}><a href={href(`/academia/${id}`)}><Icon name="book" />{getLesson(id)!.title}</a></li>)}{!todo.length && <li>¡Has terminado el curso!</li>}</ul></div>
      <div className="card"><h2>Tus días</h2><div className="row">{WEEK_DAYS.map(d => <button key={d.id} className="chip" aria-pressed={p.days.includes(d.id)} onClick={() => toggle(d.id)}>{d.short}</button>)}</div>
        <label className="field mt">Minutos cada día<select value={p.minutes} onChange={e => patch({ program: { ...p, minutes: +e.target.value } })}>{Object.values(TIME).map(m => <option key={m} value={m}>{m} minutos</option>)}</select></label>
        <p className="small muted mt">{p.slot}. Tu motivo: {p.why}</p></div>
    </div>
    {focus.length > 0 && <div className="card mt"><h2>Elegidas para ti</h2><p className="small muted">Porque quieres trabajar: {p.focus.join(', ').toLowerCase()}.</p><div className="row">{focus.map(id => <a key={id} className="btn sm" href={href(`/academia/${id}`)} style={{ whiteSpace: 'normal' }}><Icon name={completed[id] ? 'check' : 'book'} />{getLesson(id)!.title}</a>)}</div></div>}
  </div>
}
