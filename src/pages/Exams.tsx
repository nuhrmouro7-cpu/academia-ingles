import { useState } from 'react'
import { ALL_QUESTIONS, getLesson, LEVELS, WORDS } from '../data/course'
import type { Level, Question } from '../data/types'
import { href, navigate } from '../lib/router'
import { saveExam, setState, touch, useStore } from '../lib/store'
import { dayKey, fmtDate, fmtScore, grade10, review, shuffle, uid } from '../lib/util'
import { Icon } from '../components/Icon'
import { missWhy } from '../data/explica'
import { Empty, PageHead, ScoreCard, Tabs, toast } from '../components/ui'
import { isRight, QuestionView } from '../components/Practice'
import { Say, speak } from '../components/Speech'

export function ExamsPage({ tab }: { tab?: string }) {
  const t = tab === 'nivel' || tab === 'tarjetas' || tab === 'historial' ? tab : 'examen'
  return <div style={{ maxWidth: 900, margin: '0 auto' }}>
    <PageHead eyebrow="Comprobar" title="Exámenes y repaso">Siempre con nota sobre 10, lo que has fallado y cómo corregirlo. Repite cuantas veces quieras.</PageHead>
    <Tabs tabs={[['examen', 'Examen'], ['nivel', 'Prueba de nivel'], ['tarjetas', 'Tarjetas'], ['historial', 'Mis notas']]} value={t} onChange={x => navigate(x === 'examen' ? '/examenes' : '/examenes/' + x)} />
    {t === 'examen' ? <Exam /> : t === 'nivel' ? <Placement /> : t === 'tarjetas' ? <Cards /> : <History />}
  </div>
}

function Runner({ title, qs, onAgain, extra }: { title: string; qs: Question[]; onAgain: () => void; extra?: (right: Question[]) => React.ReactNode }) {
  const [i, setI] = useState(0)
  const [ans, setAns] = useState<Record<string, string>>({})
  const [end, setEnd] = useState(false)
  const right = qs.filter(q => ans[q.id] !== undefined && isRight(q, ans[q.id]))
  if (end) {
    const bad = qs.filter(q => !right.includes(q))
    const ls = [...new Set(bad.map(q => q.lesson))].slice(0, 5)
    return <div className="stack">{extra?.(right)}<ScoreCard correct={right.length} total={qs.length} onRetry={onAgain} misses={bad.map(q => ({ prompt: q.prompt, given: ans[q.id] ?? 'Sin responder', right: q.answers[0], ...missWhy(q, ans[q.id]) }))} />
      {ls.length > 0 && <div className="card"><h2>Lecciones para repasar</h2><div className="row">{ls.map(id => <a key={id} className="btn sm" style={{ whiteSpace: 'normal' }} href={href(`/academia/${id}`)}><Icon name="book" />{getLesson(id)!.title}</a>)}</div></div>}</div>
  }
  return <div className="card stack">
    <div className="row between small muted"><span>{title}</span><span className="num">{i + 1} de {qs.length}</span></div>
    <div className="step-dots">{qs.map((q, k) => <span key={q.id} className={ans[q.id] !== undefined || k === i ? 'on' : ''} />)}</div>
    <QuestionView key={qs[i].id} q={qs[i]} given={ans[qs[i].id]} onAnswer={g => setAns(a => ({ ...a, [qs[i].id]: g }))} />
    <div className="row between"><button className="btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>← Anterior</button>
      {i < qs.length - 1 ? <button className="btn primary" onClick={() => setI(i + 1)}>{ans[qs[i].id] === undefined ? 'Saltar' : 'Siguiente'} →</button> : <button className="btn primary" onClick={() => { saveExam(title, right.length, qs.length); setEnd(true) }}>Terminar y ver nota</button>}</div>
  </div>
}

function Exam() {
  const completed = useStore(s => s.completed)
  const [lv, setLv] = useState<Level | 'mio'>('A2')
  const [n, setN] = useState(10)
  const [run, setRun] = useState<{ k: string; qs: Question[] } | null>(null)
  const pool = ALL_QUESTIONS.filter(q => lv === 'mio' ? completed[q.lesson] : q.level === lv)
  const start = () => { const k = uid(); setRun({ k, qs: shuffle(pool, k).slice(0, n) }) }
  if (run) return <Runner key={run.k} title={lv === 'mio' ? 'Examen de lo que he visto' : `Examen ${lv}`} qs={run.qs} onAgain={start} />
  return <div className="card stack"><h2>Prepara tu examen</h2><p style={{ margin: 0 }}>Al responder cada pregunta te explico por qué es así, aciertes o falles.</p>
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
