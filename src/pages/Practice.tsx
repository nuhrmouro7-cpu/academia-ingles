import { useEffect, useState } from 'react'
import { DAILY, FRIENDS, PROMPTS, SOUNDS, TALKS, type Talk } from '../data/extra'
import { TOP, VERBS } from '../data/verbs'
import { href, navigate } from '../lib/router'
import { patch, saveExam, setState, touch, useStore } from '../lib/store'
import { addDays, dayKey, fmtDate, fmtScore, grade10, normalize, pick, shuffle, uid } from '../lib/util'
import { Icon } from '../components/Icon'
import { askClaude } from '../components/Ask'
import { Explain } from '../components/Explain'
import { EX_TALKS } from '../data/explica-charlas'
import { verbWhy } from '../lib/porque'
import { confirmDialog, Empty, PageHead, Rich, ScoreCard, Tabs, toast, type Miss } from '../components/ui'
import { canSpeak, Phrase, Say, speak } from '../components/Speech'
import { NotFound } from './More'

/* ---------- Inglés de hoy ---------- */
export function TodayPage() {
  const [back, setBack] = useState(0)
  const [g, setG] = useState<string>()
  const day = dayKey(addDays(new Date(), -back))
  const n = Math.floor(new Date(day + 'T12:00').getTime() / 86400000)
  const d = DAILY[n % DAILY.length], f = FRIENDS[n % FRIENDS.length]
  const go = (x: number) => { setBack(x); setG(undefined) }
  return <div style={{ maxWidth: 900, margin: '0 auto' }}>
    <PageHead eyebrow={new Date(day + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })} title="Inglés de hoy" actions={<><button className="btn" onClick={() => go(back + 1)}>← Día anterior</button>{back > 0 && <button className="btn" onClick={() => go(0)}>Hoy</button>}</>}>Dos minutos: una frase que se usa de verdad y una palabra con trampa.</PageHead>
    <div className="card hero-card"><div className="eyebrow">La frase</div><h2 lang="en" style={{ fontSize: 'clamp(2rem,6vw,3.200rem)', margin: '4px 0' }}>{d.en}</h2><p style={{ fontSize: '1.150rem' }}>{d.es} {d.use}</p>{canSpeak && <button className="btn" onClick={() => speak(d.en)}><Icon name="sound" /> Escuchar</button>}</div>
    <div className="card mt"><h2>Así se usa</h2><Phrase en={d.ex} es={d.exEs} /></div>
    <div className="card mt stack"><h2 style={{ margin: 0 }}>El falso amigo</h2><p style={{ margin: 0 }}><b className="en" lang="en" style={{ fontSize: '1.300rem' }}>{f.en}</b> se parece a «{f.looks}», pero ¿qué significa?</p>
      {shuffle([f.means, f.looks], day).map(o => <button key={o} disabled={!!g} className={'option' + (g ? o === f.means ? ' right' : o === g ? ' wrong' : '' : '')} onClick={() => { setG(o); setState(touch) }}>{o}</button>)}
      {g && <Explain ok={g === f.means} right={f.means} why={`**${f.en}** significa «${f.means}». Es un falso amigo: una palabra que engaña porque se parece a otra en español. Para decir «${f.looks}» se usa **${f.real}**.`} />}</div>
  </div>
}

