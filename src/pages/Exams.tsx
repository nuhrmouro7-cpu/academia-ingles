import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ALL_QUESTIONS, getLesson, LEVELS, WORDS } from '../data/course'
import type { Level, Question } from '../data/types'
import { href, navigate } from '../lib/router'
import { saveExam, setState, touch, useStore } from '../lib/store'
import { dayKey, fmtDate, fmtScore, grade10, polish, review, shuffle, uid } from '../lib/util'
import { Icon } from '../components/Icon'
import { Empty, PageHead, Rich, ScoreCard, Tabs, toast } from '../components/ui'
import { Answered, isRight, QuestionView } from '../components/Practice'
import { Say, speak } from '../components/Speech'

export function ExamsPage({ tab }: { tab?: string }) {
  const t = tab === 'nivel' || tab === 'tarjetas' || tab === 'historial' ? tab : 'examen'
  return <div style={{ maxWidth: 900, margin: '0 auto' }}>
    <PageHead eyebrow="Comprobar" title="Exámenes y repaso">Siempre con nota sobre 10, lo que has fallado y cómo corregirlo. Repite cuantas veces quieras.</PageHead>
    <Tabs tabs={[['examen', 'Examen'], ['nivel', 'Prueba de nivel'], ['tarjetas', 'Tarjetas'], ['historial', 'Mis notas']]} value={t} onChange={x => navigate(x === 'examen' ? '/examenes' : '/examenes/' + x)} />
    {t === 'examen' ? <Exam /> : t === 'nivel' ? <Placement /> : t === 'tarjetas' ? <Cards /> : <History />}
  </div>
}

function Runner({ title, qs, onAgain, extra }: { title: string; qs: Question[]; onAgain: () => void; extra?: (right: Question[]) => ReactNode }) {
  const [i, setI] = useState(0)
  const [ans, setAns] = useState<Record<string, string>>({})
  const [end, setEnd] = useState(false)
  const top = useRef<HTMLDivElement>(null)
  useEffect(() => { if (end) top.current?.scrollIntoView({ block: 'start' }) }, [end])
  const right = qs.filter(q => ans[q.id] !== undefined && isRight(q, ans[q.id]))
  if (end) return <div ref={top} className="stack" style={{ scrollMarginTop: 80 }}>{extra?.(right)}<Result qs={qs} ans={ans} right={right} onAgain={onAgain} /></div>
  const answer = (id: string, g: string) => setAns(a => { const n = { ...a }; if (g) n[id] = g; else delete n[id]; return n })
  const left = qs.filter(q => ans[q.id] === undefined).length
  const last = i === qs.length - 1
  const next = () => { if (!last) setI(i + 1) }
  return <div className="card stack">
    <div className="row between small muted"><span>{title}</span><span className="num">{i + 1} de {qs.length}</span></div>
    <div className="step-dots">{qs.map((q, k) => <span key={q.id} className={ans[q.id] !== undefined || k === i ? 'on' : ''} />)}</div>
    <QuestionView key={qs[i].id} q={qs[i]} given={ans[qs[i].id]} exam onEnter={next} onAnswer={g => answer(qs[i].id, g)} />
    {last && left > 0 && <p className="callout warn small" style={{ margin: 0 }}>{left === 1 ? 'Te queda 1 pregunta sin responder. Puedes volver con «Anterior» o terminar así: contará como fallada.' : `Te quedan ${left} preguntas sin responder. Puedes volver con «Anterior» o terminar así: contarán como falladas.`}</p>}
    <div className="row between"><button className="btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>← Anterior</button>
      {!last ? <button className="btn primary" onClick={next}>{ans[qs[i].id] === undefined ? 'Saltar' : 'Siguiente'} →</button> : <button className="btn primary" onClick={() => { saveExam(title, right.length, qs.length); setEnd(true) }}>Terminar y ver resultado</button>}</div>
  </div>
}

