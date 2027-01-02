import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { getLesson, LEVELS, nextLesson, ROUTE, UNITS, unitOf } from '../data/course'
import { CHEERS, DONE } from '../data/extra'
import type { Lesson } from '../data/types'
import { href, navigate } from '../lib/router'
import { setState, touch, useStore } from '../lib/store'
import { dayKey, fmtDate, fmtScore, grade10, pick, uid } from '../lib/util'
import { Icon } from '../components/Icon'
import { askClaude } from '../components/Ask'
import { missWhy } from '../data/explica'
import { confirmDialog, Fav, PageHead, Progress, Rich, ScoreCard, toast } from '../components/ui'
import { canSpeak, Phrase, Say } from '../components/Speech'
import { Dictation, Gaps, isRight, Match, Order, QuestionView } from '../components/Practice'
import { ProgramCard } from './Program'
import { NotFound } from './More'

export function TalkReminder() {
  const last = useStore(s => s.checkins[0]?.date)
  if (last && dayKey(new Date(last)) === dayKey()) return null
  return <div className="callout mb row between"><span style={{ flex: 1, minWidth: 220 }}><b>Antes de estudiar, charla de 1 minuto.</b> Cómo estás hoy y qué quieres conseguir.</span><a className="btn primary" href={href('/confianza')}><Icon name="heart" /> Empezar la charla</a></div>
}

export function AcademyPage() {
  const completed = useStore(s => s.completed)
  const next = nextLesson(completed)
  return <div>
    <PageHead eyebrow="Formación" title="Academia" actions={next && <a className="btn primary" href={href(`/academia/${next.id}`)}><Icon name="play" /> Continuar</a>}>
      De A2 a B2 en {UNITS.length} temas. Las lecciones de confianza van dentro de cada tema, justo cuando las necesitas. {ROUTE.filter(id => completed[id]).length} de {ROUTE.length} lecciones hechas.
    </PageHead>
    <TalkReminder /><ProgramCard />
    <div className="stack">{LEVELS.map(lv => <div key={lv.id} className="stack">
      <h2 className="section-title">{lv.title}</h2>
      {UNITS.filter(u => u.level === lv.id).map(u => {
        const n = u.lessons.filter(id => completed[id]).length
        return <div key={u.id} className="card">
          <div className="row between" style={{ alignItems: 'flex-start' }}>
            <div style={{ flex: 1, minWidth: 200 }}><div className="small muted">Tema {UNITS.indexOf(u) + 1}</div><h2 style={{ margin: 0 }}>{u.title}</h2><div className="small muted">{u.goal}</div></div>
            <div style={{ width: 130 }}><div className="small muted num" style={{ textAlign: 'right' }}>{n}/{u.lessons.length}</div><Progress value={n / u.lessons.length} label={u.title} /></div>
          </div>
          <ol className="unit-list">{u.lessons.map(id => {
            const l = getLesson(id)!
            return <li key={id} className={(completed[id] ? 'done ' : '') + (id === next?.id ? 'next' : '')}><a href={href(`/academia/${id}`)}>
              <Icon name={completed[id] ? 'check' : l.confidence ? 'heart' : 'book'} /><span style={{ minWidth: 0 }}>{l.title}</span>{l.confidence && <span className="badge psy">Confianza</span>}
              <span className="small muted" style={{ marginLeft: 'auto', whiteSpace: 'nowrap' }}>{id === next?.id ? 'Siguiente' : `${l.minutes} min`}</span>
            </a></li>
          })}</ol>
        </div>
      })}
    </div>)}</div>
  </div>
}

function Dialog({ l }: { l: Lesson }) {
  const [es, setEs] = useState(true)
  const me = l.dialog[1][0]
  return <div className="stack">
    <div><button className="chip" aria-pressed={es} onClick={() => setEs(!es)}>Ver traducción</button></div>
    {l.dialog.map(([who, en, tr], i) => <div key={i} className={'line' + (who === me && l.dialog[0][0] !== me ? ' me' : '')}><Say text={en} /><div className="bubble bot"><div className="xs muted">{who}</div><b lang="en">{en}</b>{es && <div className="small muted">{tr}</div>}</div></div>)}
  </div>
}

