import { useState } from 'react'
import { Check, ChevronRight, Plus, Search } from 'lucide-react'
import { EXERCISES, MUSCLE_GROUPS } from '../lib/data'
import { Sheet } from './ui'

/** Bottom sheet for choosing an exercise from the library (or creating a custom one). */
export default function ExercisePicker({ alreadyAdded, onPick, onClose }) {
  const [query, setQuery] = useState('')
  const [muscle, setMuscle] = useState('All')

  const q = query.trim().toLowerCase()
  const results = EXERCISES.filter(
    (e) => (muscle === 'All' || e.muscle === muscle) && (!q || e.name.toLowerCase().includes(q)),
  )
  const exactMatch = EXERCISES.some((e) => e.name.toLowerCase() === q)

  return (
    <Sheet title="Add exercise" onClose={onClose}>
      <div className="relative">
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" />
        <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search exercises" className="field pl-9" />
      </div>

      {/* Muscle filter chips */}
      <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none]">
        {MUSCLE_GROUPS.map((m) => (
          <button
            key={m}
            onClick={() => setMuscle(m)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              muscle === m ? 'border-brand-600 bg-brand-600/15 text-brand-300' : 'border-ink-700 text-ink-300 hover:border-ink-600'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <ul className="mt-3 divide-y divide-ink-800">
        {/* Custom exercise option when the search doesn't match a library name exactly */}
        {q && !exactMatch && (
          <li>
            <button onClick={() => onPick(query.trim())} className="flex w-full items-center gap-3 py-3 text-left">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600/15 text-brand-400">
                <Plus size={18} />
              </span>
              <span className="text-sm">
                Create <span className="font-semibold">“{query.trim()}”</span>
              </span>
            </button>
          </li>
        )}

        {results.map((e) => {
          const added = alreadyAdded.includes(e.name)
          return (
            <li key={e.name}>
              <button onClick={() => onPick(e.name)} className="group flex w-full items-center gap-3 py-3 text-left">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-800 text-xs font-bold text-ink-300">
                  {e.name.slice(0, 2).toUpperCase()}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold group-hover:text-brand-300">{e.name}</span>
                  <span className="text-xs text-ink-400">
                    {e.muscle} · {e.equipment}
                  </span>
                </span>
                {added ? <Check size={16} className="text-brand-400" /> : <ChevronRight size={16} className="text-ink-600" />}
              </button>
            </li>
          )
        })}

        {results.length === 0 && !q && <li className="py-8 text-center text-sm text-ink-400">No exercises in this group yet.</li>}
      </ul>
    </Sheet>
  )
}
