// =====================================================================
//  Ranks: your medal per exercise + leaderboard against friends.
// =====================================================================
import { useState } from 'react'
import { Crown } from 'lucide-react'
import { CORE_LIFTS, DEMO_FRIENDS, MEDAL_TIERS } from '../lib/data'
import { formatCompact, formatKg, tierFor, volumeByExercise } from '../lib/stats'
import { Card, MedalBadge, ProgressBar, ScreenHeader } from './ui'

export default function RanksScreen({ history }) {
  const [view, setView] = useState('medals')
  const volumes = volumeByExercise(history)

  // Core lifts always shown, plus anything else you've logged. Sorted by kg lifted.
  const names = [...new Set([...CORE_LIFTS, ...volumes.keys()])].sort((a, b) => (volumes.get(b) || 0) - (volumes.get(a) || 0))

  return (
    <div>
      <ScreenHeader eyebrow="Compete" title="Ranks" />

      <div className="px-5">
        {/* Segmented control */}
        <div className="grid grid-cols-2 rounded-xl border border-ink-800 bg-ink-900 p-1">
          {[
            ['medals', 'My medals'],
            ['leaderboard', 'Leaderboard'],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={`h-9 rounded-lg text-sm font-semibold transition ${view === id ? 'bg-ink-700 text-ink-100' : 'text-ink-400 hover:text-ink-200'}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-5">
          {view === 'medals' ? <Medals names={names} volumes={volumes} /> : <Leaderboard names={names} volumes={volumes} />}
        </div>
      </div>
    </div>
  )
}

function Medals({ names, volumes }) {
  return (
    <div className="space-y-5">
      {/* Tier ladder */}
      <Card className="p-4">
        <p className="eyebrow">Tiers · total kg per exercise</p>
        <div className="mt-4 grid grid-cols-5 gap-1">
          {MEDAL_TIERS.map((t) => (
            <div key={t.id} className="flex flex-col items-center gap-1.5">
              <MedalBadge tier={t} size={36} />
              <span className="text-[11px] font-semibold" style={{ color: t.color }}>
                {t.name}
              </span>
              <span className="tabular text-[10px] text-ink-500">{formatCompact(t.min)}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="divide-y divide-ink-800">
        {names.map((name) => {
          const volume = volumes.get(name) || 0
          const { current, next, progress, remaining } = tierFor(volume)
          return (
            <div key={name} className="flex items-center gap-4 p-4">
              <MedalBadge tier={current} size={44} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate font-semibold">{name}</p>
                  <p className="text-xs font-semibold" style={{ color: current?.color ?? '#7a7a7a' }}>
                    {current?.name ?? 'Unranked'}
                  </p>
                </div>
                <ProgressBar value={progress} className="mt-2" />
                <p className="tabular mt-1.5 text-xs text-ink-400">
                  {formatKg(volume)}
                  {next && <span className="text-ink-500"> · {formatKg(remaining)} to {next.name}</span>}
                  {!next && <span className="text-brand-400"> · Max rank</span>}
                </p>
              </div>
            </div>
          )
        })}
      </Card>
    </div>
  )
}

function Leaderboard({ names, volumes }) {
  const [exercise, setExercise] = useState(CORE_LIFTS[0])
  // Core lifts first (friends have data for these), then your other exercises
  const chips = [...CORE_LIFTS, ...names.filter((n) => !CORE_LIFTS.includes(n))]

  const rows = [
    { id: 'me', name: 'You', volume: volumes.get(exercise) || 0, me: true },
    ...DEMO_FRIENDS.map((f) => ({ id: f.id, name: f.name, volume: f.volumes[exercise] || 0 })),
  ].sort((a, b) => b.volume - a.volume)

  return (
    <div>
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none]">
        {chips.map((n) => (
          <button
            key={n}
            onClick={() => setExercise(n)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              exercise === n ? 'border-brand-600 bg-brand-600/15 text-brand-300' : 'border-ink-700 text-ink-300 hover:border-ink-600'
            }`}
          >
            {n}
          </button>
        ))}
      </div>

      <Card className="mt-4 divide-y divide-ink-800">
        {rows.map((r, i) => {
          const { current } = tierFor(r.volume)
          return (
            <div key={r.id} className={`flex items-center gap-3 px-4 py-3 ${r.me ? 'bg-brand-950/50' : ''}`}>
              <span className={`tabular w-6 text-center text-sm font-bold ${i === 0 ? 'text-brand-400' : 'text-ink-500'}`}>
                {i === 0 ? <Crown size={16} className="mx-auto" /> : i + 1}
              </span>
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold ${
                  r.me ? 'bg-brand-600 text-white' : 'bg-ink-700 text-ink-200'
                }`}
              >
                {r.name[0]}
              </span>
              <p className={`flex-1 truncate text-sm font-semibold ${r.me ? 'text-brand-300' : ''}`}>{r.name}</p>
              <MedalBadge tier={current} size={26} />
              <p className="tabular w-16 text-right text-sm font-semibold">{formatCompact(r.volume)}</p>
            </div>
          )
        })}
      </Card>
      <p className="mt-3 text-center text-xs text-ink-500">Friends shown are demo data until accounts are added.</p>
    </div>
  )
}
