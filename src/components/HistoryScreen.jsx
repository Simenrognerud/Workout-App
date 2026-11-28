import { useState } from 'react'
import { CalendarCheck, CalendarDays, ChevronDown, Clock, Trash2, TrendingUp } from 'lucide-react'
import { completedSets, formatCompact, formatDuration, workoutVolume } from '../lib/stats'
import { Card, ScreenHeader, StatTile } from './ui'

/** Group workouts (newest first) under "November 2026" style headings. */
function groupByMonth(history) {
  const groups = []
  for (const w of history) {
    const label = new Date(w.startTime).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
    const group = groups.at(-1)
    if (group?.label === label) group.items.push(w)
    else groups.push({ label, items: [w] })
  }
  return groups
}

export default function HistoryScreen({ history, onDelete }) {
  const [openId, setOpenId] = useState(null)
  const totalVolume = history.reduce((t, w) => t + workoutVolume(w), 0)
  const totalTime = history.reduce((t, w) => t + (w.endTime - w.startTime), 0)

  return (
    <div>
      <ScreenHeader eyebrow="Your log" title="History" />

      <div className="space-y-6 px-5">
        <div className="grid grid-cols-3 gap-3">
          <StatTile icon={CalendarCheck} label="Workouts" value={history.length} />
          <StatTile icon={TrendingUp} label="Lifted" value={formatCompact(totalVolume)} unit="kg" />
          <StatTile icon={Clock} label="Time" value={Math.round(totalTime / 3_600_000)} unit="h" />
        </div>

        {history.length === 0 && (
          <Card className="px-6 py-12 text-center">
            <CalendarDays size={28} className="mx-auto text-ink-500" />
            <p className="mt-3 font-semibold">No workouts yet</p>
            <p className="mt-1 text-sm text-ink-400">Finish a workout and it’ll be saved here.</p>
          </Card>
        )}

        {groupByMonth(history).map((group) => (
          <section key={group.label}>
            <h2 className="eyebrow mb-3">{group.label}</h2>
            <div className="space-y-3">
              {group.items.map((w) => {
                const open = openId === w.id
                const d = new Date(w.startTime)
                return (
                  <Card key={w.id} className={`overflow-hidden transition ${open ? 'border-ink-600' : ''}`}>
                    <button onClick={() => setOpenId(open ? null : w.id)} className="flex w-full items-center gap-4 p-4 text-left">
                      <div className="w-11 shrink-0 text-center">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-400">
                          {d.toLocaleDateString('en-GB', { weekday: 'short' })}
                        </p>
                        <p className="tabular text-2xl font-bold leading-none">{d.getDate()}</p>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{w.name}</p>
                        <p className="tabular mt-0.5 text-xs text-ink-400">
                          {formatDuration(w.endTime - w.startTime)} · {formatCompact(workoutVolume(w))} kg · {completedSets(w)} sets
                        </p>
                      </div>
                      <ChevronDown size={18} className={`text-ink-500 transition ${open ? 'rotate-180' : ''}`} />
                    </button>

                    {open && (
                      <div className="animate-fade-in border-t border-ink-800 px-4 pb-4 pt-3">
                        <ul className="space-y-3">
                          {w.exercises.map((e) => (
                            <li key={e.id}>
                              <p className="text-sm font-semibold text-brand-300">{e.name}</p>
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                {e.sets.map((s, i) => (
                                  <span key={s.id} className="tabular rounded-md bg-ink-800 px-2 py-1 text-xs text-ink-200">
                                    <span className="text-ink-500">{i + 1}.</span> {s.kg} kg × {s.reps}
                                  </span>
                                ))}
                              </div>
                            </li>
                          ))}
                        </ul>
                        <button
                          onClick={() => onDelete(w)}
                          className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-red-400/90 hover:text-red-400"
                        >
                          <Trash2 size={14} /> Delete workout
                        </button>
                      </div>
                    )}
                  </Card>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