/** Resultado del examen: nota, qué falla, qué repasar y cada pregunta explicada. */
function Result({ qs, ans, right, onAgain }: { qs: Question[]; ans: Record<string, string>; right: Question[]; onAgain: () => void }) {
  const topics = [...new Set(qs.map(q => q.lesson))].map(id => {
    const mine = qs.filter(q => q.lesson === id)
    return { lesson: getLesson(id)!, total: mine.length, bad: mine.filter(q => !right.includes(q)).length }
  }).sort((a, b) => b.bad - a.bad || b.bad / b.total - a.bad / a.total)
  const weak = topics.filter(t => t.bad), strong = topics.filter(t => !t.bad)
  const written = right.filter(q => q.kind === 'w').map(q => ({ q, tip: polish(ans[q.id], q.answers) })).filter(x => x.tip)
  const topic = ({ lesson: l, bad, total }: typeof topics[0]) => <div key={l.id} className="weak"><div className="row between"><h3 style={{ margin: 0 }}>{l.title}</h3><span className="badge">{bad === total ? total === 1 ? 'Fallada' : `Falladas las ${total}` : `${bad} de ${total} falladas`}</span></div>
        <b className="small">Lo que tienes que recordar</b><ul>{l.summary.map(x => <li key={x}><Rich text={x} /></li>)}</ul>
        <div><a className="btn sm" href={href(`/academia/${l.id}`)}><Icon name="book" /> Repasar esta lección</a></div></div>
  const order = [...qs.filter(q => !right.includes(q)), ...right]
  return <>
    <ScoreCard correct={right.length} total={qs.length} onRetry={onAgain} />
    {weak.length > 0 && <section className="card stack"><div><h2 style={{ margin: 0 }}>Qué tienes que mejorar</h2><p className="muted" style={{ margin: '4px 0 0' }}>Empieza por el primero: es donde más has fallado.</p></div>
      {weak.slice(0, 4).map(topic)}
      {weak.length > 4 && <details><summary>{weak.length === 5 ? 'Ver el otro tema' : `Ver los otros ${weak.length - 4} temas`} que tienes que repasar</summary><div className="stack mt">{weak.slice(4).map(topic)}</div></details>}</section>}
    {strong.length > 0 && <section className="card"><h2>Lo que ya llevas bien</h2><div className="row">{strong.map(t => <span key={t.lesson.id} className="badge green" style={{ whiteSpace: 'normal' }}>{t.lesson.title}</span>)}</div></section>}
    {written.length > 0 && <section className="card"><h2>Para escribir de forma más profesional</h2><p>Estas las tienes bien y cuentan como acierto. Solo es un consejo para escribirlas mejor.</p><ul style={{ margin: 0 }}>{written.map(({ q, tip }) => <li key={q.id}>Pusiste «{ans[q.id]}». <Rich text={tip} /></li>)}</ul></section>}
    <section className="stack"><h2 style={{ margin: 0 }}><span className="section-title">Pregunta por pregunta</span></h2>
      {order.map(q => <div key={q.id} className="card stack" style={{ gap: 10 }}><div><b>{qs.indexOf(q) + 1}. {q.prompt}</b><div className="small">Tu respuesta: {ans[q.id] === undefined ? <span className="muted">sin responder</span> : <b className={right.includes(q) ? 'pos' : 'neg'}>{ans[q.id]}</b>}</div></div><Answered q={q} given={ans[q.id]} /></div>)}</section>
  </>
}

function Exam() {
  const completed = useStore(s => s.completed)
  const [lv, setLv] = useState<Level | 'mio'>('A2')
  const [n, setN] = useState(10)
  const [run, setRun] = useState<{ k: string; qs: Question[] } | null>(null)
  const pool = ALL_QUESTIONS.filter(q => lv === 'mio' ? completed[q.lesson] : q.level === lv)
  const start = () => { const k = uid(); setRun({ k, qs: shuffle(pool, k).slice(0, n) }) }
  if (run) return <Runner key={run.k} title={lv === 'mio' ? 'Examen de lo que he visto' : `Examen ${lv}`} qs={run.qs} onAgain={start} />
  return <div className="card stack"><h2>Prepara tu examen</h2><p style={{ margin: 0 }}>Contesta el examen entero; puedes volver atrás y cambiar respuestas. Al terminar verás tu nota, qué falla, qué repasar y el porqué de cada pregunta. Las comas, las mayúsculas y los apóstrofos no restan.</p>
    <div className="row" role="group" aria-label="Nivel">{LEVELS.map(l => <button key={l.id} className="chip" aria-pressed={lv === l.id} onClick={() => setLv(l.id)}>{l.id}</button>)}<button className="chip" aria-pressed={lv === 'mio'} onClick={() => setLv('mio')}>Solo lo que he visto</button></div>
    <div className="row" role="group" aria-label="Número de preguntas">{[10, 20, 30].map(x => <button key={x} className="chip" aria-pressed={n === x} onClick={() => setN(x)}>{x} preguntas</button>)}</div>
    {pool.length === 0 && <p className="callout small">Aún no has completado ninguna lección. Elige un nivel o haz primero una lección.</p>}
    <div><button className="btn primary" disabled={!pool.length} onClick={start}><Icon name="play" /> Empezar</button></div></div>
}