/* ---------- Conversaciones ---------- */
export function TalksPage() {
  const done = useStore(s => s.talks)
  return <div><PageHead eyebrow="Practicar" title="Conversaciones">Situaciones reales. Te hablan, eliges qué contestar y ves por qué suena bien o mal.</PageHead>
    <div className="grid gauto">{TALKS.map(t => <a key={t.id} className="card tile" href={href(`/conversaciones/${t.id}`)}><span className="ic"><Icon name={t.icon} /></span><h2 style={{ margin: 0 }}>{t.title}</h2><span className="muted small">{t.place}</span><span className="row" style={{ marginTop: 'auto' }}><span className="badge psy">{t.level}</span>{done[t.id] && <span className="badge green">Nota {fmtScore(grade10(done[t.id].correct, done[t.id].total).score)}</span>}</span></a>)}</div></div>
}
export function TalkPage({ id }: { id: string }) {
  const t = TALKS.find(x => x.id === id)
  const [k, setK] = useState(0)
  return t ? <Play key={id + k} t={t} again={() => setK(k + 1)} /> : <NotFound />
}
function Play({ t, again }: { t: Talk; again: () => void }) {
  const [picks, setPicks] = useState<number[]>([])
  const [i, setI] = useState(0)
  const over = i >= t.turns.length
  const good = picks.filter((p, k) => t.turns[k].options[p][1]).length
  const choose = (o: number) => { if (picks.length === i) { setPicks([...picks, o]); if (t.turns[i].options[o][1]) speak(t.turns[i].options[o][0]) } }
  const next = () => {
    if (i + 1 === t.turns.length) { setState(s => ({ ...s, talks: { ...s.talks, [t.id]: { correct: good, total: t.turns.length } } })); saveExam('Conversación: ' + t.title, good, t.turns.length) }
    else speak(t.turns[i + 1].them)
    setI(i + 1)
  }
  const turn = t.turns[i], p = picks[i]
  const ex = EX_TALKS[t.id][i] ?? []
  const best = turn ? turn.options.findIndex(o => o[1]) : -1
  return <div style={{ maxWidth: 820, margin: '0 auto' }}>
    <PageHead eyebrow={`Conversación ${t.level}`} title={t.title} actions={<a className="btn" href={href('/conversaciones')}>← Todas</a>}>{t.place}</PageHead>
    <div className="card stack">
      {t.turns.slice(0, i + 1).map((x, k) => <div key={k} className="stack">
        <div className="line"><Say text={x.them} /><div className="bubble bot"><div className="xs muted">{t.who}</div><b lang="en">{x.them}</b><div className="small muted">{x.es}</div></div></div>
        {picks[k] !== undefined && (k < i || x.options[picks[k]][1]) && <div className="line me"><Say text={x.options.find(o => o[1])![0]} /><div className="bubble me" lang="en">{x.options.find(o => o[1])![0]}</div></div>}
      </div>)}
      {!over && <div className="stack" style={{ gap: 8 }}><b>¿Qué contestas?</b>
        {shuffle(turn.options.map((o, n) => ({ o, n })), t.id + i).map(({ o, n }) => <button key={n} lang="en" className={'option' + (p !== undefined ? o[1] ? ' right' : n === p ? ' wrong' : '' : '')} disabled={p !== undefined} onClick={() => choose(n)}>{o[0]}</button>)}
        {p !== undefined && <><Explain ok={turn.options[p][1]} right={turn.options[best][0]} why={ex[best]} picked={turn.options[p][0]} others={turn.options.flatMap((o, n) => o[1] ? [] : [{ option: o[0], why: ex[n] }])} /><div><button className="btn primary" onClick={next}>{i + 1 < t.turns.length ? 'Seguir la conversación' : 'Ver mi nota'}</button></div></>}</div>}
    </div>
    {over && <div className="mt"><ScoreCard correct={good} total={t.turns.length} onRetry={again} misses={picks.flatMap((x, k): Miss[] => t.turns[k].options[x][1] ? [] : [{ prompt: t.turns[k].them, given: t.turns[k].options[x][0], right: t.turns[k].options.find(o => o[1])![0], why: EX_TALKS[t.id][k][t.turns[k].options.findIndex(o => o[1])], whyNot: EX_TALKS[t.id][k][x] }])}><a className="btn" href={href('/conversaciones')}>Otra conversación</a></ScoreCard></div>}
  </div>
}

