// =====================================================================
//  Pure helper functions: volume maths, formatting, dates, medals.
//  Nothing in here touches React state, so it is easy to test/reuse.
//
//  Data shapes used across the app:
//    workout  = { id, name, startTime, endTime?, exercises: Exercise[] }
//    exercise = { id, name, sets: Set[] }
//    set      = { id, kg: string, reps: string, done: boolean }
//  (kg/reps are strings because they come straight from inputs.)
// =====================================================================
import { MEDAL_TIERS } from './data'

const DAY = 24 * 60 * 60 * 1000

export const newId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2)

// ---------- Volume ----------
export const setVolume = (s) => (s.done ? (Number(s.kg) || 0) * (Number(s.reps) || 0) : 0)
export const exerciseVolume = (e) => e.sets.reduce((t, s) => t + setVolume(s), 0)
export const workoutVolume = (w) => w.exercises.reduce((t, e) => t + exerciseVolume(e), 0)
export const completedSets = (w) => w.exercises.reduce((t, e) => t + e.sets.filter((s) => s.done).length, 0)

/** Total kg lifted per exercise name across all saved workouts. */
export function volumeByExercise(history) {
  const map = new Map()
  for (const w of history) {
    for (const e of w.exercises) map.set(e.name, (map.get(e.name) || 0) + exerciseVolume(e))
  }
  return map
}

/** Sets from the most recent time this exercise was done (history is newest-first). */
export function previousSets(history, name) {
  for (const w of history) {
    const match = w.exercises.find((e) => e.name === name)
    if (match) return match.sets
  }
  return null
}

// ---------- Medals ----------
/** Current tier, next tier and 0–1 progress towards the next one. */
export function tierFor(volume) {
  let index = -1
  MEDAL_TIERS.forEach((t, i) => {
    if (volume >= t.min) index = i
  })
  const current = MEDAL_TIERS[index] ?? null
  const next = MEDAL_TIERS[index + 1] ?? null
  const from = current ? current.min : 0
  const progress = next ? (volume - from) / (next.min - from) : 1
  return { current, next, progress, remaining: next ? next.min - volume : 0 }
}

/** The logged exercise that is closest to its next medal (for the home screen). */
export function closestMedal(history) {
  let best = null
  for (const [name, volume] of volumeByExercise(history)) {
    const t = tierFor(volume)
    if (t.next && (!best || t.progress > best.progress)) best = { name, volume, ...t }
  }
  return best
}

// ---------- Dates ----------
export function startOfDay(ts) {
  const d = new Date(ts)
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

/** Monday 00:00 of the week containing ts. */
export function startOfWeek(ts) {
  const d = new Date(startOfDay(ts))
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7))
  return d.getTime()
}

const weekdayIndex = (ts) => (new Date(ts).getDay() + 6) % 7 // Mon = 0 … Sun = 6

export function weekSummary(history, now) {
  const weekStart = startOfWeek(now)
  const thisWeek = history.filter((w) => w.startTime >= weekStart)
  const days = Array(7).fill(false)
  thisWeek.forEach((w) => (days[weekdayIndex(w.startTime)] = true))
  return {
    count: thisWeek.length,
    volume: thisWeek.reduce((t, w) => t + workoutVolume(w), 0),
    days,
    todayIndex: weekdayIndex(now),
  }
}

/** Consecutive weeks with at least one workout. An empty current week doesn't break the streak yet. */
export function weekStreak(history, now) {
  const weeks = new Set(history.map((w) => startOfWeek(w.startTime)))
  const prevWeek = (ws) => {
    const d = new Date(ws)
    d.setDate(d.getDate() - 7)
    return d.getTime()
  }
  let week = startOfWeek(now)
  if (!weeks.has(week)) week = prevWeek(week)
  let streak = 0
  while (weeks.has(week)) {
    streak++
    week = prevWeek(week)
  }
  return streak
}

export function relativeDay(ts, now) {
  const diff = Math.round((startOfDay(now) - startOfDay(ts)) / DAY)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  if (diff < 7) return `${diff} days ago`
  return new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

export function defaultWorkoutName(date) {
  const h = date.getHours()
  if (h < 12) return 'Morning workout'
  if (h < 17) return 'Afternoon workout'
  return 'Evening workout'
}

// ---------- Formatting ----------
const nf = new Intl.NumberFormat('en-US')
export const formatNumber = (n) => nf.format(Math.round(n))

/** 850 kg · 12,400 kg · 1.2M kg */
export function formatKg(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M kg`
  return `${formatNumber(n)} kg`
}

/** Short form for tight spaces: 12.4k */
export function formatCompact(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 10_000) return `${(n / 1000).toFixed(n >= 100_000 ? 0 : 1)}k`
  return formatNumber(n)
}

export function formatDuration(ms) {
  const mins = Math.max(0, Math.round(ms / 60000))
  const h = Math.floor(mins / 60)
  return h ? `${h}h ${String(mins % 60).padStart(2, '0')}m` : `${mins}m`
}

/** Stopwatch style: 04:32 or 1:04:32 */
export function formatClock(ms) {
  const s = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(s / 3600)
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const ss = String(s % 60).padStart(2, '0')
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}
