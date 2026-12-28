import { useSyncExternalStore } from 'react'
import { addDays, dayKey, uid } from './util'

/** Un único documento JSON en localStorage. Clave propia: en github.io se comparte almacenamiento con otras webs. */
export const STORAGE_KEY = 'academia-nuhr:v1'
export type WeekDay = 'L' | 'M' | 'X' | 'J' | 'V' | 'S' | 'D'
export interface Program { createdAt: string; why: string; goal: string; days: WeekDay[]; minutes: number; slot: string; focus: string[]; worry: string; ifSkip: string }
export interface Card { box: number; due: string }
export interface Exam { id: string; date: string; title: string; correct: number; total: number }
export interface Entry { id: string; date: string; prompt: string; text: string }
export interface Note { id: string; title: string; body: string; lesson?: string; updatedAt: string }
export interface Checkin { date: string; mood: number; energy: string; block: string; goal: string }
export interface AppState {
  v: 1
  name: string
  theme: 'light' | 'dark'
  accent: 'en-GB' | 'en-US'
  rate: number
  program?: Program
  completed: Record<string, string>
  quiz: Record<string, { correct: number; total: number }>
  talks: Record<string, { correct: number; total: number }>
  exams: Exam[]
  cards: Record<string, Card>
  checkins: Checkin[]
  diary: Entry[]
  draft: string
  notes: Note[]
  favs: string[]
  days: Record<string, number>
  lastLesson?: string
}
export const fresh = (): AppState => ({ v: 1, name: '', theme: 'light', accent: 'en-GB', rate: 0.9, completed: {}, quiz: {}, talks: {}, exams: [], cards: {}, checkins: [], diary: [], draft: '', notes: [], favs: [], days: {} })

const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x)
/** Completa los campos que falten y rechaza lo que no sea una copia de esta web. */
export function validate(input: unknown): AppState | null {
  if (!isObj(input) || input.v !== 1 || !isObj(input.completed)) return null
  const base = fresh() as unknown as Record<string, unknown>
  const out: Record<string, unknown> = { ...base, ...input }
  for (const k of Object.keys(base)) {
    const ok = Array.isArray(base[k]) ? Array.isArray(out[k]) : isObj(base[k]) ? isObj(out[k]) : typeof out[k] === typeof base[k]
    if (!ok) out[k] = base[k]
  }
  const p = out.program as Program | undefined
  if (p && !(isObj(p) && Array.isArray(p.days) && Array.isArray(p.focus) && typeof p.minutes === 'number')) delete out.program
  return out as unknown as AppState
}

const listeners = new Set<() => void>()
function load(): AppState {
  try { return validate(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')) ?? fresh() } catch { return fresh() }
}
let state = load()
export const getState = () => state
export function setState(f: (s: AppState) => AppState) {
  state = f(state)
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) } catch { window.dispatchEvent(new Event('academia:save-error')) }
  listeners.forEach(l => l())
}
export const patch = (p: Partial<AppState>) => setState(s => ({ ...s, ...p }))
export function useStore<T>(sel: (s: AppState) => T): T {
  return useSyncExternalStore(l => { listeners.add(l); return () => listeners.delete(l) }, () => sel(state))
}
if (typeof window !== 'undefined') window.addEventListener('storage', e => {
  if (e.key !== STORAGE_KEY) return
  state = load(); listeners.forEach(l => l())
})

/** Marca actividad de hoy (para la racha). */
export const touch = (s: AppState): AppState => ({ ...s, days: { ...s.days, [dayKey()]: (s.days[dayKey()] ?? 0) + 1 } })
export function streak(days: Record<string, number>, today = new Date()): number {
  let n = 0
  let d = days[dayKey(today)] ? today : addDays(today, -1)
  while (days[dayKey(d)]) { n++; d = addDays(d, -1) }
  return n
}
export const saveExam = (title: string, correct: number, total: number) =>
  setState(s => touch({ ...s, exams: [{ id: uid(), date: new Date().toISOString(), title, correct, total }, ...s.exams] }))
export const toggleFav = (id: string) => setState(s => ({ ...s, favs: s.favs.includes(id) ? s.favs.filter(x => x !== id) : [id, ...s.favs] }))