/* ---------- Pronunciación ---------- */
export function SoundsPage() {
  const [id, setId] = useState(SOUNDS[0].id)
  const s = SOUNDS.find(x => x.id === id)!
  return <div style={{ maxWidth: 900, margin: '0 auto' }}><PageHead eyebrow="Practicar" title="Pronunciación">Sonidos que a quienes hablamos español nos suenan iguales. Escucha, repite en voz alta y ponte a prueba.</PageHead>
    <Tabs tabs={SOUNDS.map(x => [x.id, x.title] as [string, string])} value={id} onChange={setId} />
    <div className="card"><h2>{s.title}</h2><p>{s.tip}</p><div className="grid g2" style={{ gap: 8 }}>{s.pairs.flatMap(p => [<Phrase key={p[0]} en={p[0]} es={p[1]} />, <Phrase key={p[2]} en={p[2]} es={p[3]} />])}</div></div>
    {canSpeak ? <Ear key={id} s={s} /> : <p className="callout mt">Este navegador no puede leer en voz alta. Prueba con Chrome, Edge o Safari.</p>}
    <p className="card small muted mt">El audio usa la voz de tu dispositivo. Si no suena, revisa el volumen. En Windows puedes añadir más voces en Configuración, Hora e idioma, Voz.</p></div>
}
function Ear({ s }: { s: typeof SOUNDS[0] }) {
  const [k, setK] = useState(uid)
  const [a, setA] = useState<string[]>([])
  const [i, setI] = useState(0)
  const qs = shuffle([...s.pairs, ...s.pairs], k).slice(0, 6).map((p, i) => ({ p, w: shuffle([p[0], p[2]], k + i)[0] }))
  if (i >= qs.length) { const ok = qs.filter((q, n) => q.w === a[n]).length; return <div className="mt"><ScoreCard correct={ok} total={qs.length} onRetry={() => { setK(uid()); setA([]); setI(0) }} misses={qs.flatMap((q, n) => q.w === a[n] ? [] : [{ prompt: `Sonaba «${q.w}»`, given: a[n], right: q.w, why: s.tip }])} /></div> }
  const { p, w } = qs[i], got = a[i], ok = got === w
  const [other, es, otherEs] = w === p[0] ? [p[2], p[1], p[3]] : [p[0], p[3], p[1]]
  const choose = (x: string) => { const n = [...a, x]; setA(n); if (n.length === qs.length) saveExam('Oído: ' + s.title, qs.filter((q, m) => q.w === n[m]).length, qs.length) }
  return <div className="card mt stack"><h2 style={{ margin: 0 }}>¿Qué oyes?</h2><div className="small muted">Audio {i + 1} de {qs.length}</div><div><button className="btn primary" onClick={() => speak(w)}><Icon name="sound" /> Escuchar</button></div>
    <div className="grid g2">{[0, 2].map(x => <button key={x} disabled={got !== undefined} className={'option' + (got !== undefined ? p[x] === w ? ' right' : p[x] === got ? ' wrong' : '' : '')} onClick={() => choose(p[x])}><b lang="en">{p[x]}</b> <span className="muted">{p[x + 1]}</span></button>)}</div>
    {got !== undefined && <><Explain ok={ok} right={w} why={`Ha sonado **${w}** (${es}), no **${other}** (${otherEs}). ${s.tip}`}><div className="row"><button className="btn sm" onClick={() => speak(w)}><Icon name="sound" /> {w}</button><button className="btn sm" onClick={() => speak(other)}><Icon name="sound" /> {other}</button></div></Explain>
      <div><button className="btn primary" onClick={() => setI(i + 1)}>{i + 1 < qs.length ? 'Siguiente audio' : 'Ver mi nota'}</button></div></>}</div>
}