function Placement() {
  const [run, setRun] = useState<{ k: string; qs: Question[] } | null>(null)
  const start = () => { const k = uid(); setRun({ k, qs: LEVELS.flatMap(l => shuffle(ALL_QUESTIONS.filter(q => q.level === l.id && q.kind === 'c'), k + l.id).slice(0, 5)) }) }
  if (!run) return <div className="card stack"><h2>¿Por dónde empiezo?</h2><p style={{ margin: 0 }}>15 preguntas, de más fácil a más difícil, y te digo en qué nivel arrancar. Si no sabes una, sáltala: adivinar te colocaría mal. Es orientativa, no un certificado oficial.</p><div><button className="btn primary" onClick={start}><Icon name="play" /> Hacer la prueba</button></div></div>
  return <Runner key={run.k} title="Prueba de nivel" qs={run.qs} onAgain={start} extra={right => {
    const n = (l: Level) => right.filter(q => q.level === l).length
    const lv: Level = n('A2') < 4 ? 'A2' : n('B1') < 4 ? 'B1' : 'B2'
    const first = ALL_QUESTIONS.find(q => q.level === lv)!.lesson
    return <div className="card hero-card"><div className="eyebrow">Te recomiendo empezar en</div><h2 style={{ fontSize: '2.400rem', margin: '4px 0' }}>{LEVELS.find(l => l.id === lv)!.title}</h2><p>Aciertos: A2 {n('A2')}/5, B1 {n('B1')}/5, B2 {n('B2')}/5.</p><a className="btn" href={href(`/academia/${lv === 'A2' ? 'do-does' : first}`)}><Icon name="play" /> Ir a la primera lección</a></div>
  }} />
}

function Cards() {
  const cards = useStore(s => s.cards)
  const completed = useStore(s => s.completed)
  const [flip, setFlip] = useState(false)
  const [skip, setSkip] = useState<string[]>([])
  const today = dayKey()
  const due = WORDS.filter(w => cards[w.id] && cards[w.id].due <= today)
  const newToday = WORDS.filter(w => !cards[w.id]).sort((a, b) => +!!completed[b.lesson] - +!!completed[a.lesson]).slice(0, 10)
  const queue = [...due, ...newToday].filter(w => !skip.includes(w.id))
  const w = queue[0]
  const rate = (g: 'again' | 'hard' | 'good') => { setState(s => touch({ ...s, cards: { ...s.cards, [w.id]: review(s.cards[w.id], g) } })); setSkip(x => [...x, w.id]); setFlip(false) }
  if (!w) return <div className="stack"><Empty icon="check" title="¡Repaso hecho!">Las que te han costado volverán antes; las fáciles, dentro de unos días.</Empty><div><button className="btn primary" onClick={() => setSkip([])}><Icon name="replay" /> Seguir repasando</button></div></div>
  return <div className="stack">
    <div className="row between small muted card flat" style={{ padding: '8px 14px' }}><span>Quedan {queue.length}</span><span>{due.length} de repaso, {newToday.length} nuevas</span></div>
    <button className="card flash" onClick={() => { setFlip(!flip); if (!flip) speak(w.en) }} aria-live="polite"><span className="big">{flip ? <span lang="en">{w.en}</span> : w.es}</span><span className="muted">{flip ? w.es : '¿Cómo se dice en inglés? Toca para ver'}</span></button>
    {flip ? <div className="row" style={{ justifyContent: 'center' }}><Say text={w.en} /><button className="btn danger" onClick={() => rate('again')}>No la sabía</button><button className="btn" onClick={() => rate('hard')}>Me costó</button><button className="btn primary" onClick={() => rate('good')}>¡La sabía!</button></div> : null}
    {Object.keys(cards).length > 0 && <div><button className="btn ghost sm" onClick={() => { setState(s => ({ ...s, cards: {} })); setSkip([]); toast('Tarjetas reiniciadas') }}>Empezar las tarjetas de cero</button></div>}
  </div>
}

export function History() {
  const exams = useStore(s => s.exams)
  if (!exams.length) return <Empty icon="check" title="Aún no hay notas">Haz un examen o las preguntas de una lección y aparecerán aquí.</Empty>
  return <div className="card"><div className="table-wrap"><table><thead><tr><th>Prueba</th><th>Fecha</th><th className="r">Nota</th><th><span className="sr-only">Borrar</span></th></tr></thead><tbody>{exams.map(e => { const g = grade10(e.correct, e.total); return <tr key={e.id}><td>{e.title}</td><td>{fmtDate(e.date)}</td><td className="r"><b className={g.tone === 'ok' ? 'pos' : g.tone === 'bad' ? 'neg' : 'warn'}>{fmtScore(g.score)}</b></td><td className="r"><button className="btn ghost icon-btn" aria-label={'Borrar nota de ' + e.title} onClick={() => setState(s => ({ ...s, exams: s.exams.filter(x => x.id !== e.id) }))}><Icon name="trash" /></button></td></tr> })}</tbody></table></div></div>
}
