import { CalendarCheck, Check, ChevronRight, Clock, Dumbbell, Flame, Play, RotateCcw, TrendingUp, Trophy } from 'lucide-react'
import { useNow } from '../lib/hooks'
import {
  closestMedal,
  completedSets,
  formatCompact,
  formatDuration,
  formatKg,
  relativeDay,
  weekStreak,
  weekSummary,
  workoutVolume,
} from '../lib/stats'
import { Card, LiveClock, MedalBadge, ProgressBar, SectionTitle, StatTile } from './ui'

const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

function greetingFor(hour) {
  if (hour < 5) return 'Late session?'
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function HomeScreen({ history, activeWorkout, onStart, onRepeatLast, onNavigate }) {
  const now = useNow(60_000) // refresh "x days ago" etc. once a minute
  const week = weekSummary(history, now)
  const streak = weekStreak(history, now)
  const medal = closestMedal(history)
  const last = history[0]
  const date = new Date(now)

  return (
    <div className="relative">
      {/* Soft green glow behind the top of the page */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(18,184,102,0.16),transparent)]" />

      {/* ---------- Top bar ---------- */}
      <header className="relative flex items-center justify-between px-5 pt-[calc(env(safe-area-inset-top)+1.25rem)]">
        <div className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 shadow-glow">
            <Dumbbell size={18} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-bold tracking-tight">
            Lift<span className="text-brand-400">Rank</span>
          </span>
        </div>
        <button
          onClick={() => onNavigate('ranks')}
          className="flex items-center gap-1.5 rounded-full border border-ink-700 bg-ink-850 px-3 py-1.5 text-xs font-semibold text-ink-200 hover:border-ink-600"
        >
          <Flame size={14} className="text-brand-400" />
          {streak} week{streak === 1 ? '' : 's'}
        </button>
      </header>

      <div className="relative space-y-6 px-5 pt-6">
        {/* ---------- Greeting ---------- */}
        <div>
          <p className="eyebrow">
            {date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          <h1 className="mt-1 text-[30px] font-bold leading-tight tracking-tight">{greetingFor(date.getHours())}</h1>
        </div>

        {/* ---------- Hero: start / resume ---------- */}
        {activeWorkout ? (
          <div className="relative overflow-hidden rounded-3xl border border-brand-700/60 bg-gradient-to-br from-brand-900 via-ink-900 to-ink-900 p-5">
            <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-brand-500/25 blur-3xl" />
            <p className="eyebrow !text-brand-300">In progress</p>
            <h2 className="mt-1 text-2xl font-bold">{activeWorkout.name}</h2>
            <LiveClock start={activeWorkout.startTime} className="mt-2 block text-4xl font-bold tracking-tight text-brand-300" />
            <p className="mt-1 text-sm text-ink-300">
              {activeWorkout.exercises.length} exercises · {completedSets(activeWorkout)} sets done
            </p>
            <button className="btn btn-primary mt-5 w-full" onClick={() => onNavigate('train')}>
              <Play size={16} fill="currentColor" /> Resume workout
            </button>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-3xl border border-brand-800/60 bg-gradient-to-br from-brand-950 via-ink-900 to-ink-900 p-5">
            <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-brand-500/20 blur-3xl" />
            <p className="eyebrow !text-brand-300">Today</p>
            <h2 className="mt-1 text-2xl font-bold">Ready to lift?</h2>
            <p className="mt-1 text-sm text-ink-300">
              {last
                ? `Last session: ${last.name} · ${relativeDay(last.startTime, now)}`
                : 'Log your first workout and start earning medals.'}
            </p>
            <div className="mt-5 flex gap-2">
              <button className="btn btn-primary flex-1" onClick={onStart}>
                <Play size={16} fill="currentColor" /> Start workout
              </button>
              {last && (
                <button className="btn btn-secondary" onClick={onRepeatLast} title="Start with the same exercises as last time">
                  <RotateCcw size={16} /> Repeat
                </button>
              )}
            </div>
          </div>
        )}

        {/* ---------- This week ---------- */}
        <section>
          <SectionTitle
            action={<span className="text-xs text-ink-400">{week.count} of 7 days</span>}
          >
            This week
          </SectionTitle>
          <Card className="p-4">
            <div className="grid grid-cols-7 gap-1.5">
              {DAY_LABELS.map((label, i) => {
                const trained = week.days[i]
                const isToday = i === week.todayIndex
                return (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <span className={`text-[11px] font-semibold ${isToday ? 'text-ink-100' : 'text-ink-500'}`}>{label}</span>
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-full transition ${
                        trained
                          ? 'bg-brand-600 text-white shadow-glow'
                          : isToday
                            ? 'border border-brand-600/70 bg-ink-800'
                            : 'bg-ink-800'
                      }`}
                    >
                      {trained && <Check size={16} strokeWidth={3} />}
                    </span>
                  </div>
                )
              })}
            </div>
          </Card>
          <div className="mt-3 grid grid-cols-3 gap-3">
            <StatTile icon={CalendarCheck} label="Workouts" value={week.count} />
            <StatTile icon={TrendingUp} label="Volume" value={formatCompact(week.volume)} unit="kg" />
            <StatTile icon={Flame} label="Streak" value={streak} unit={streak === 1 ? 'wk' : 'wks'} />
          </div>
        </section>

        {/* ---------- Next medal ---------- */}
        <section>
          <SectionTitle
            action={
              <button onClick={() => onNavigate('ranks')} className="flex items-center text-xs font-semibold text-brand-400 hover:text-brand-300">
                All ranks <ChevronRight size={14} />
              </button>
            }
          >
            Next medal
          </SectionTitle>
          <Card className="flex items-center gap-4 p-4">
            {medal ? (
              <>
                <MedalBadge tier={medal.next} size={48} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate font-semibold">{medal.name}</p>
                    <p className="text-xs font-semibold" style={{ color: medal.next.color }}>
                      {medal.next.name}
                    </p>
                  </div>
                  <ProgressBar value={medal.progress} className="mt-2" />
                  <p className="tabular mt-1.5 text-xs text-ink-400">{formatKg(medal.remaining)} to go</p>
                </div>
              </>
            ) : (
              <>
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink-800 text-ink-400">
                  <Trophy size={20} />
                </div>
                <p className="text-sm text-ink-300">
                  Every kg you lift counts towards a medal. Bronze unlocks at 5,000 kg on any exercise.
                </p>
              </>
            )}
          </Card>
        </section>

        {/* ---------- Recent workouts ---------- */}
        <section className="pb-4">
          <SectionTitle
            action={
              history.length > 0 && (
                <button onClick={() => onNavigate('history')} className="flex items-center text-xs font-semibold text-brand-400 hover:text-brand-300">
                  See all <ChevronRight size={14} />
                </button>
              )
            }
          >
            Recent workouts
          </SectionTitle>
          {history.length === 0 ? (
            <Card className="p-6 text-center text-sm text-ink-400">Your finished workouts will show up here.</Card>
          ) : (
            <Card className="divide-y divide-ink-800">
              {history.slice(0, 3).map((w) => (
                <button
                  key={w.id}
                  onClick={() => onNavigate('history')}
                  className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition hover:bg-ink-800/50"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink-800 text-brand-400">
                    <Dumbbell size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{w.name}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-400">
                      {relativeDay(w.startTime, now)}
                      <span>·</span>
                      <Clock size={11} /> {formatDuration(w.endTime - w.startTime)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="tabular text-sm font-semibold">{formatCompact(workoutVolume(w))}</p>
                    <p className="text-[11px] text-ink-500">kg</p>
                  </div>
                </button>
              ))}
            </Card>
          )}
        </section>
      </div>
    </div>
  )
}