/* ---------- Verbos ---------- */
export function VerbsPage() {
  const [tab, setTab] = useState<'lista' | 'entrenar'>('lista')
  const [q, setQ] = useState('')
  const n = q.toLowerCase().trim()
  const list = VERBS.filter(v => v.some(x => x.includes(n)))
  return <div style={{ maxWidth: 960, margin: '0 auto' }}><PageHead eyebrow="Practicar" title="Verbos irregulares">Los {VERBS.length} que más se usan. Empieza por los {TOP.length} esenciales.</PageHead>
    <Tabs tabs={[['lista', 'Lista con audio'], ['entrenar', 'Entrenador']]} value={tab} onChange={setTab} />
    {tab === 'lista' ? <div className="card stack"><input placeholder="Buscar en español o en inglés…" aria-label="Buscar verbo" value={q} onChange={e => setQ(e.target.value)} />
      <div className="table-wrap"><table><thead><tr><th>Verbo</th><th>Pasado</th><th>Participio</th><th>Significado</th><th className="hide-sm">Audio</th></tr></thead><tbody>{list.map(v => <tr key={v[0]}><td lang="en"><b>{v[0]}</b></td><td lang="en">{v[1]}</td><td lang="en">{v[2]}</td><td>{v[3]}</td><td className="hide-sm">{v[0] === 'read' ? <span className="small muted">ried, red, red</span> : <Say text={v.slice(0, 3).join(', ').replaceAll('/', ', ')} label={'Escuchar ' + v[0]} />}</td></tr>)}</tbody></table></div>{!list.length && <p className="muted">No está en la lista: puede que sea regular y lleve -ed.</p>}</div> : <Trainer />}</div>
}
function Trainer() {
  const [all, setAll] = useState(false)
  const [k, setK] = useState(uid)
  const [i, setI] = useState(0)
  const [a, setA] = useState(''); const [b, setB] = useState('')
  const [shown, setShown] = useState(false)
  const [miss, setMiss] = useState<Miss[]>([])
  const list = shuffle(all ? VERBS : VERBS.filter(v => TOP.includes(v[0])), k).slice(0, 10)
  const reset = (x = all) => { setAll(x); setK(uid()); setI(0); setA(''); setB(''); setShown(false); setMiss([]) }
  if (i >= list.length) return <ScoreCard correct={list.length - miss.length} total={list.length} misses={miss} onRetry={() => reset()} />
  const v = list[i]
  const good = (x: string, sol: string) => sol.split('/').includes(normalize(x)) || normalize(x) === normalize(sol)
  const ok = good(a, v[1]) && good(b, v[2])
  const w = verbWhy(v, a, b)
  return <form className="card stack" onSubmit={e => { e.preventDefault(); if (!shown) { setShown(true); if (!ok) setMiss(m => [...m, { prompt: `${v[0]} (${v[3]})`, given: `${a || '…'}, ${b || '…'}`, right: `${v[1]}, ${v[2]}`, why: w.why, whyNot: w.fix }]) } else { if (i + 1 === list.length) saveExam('Verbos irregulares', list.length - miss.length, list.length); setI(i + 1); setA(''); setB(''); setShown(false) } }}>
    <div className="row" role="group" aria-label="Qué verbos"><button type="button" className="chip" aria-pressed={!all} onClick={() => reset(false)}>Los {TOP.length} esenciales</button><button type="button" className="chip" aria-pressed={all} onClick={() => reset(true)}>Todos</button></div>
    <div className="small muted">Verbo {i + 1} de {list.length}</div><div><span style={{ font: '700 2.400rem var(--display)' }} lang="en">{v[0]}</span> <span className="muted">{v[3]}</span></div>
    <div className="grid g2"><label className="field">Pasado<input id="verbo-pasado" value={a} disabled={shown} onChange={e => setA(e.target.value)} autoCapitalize="off" autoCorrect="off" spellCheck={false} /></label><label className="field">Participio<input value={b} disabled={shown} onChange={e => setB(e.target.value)} autoCapitalize="off" autoCorrect="off" spellCheck={false} /></label></div>
    {shown && <Explain ok={ok} right={`${v[0]}, ${v[1]}, ${v[2]}`} why={w.why}>{w.fix && <div className="explain-part mine"><b>Qué ha fallado</b><p><Rich text={w.fix} /></p></div>}</Explain>}
    <div><button className="btn primary">{!shown ? 'Comprobar' : i + 1 < list.length ? 'Siguiente' : 'Ver mi nota'}</button></div></form>
}