export function LessonPage({ id }: { id: string }) {
  const l = getLesson(id)
  const doneAt = useStore(s => s.completed[id])
  const quiz = useStore(s => s.quiz[id])
  const [round, setRound] = useState(0)
  const [view, setView] = useState<'pasos' | 'todo'>('pasos')
  useEffect(() => { if (l) setState(s => s.lastLesson === id ? s : { ...s, lastLesson: id }) }, [id, l])
  if (!l) return <NotFound />
  const i = ROUTE.indexOf(id)
  const prev = ROUTE[i - 1], next = ROUTE[i + 1]
  const u = unitOf(id)!
  const quick = l.questions[0]
  const cards: [string, string, ReactNode][] = [
    ...l.explain.map((p, k): [string, string, ReactNode] => ['book', `Explicación ${k + 1} de ${l.explain.length}`, <p className="lead-p"><Rich text={p} /></p>]),
    ['sound', 'Frases clave: escucha y repite', <div className="stack" style={{ gap: 8 }}>{l.phrases.map(p => <Phrase key={p[0]} en={p[0]} es={p[1]} />)}</div>],
    ['check', 'Pregunta rápida', <Quick key={round} q={quick} />],
    ['chat', 'Así suena en una conversación', <Dialog l={l} />],
    ['edit', 'Ahora tú: completa el hueco', <Gaps key={round} items={l.gaps} lesson={l.id} />],
    ['order', 'Ahora tú: ordena la frase', <Order key={round} items={l.order} lesson={l.id} />],
    ['compare', 'Ahora tú: empareja', <Match key={round} pairs={l.words} seed={l.id} />],
    ...(canSpeak ? [['sound', 'Ahora tú: escucha y escribe', <Dictation key={round} items={l.phrases.slice(0, 3)} />] as [string, string, ReactNode]] : []),
    ['alert', 'Errores que solemos hacer', <div className="stack" style={{ gap: 8 }}>{l.mistakes.map(m => <div key={m[0]} className="phrase" style={{ gridTemplateColumns: '1fr' }}><div><div className="neg">✗ <s>{m[0]}</s></div><div className="pos">✓ <b>{m[1]}</b></div><div className="small muted">{m[2]}</div></div></div>)}</div>],
    ['list', 'Quédate con esto', <ul>{l.summary.map(s => <li key={s}>{s}</li>)}</ul>],
  ]
  const complete = () => { setState(s => touch({ ...s, completed: { ...s.completed, [id]: new Date().toISOString() } })); toast(pick(DONE, id + dayKey())) }
  const redo = async () => {
    if (!await confirmDialog({ title: 'Repetir la lección', body: 'Se borra lo que hiciste en esta lección (completada y nota) para hacerla desde cero. Tus apuntes no se tocan.', confirm: 'Borrar y repetir' })) return
    setState(s => { const c = { ...s.completed }, q = { ...s.quiz }; delete c[id]; delete q[id]; return { ...s, completed: c, quiz: q } })
    setRound(r => r + 1); window.scrollTo({ top: 0 }); toast('Lección reiniciada. ¡A por ella!')
  }
  return <article style={{ maxWidth: 900, margin: '0 auto' }}>
    <PageHead eyebrow={`Tema ${u.index + 1}: ${u.unit.title} · ${l.level}${l.confidence ? ' · Confianza' : ''} · ${l.minutes} min`} title={l.title} actions={<Fav id={'l:' + id} label={l.title} />}>{l.goal}</PageHead>
    {doneAt ? <p className="callout ok">Completada el {fmtDate(doneAt)}.{quiz && ` Nota: ${fmtScore(grade10(quiz.correct, quiz.total).score)}/10.`}</p> : <div className="motivation mb-s"><Icon name="heart" /> {pick(CHEERS, id + dayKey())}</div>}
    <div className="row between"><div className="row" role="group" aria-label="Forma de ver la lección"><button className="chip" aria-pressed={view === 'pasos'} onClick={() => setView('pasos')}>Paso a paso</button><button className="chip" aria-pressed={view === 'todo'} onClick={() => setView('todo')}>Todo seguido</button></div>
      <button className="btn ghost" onClick={() => askClaude(`Soy estudiante de inglés de nivel ${l.level} y hablo español. Estoy con la lección «${l.title}» (${l.goal}) y no entiendo bien esto: [escribe aquí tu duda]. Explícamelo de forma sencilla, con tres ejemplos y un ejercicio corto.`)}><Icon name="ai" /> Tengo una duda</button></div>
    {view === 'pasos' ? <Steps key={id + round} cards={cards} /> : cards.map(([ic, t, b]) => <section key={t} className="lesson-section card"><h2><Icon name={ic} /> {t}</h2>{b}</section>)}
    <section className="lesson-section" id="preguntas"><h2><span className="section-title">Preguntas finales</span></h2><Quiz key={id + round} l={l} /></section>
    <NoteBox key={id} l={l} />
    <div className="card row between mt pager">
      {prev ? <a className="btn ghost" href={href(`/academia/${prev}`)}>← Anterior</a> : <span />}
      <div className="row" style={{ flexWrap: 'nowrap' }}>
        {doneAt ? <button className="btn" onClick={redo}><Icon name="replay" /> Repetir</button> : <button className="btn" onClick={complete}><Icon name="check" /> Completar</button>}
        {next && <button className="btn primary" onClick={() => { if (!doneAt) complete(); navigate(`/academia/${next}`) }}>Siguiente <Icon name="chevron" /></button>}
      </div>
    </div>
  </article>
}
function Quick({ q }: { q: Lesson['questions'][0] }) { const [g, set] = useState<string>(); return <QuestionView q={q} given={g} onAnswer={set} /> }

