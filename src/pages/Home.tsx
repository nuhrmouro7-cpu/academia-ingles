import { LESSONS, LEVELS, nextLesson, ROUTE, getLesson } from '../data/course'
import { DAILY } from '../data/extra'
import { WEEK_DAYS, mondayOf } from '../lib/program'
import { href } from '../lib/router'
import { streak, useStore } from '../lib/store'
import { addDays, dayKey, fmtScore, pick } from '../lib/util'
import { Icon } from '../components/Icon'
import { PageHead, Progress } from '../components/ui'
import { Phrase } from '../components/Speech'
import { TalkReminder } from './Academy'
import { ProgramCard } from './Program'

export function Home() {
  const s = useStore(x => x)
  const last = s.lastLesson && !s.completed[s.lastLesson] ? getLesson(s.lastLesson) : undefined
  const next = last ?? nextLesson(s.completed)
  const done = ROUTE.filter(id => s.completed[id]).length
  const known = Object.values(s.cards).filter(c => c.box >= 3).length
  const avg = s.exams.length ? s.exams.reduce((a, e) => a + e.correct / e.total, 0) / s.exams.length * 10 : null
  const st = streak(s.days)
  const today = pick(DAILY, dayKey())
  const mon = mondayOf(new Date())
  const kpis: [string, string, string][] = [
    ['Lecciones', `${done} de ${ROUTE.length}`, 'completadas'], ['Racha', `${st} ${st === 1 ? 'día' : 'días'}`, st ? 'seguidos con inglés' : 'empieza hoy'],
    ['Palabras aprendidas', String(known), 'con las tarjetas'], ['Nota media', avg === null ? 'Sin notas' : fmtScore(Math.round(avg * 10) / 10), avg === null ? 'haz tu primer test' : `en ${s.exams.length} pruebas`],
  ]
  const h = new Date().getHours()
  return <div>
    <PageHead eyebrow={h < 5 ? 'Good evening' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'} title={s.name ? `Hola, ${s.name}` : 'Te damos la bienvenida'}>Tu rincón para pasar del «me defiendo» al «me suelto».</PageHead>
    <div className="grid g4 kpis mb">{kpis.map(k => <div key={k[0]} className="card kpi"><div className="label">{k[0]}</div><div className="value">{k[1]}</div><div className="sub">{k[2]}</div></div>)}</div>
    <ProgramCard /><TalkReminder />
    {next && <div className="card hero-card mb"><div className="row between"><div style={{ flex: 1, minWidth: 220 }}><div className="eyebrow">{last ? 'Sigue donde lo dejaste' : 'Tu próxima lección'}</div><h2 style={{ fontSize: '1.700rem', margin: '2px 0 4px' }}>{next.title}</h2><p style={{ margin: 0 }}>{next.goal} {next.minutes} min.</p></div><a className="btn" href={href(`/academia/${next.id}`)}><Icon name="play" /> Continuar aprendiendo</a></div></div>}
    <div className="grid g2">
      <div className="card"><div className="card-head"><h2>Frase de hoy</h2><a className="small" href={href('/ingles-de-hoy')}>Ver más</a></div><Phrase en={today.en} es={today.es} /><p className="mt-s" style={{ marginBottom: 0 }}><span className="en" lang="en">{today.ex}</span> <span className="muted">{today.exEs}</span></p></div>
      <div className="card"><div className="card-head"><h2>Tu semana</h2></div><div className="week">{WEEK_DAYS.map((d, i) => { const k = dayKey(addDays(mon, i)); return <div key={d.id} className={k === dayKey() ? 'today' : ''}>{d.short}<i className={s.days[k] ? 'on' : ''} title={s.days[k] ? 'Con actividad' : 'Sin actividad'} /></div> })}</div></div>
      <div className="card"><div className="card-head"><h2>Tu avance por nivel</h2><a className="small" href={href('/progreso')}>Ver detalle</a></div><div className="stack">{LEVELS.map(l => { const ls = LESSONS.filter(x => x.level === l.id), n = ls.filter(x => s.completed[x.id]).length; return <div key={l.id}><div className="row between small"><span>{l.title}</span><span className="muted num">{n}/{ls.length}</span></div><Progress value={n / ls.length} label={l.title} /></div> })}</div></div>
      <div className="card"><div className="card-head"><h2>Practica un rato</h2></div><div className="grid g2" style={{ gap: 10 }}>{[['/conversaciones', 'chat', 'Conversar'], ['/examenes/tarjetas', 'layers', 'Repasar palabras'], ['/pronunciacion', 'sound', 'Pronunciar'], ['/verbos', 'replay', 'Verbos'], ['/diario', 'journal', 'Escribir'], ['/ia', 'ai', 'Preguntar']].map(([p, i, l]) => <a key={p} className="btn" style={{ justifyContent: 'flex-start' }} href={href(p)}><Icon name={i} />{l}</a>)}</div></div>
    </div>
  </div>
}
