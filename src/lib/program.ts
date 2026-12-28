import type { Program, WeekDay } from './store'
import { addDays } from './util'

export const WEEK_DAYS: { id: WeekDay; short: string }[] = [
  { id: 'L', short: 'Lun' }, { id: 'M', short: 'Mar' }, { id: 'X', short: 'Mié' }, { id: 'J', short: 'Jue' }, { id: 'V', short: 'Vie' }, { id: 'S', short: 'Sáb' }, { id: 'D', short: 'Dom' },
]
export const MINUTES_PER_LESSON = 25
export const weekDayOf = (d: Date): WeekDay => (['D', 'L', 'M', 'X', 'J', 'V', 'S'] as const)[d.getDay()]
export function mondayOf(d: Date): Date { const m = new Date(d.getFullYear(), d.getMonth(), d.getDate()); return addDays(m, -((m.getDay() + 6) % 7)) }

export function programStatus(p: Program, completed: Record<string, string>, total: number, now = new Date()) {
  const perWeek = Math.max(1, Math.round((p.days.length * p.minutes) / MINUTES_PER_LESSON))
  const start = mondayOf(new Date(p.createdAt))
  const weeks = Math.max(0, Math.round((mondayOf(now).getTime() - start.getTime()) / 604800000))
  const done = Object.keys(completed).length
  const monday = mondayOf(now).getTime()
  const thisWeek = Object.values(completed).filter(x => new Date(x).getTime() >= monday).length
  const weeksLeft = Math.ceil(Math.max(0, total - done) / perWeek)
  return { perWeek, weeks, done, thisWeek, weeksLeft, finish: addDays(now, weeksLeft * 7), diff: done - Math.min(total, weeks * perWeek), today: p.days.includes(weekDayOf(now)) }
}
