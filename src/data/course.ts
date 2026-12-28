import { BASE } from './a1'
import { A2 } from './a2'
import { B1 } from './b1'
import { B1_EXTRA } from './b1b'
import { B2 } from './b2'
import type { Lesson, Level, Pair, Question, RawLesson, Unit } from './types'

const build = (raw: RawLesson[], level: Level): Lesson[] => raw.map(l => ({
  ...l, level,
  questions: l.questions.map((q, i): Question => q.kind === 'c'
    ? { id: `${l.id}-${i}`, kind: 'c', prompt: q.prompt, options: [q.right, ...q.wrong], answers: [q.right], why: q.why, lesson: l.id, level }
    : { id: `${l.id}-${i}`, kind: 'w', prompt: q.prompt, options: [], answers: q.answers, why: q.why, lesson: l.id, level }),
}))

const START = ['do-does', 'present-continuous', 'salvavidas', 'verguenza']
export const LESSONS: Lesson[] = [...build(BASE.filter(l => START.includes(l.id)), 'A2'), ...build(A2, 'A2'), ...build([...B1, ...B1_EXTRA], 'B1'), ...build(B2, 'B2')]
export const LEVELS: { id: Level; title: string; blurb: string }[] = [
  { id: 'A2', title: 'Nivel A2 · Soltarte', blurb: 'Contar lo que hiciste, hacer planes y viajar.' },
  { id: 'B1', title: 'Nivel B1 · Conversar', blurb: 'Experiencias, hipótesis, trabajo y opiniones.' },
  { id: 'B2', title: 'Nivel B2 · Hablar con soltura', blurb: 'Matices, historias, reuniones y debates.' },
]
const u = (id: string, level: Level, title: string, goal: string, lessons: string[]): Unit => ({ id, level, title, goal, lessons })
export const UNITS: Unit[] = [
  u('puesta-a-punto', 'A2', 'Puesta a punto', 'Refrescar lo básico y tener salida cuando no entiendes algo.', ['do-does', 'present-continuous', 'salvavidas']),
  u('pasado', 'A2', 'Contar el pasado', 'Explicar qué hiciste ayer o el verano pasado.', ['was-were', 'past-regular', 'past-irregular']),
  u('planes', 'A2', 'Hacer planes', 'Hablar del futuro y quedar con gente.', ['going-to', 'will', 'quedar', 'verguenza']),
  u('comparar', 'A2', 'Comparar y comprar', 'Elegir entre cosas y hablar de cantidades.', ['comparativos', 'superlativos', 'cantidades']),
  u('viajar', 'A2', 'Viajar sin miedo', 'Aeropuerto, hotel, médico y gente que habla deprisa.', ['aeropuerto-hotel', 'medico', 'escuchar']),
  u('experiencias', 'B1', 'Tus experiencias', 'Hablar de lo que has vivido y desde cuándo.', ['present-perfect', 'perfect-vs-past', 'for-since']),
  u('condiciones', 'B1', 'Normas y posibilidades', 'Obligaciones, consejos y todo lo que empieza por «si…».', ['obligaciones', 'primer-condicional', 'segundo-condicional']),
  u('mundo-real', 'B1', 'Trabajo y conversación', 'Correos, entrevistas y charlas con opinión propia.', ['emails', 'entrevista', 'opinar']),
  u('hilar', 'B1', 'Frases más completas', 'Dar detalles, usar la pasiva y encadenar verbos.', ['relativos', 'pasiva', 'gerundio-infinitivo']),
  u('imaginar', 'B2', 'Imaginar y deducir', 'Lo que habría pasado, lo que desearías y lo que supones.', ['tercer-condicional', 'wish', 'deducciones']),
  u('sonar-natural', 'B2', 'Sonar natural', 'Contar lo que dijo otro, phrasal verbs y salir del estancamiento.', ['estilo-indirecto', 'phrasal-verbs', 'cambiar-chip']),
  u('narrar', 'B2', 'Narrar y enlazar ideas', 'Historias con ritmo, futuro con matices y buenos conectores.', ['pasados-narrativos', 'futuros-avanzados', 'conectores']),
  u('dominio', 'B2', 'Inglés para la vida real', 'Reuniones, expresiones y debates.', ['reuniones', 'expresiones', 'debatir']),
]
export const ROUTE = UNITS.flatMap(x => x.lessons)
export const getLesson = (id: string) => LESSONS.find(l => l.id === id)
export const unitOf = (id: string) => { const i = UNITS.findIndex(x => x.lessons.includes(id)); return i < 0 ? undefined : { unit: UNITS[i], index: i } }
export const nextLesson = (done: Record<string, string>) => { const id = ROUTE.find(x => !done[x]); return id ? getLesson(id) : undefined }
export const ALL_QUESTIONS = LESSONS.flatMap(l => l.questions)

export interface Word { id: string; en: string; es: string; lesson: string; level: Level }
export const WORDS: Word[] = (() => {
  const seen = new Set<string>()
  return LESSONS.flatMap(l => l.words.map(([en, es]: Pair) => ({ id: en.toLowerCase(), en, es, lesson: l.id, level: l.level }))).filter(x => !seen.has(x.id) && !!seen.add(x.id))
})()