function Steps({ cards }: { cards: [string, string, ReactNode][] }) {
  const [i, setI] = useState(0)
  const [ic, t, body] = cards[i]
  return <section className="lesson-section card step-card">
    <h2 style={{ margin: 0 }}><Icon name={ic} /> {t}</h2>
    <div className="step-dots" role="img" aria-label={`Paso ${i + 1} de ${cards.length}`}>{cards.map((c, k) => <span key={c[1]} className={k <= i ? 'on' : ''} />)}</div>
    <div className="step-body" key={i}>{body}</div>
    <div className="row between step-foot">{i > 0 ? <button className="btn ghost" onClick={() => setI(i - 1)}>← Atrás</button> : <span />}
      {i < cards.length - 1 ? <button className="btn primary" onClick={() => setI(i + 1)}>Siguiente →</button> : <button className="btn primary" onClick={() => document.getElementById('preguntas')?.scrollIntoView({ behavior: 'smooth' })}>Ir a las preguntas ↓</button>}</div>
  </section>
}

function Quiz({ l }: { l: Lesson }) {
  const [ans, setAns] = useState<Record<string, string>>({})
  const [n, setN] = useState(0)
  const qs = l.questions
  const answer = (id: string, g: string) => {
    const a = { ...ans, [id]: g }; setAns(a)
    if (Object.keys(a).length === qs.length) {
      const correct = qs.filter(q => isRight(q, a[q.id])).length
      setState(s => touch({ ...s, quiz: { ...s.quiz, [l.id]: { correct, total: qs.length } }, exams: [{ id: uid(), date: new Date().toISOString(), title: l.title, correct, total: qs.length }, ...s.exams] }))
    }
  }
  const all = Object.keys(ans).length === qs.length
  return <div className="stack">
    {qs.map((q, i) => <div key={q.id + n} className="card flat"><QuestionView q={q} index={i} given={ans[q.id]} onAnswer={g => answer(q.id, g)} /></div>)}
    {!all ? <p className="small muted card flat" style={{ margin: 0, padding: 12 }}>Responde las {qs.length} preguntas y verás tu nota sobre 10.</p>
      : <ScoreCard correct={qs.filter(q => isRight(q, ans[q.id])).length} total={qs.length} misses={qs.filter(q => !isRight(q, ans[q.id])).map(q => ({ prompt: q.prompt, given: ans[q.id], right: q.answers[0], ...missWhy(q, ans[q.id]) }))} onRetry={() => { setAns({}); setN(n + 1) }} />}
  </div>
}

function NoteBox({ l }: { l: Lesson }) {
  const notes = useStore(s => s.notes)
  const old = useMemo(() => notes.find(n => n.lesson === l.id), [notes, l.id])
  const [t, setT] = useState(old?.body ?? '')
  const save = () => {
    const n = { id: old?.id ?? uid(), title: `Apuntes: ${l.title}`, body: t, lesson: l.id, updatedAt: new Date().toISOString() }
    setState(s => ({ ...s, notes: [n, ...s.notes.filter(x => x.id !== n.id)] })); toast('Apuntes guardados en tu cuaderno')
  }
  return <section className="lesson-section card"><h2><Icon name="notebook" /> Mis apuntes</h2>
    <textarea value={t} onChange={e => setT(e.target.value)} rows={3} placeholder="Escribe con tus palabras lo que has entendido…" aria-label="Apuntes de la lección" />
    <button className="btn mt-s" disabled={!t.trim() || t === old?.body} onClick={save}>Guardar apuntes</button></section>
}