/* ---------- Diario ---------- */
export function DiaryPage() {
  const diary = useStore(s => s.diary), draft = useStore(s => s.draft)
  const [n, setN] = useState(0)
  const base = PROMPTS.indexOf(pick(PROMPTS, dayKey()))
  const [en, es] = PROMPTS[(base + n) % PROMPTS.length]
  const words = draft.trim() ? draft.trim().split(/\s+/).length : 0
  const ask = (p: string, t: string) => askClaude(`Soy estudiante de inglés (nivel entre A2 y B2) y hablo español. Corrige este texto que he escrito sobre «${p}». Dime primero lo que está bien, luego los errores explicados de forma sencilla y, al final, una versión natural:\n\n${t}`)
  return <div style={{ maxWidth: 900, margin: '0 auto' }}><PageHead eyebrow="Practicar" title="Diario en inglés">Tres o cuatro frases bastan. Sin diccionario al principio: escribe con lo que tengas.</PageHead>
    <div className="card stack"><div className="row between"><div style={{ flex: 1, minWidth: 200 }}><h2 lang="en" style={{ margin: 0 }}>{en}</h2><span className="muted">{es}</span></div><button className="btn" onClick={() => setN(n + 1)}><Icon name="replay" /> Otra pregunta</button></div>
      <textarea rows={7} lang="en" value={draft} onChange={e => patch({ draft: e.target.value })} placeholder="Today I…" aria-label="Tu texto en inglés" />
      <div className="row"><button className="btn primary" disabled={!words} onClick={() => { setState(s => touch({ ...s, draft: '', diary: [{ id: uid(), date: new Date().toISOString(), prompt: en, text: draft.trim() }, ...s.diary] })); toast('Guardado en tu diario') }}>Guardar</button><button className="btn" disabled={!words} onClick={() => ask(en, draft)}><Icon name="ai" /> Que me lo corrija Claude</button><span className="small muted">{words} palabras</span></div></div>
    <div className="stack mt">{diary.length ? diary.map(d => <div key={d.id} className="card"><div className="row between"><div><b lang="en">{d.prompt}</b><div className="small muted">{fmtDate(d.date)}</div></div><div className="row"><button className="btn sm" onClick={() => ask(d.prompt, d.text)}><Icon name="ai" /> Corregir</button><button className="btn ghost icon-btn" aria-label="Borrar texto" onClick={async () => { if (await confirmDialog({ title: 'Borrar este texto', body: 'No se podrá recuperar.', confirm: 'Borrar' })) setState(s => ({ ...s, diary: s.diary.filter(x => x.id !== d.id) })) }}><Icon name="trash" /></button></div></div><p lang="en" style={{ whiteSpace: 'pre-wrap', margin: '10px 0 0' }}>{d.text}</p></div>) : <Empty icon="journal" title="Tu diario está en blanco">Lo que guardes aparecerá aquí. Dentro de un mes, relee el primero.</Empty>}</div></div>
}

/* ---------- Cuaderno ---------- */
export function NotesPage() {
  const notes = useStore(s => s.notes)
  const [id, setId] = useState<string | null>(null)
  const n = notes.find(x => x.id === id)
  useEffect(() => { if (id && !n) setId(null) }, [id, n])
  const add = () => { const x = { id: uid(), title: 'Nota nueva', body: '', updatedAt: new Date().toISOString() }; setState(s => ({ ...s, notes: [x, ...s.notes] })); setId(x.id) }
  const upd = (p: { title?: string; body?: string }) => setState(s => ({ ...s, notes: s.notes.map(x => x.id === id ? { ...x, ...p, updatedAt: new Date().toISOString() } : x) }))
  return <div><PageHead eyebrow="Practicar" title="Cuaderno" actions={<button className="btn primary" onClick={add}><Icon name="plus" /> Nota nueva</button>}>Tus apuntes. Se guardan solos mientras escribes.</PageHead>
    {!notes.length ? <Empty icon="notebook" title="Aún no hay notas">Crea una o guarda apuntes desde cualquier lección.</Empty> : <div className="split"><div className="card" style={{ padding: 8 }}>{notes.map(x => <button key={x.id} className={'option' + (x.id === id ? ' sel' : '')} style={{ marginBottom: 6 }} onClick={() => setId(x.id)}><span style={{ minWidth: 0 }}><b>{x.title || 'Sin título'}</b><br /><span className="small muted">{fmtDate(x.updatedAt)}</span></span></button>)}</div>
      <div className="card stack">{n ? <><input value={n.title} onChange={e => upd({ title: e.target.value })} aria-label="Título" /><textarea rows={12} value={n.body} onChange={e => upd({ body: e.target.value })} aria-label="Texto de la nota" /><div className="row between">{n.lesson ? <button className="btn sm" onClick={() => navigate('/academia/' + n.lesson)}>Ir a la lección</button> : <span />}<button className="btn danger" onClick={async () => { if (await confirmDialog({ title: 'Borrar la nota', body: `«${n.title}» se borrará del todo.`, confirm: 'Borrar' })) setState(s => ({ ...s, notes: s.notes.filter(x => x.id !== n.id) })) }}><Icon name="trash" /> Borrar</button></div></> : <p className="muted">Elige una nota para leerla o cambiarla.</p>}</div></div>}</div>
}
