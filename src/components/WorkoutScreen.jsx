// =====================================================================
//  Active workout: timer, exercises, set rows (kg / reps / done).
// =====================================================================
import { useState } from 'react'
import { Check, Dumbbell, Info, Minus, Play, Plus, RotateCcw, Trash2 } from 'lucide-react'
import { findExercise } from '../lib/data'
import { completedSets, formatCompact, newId, previousSets, workoutVolume } from '../lib/stats'
import ExercisePicker from './ExercisePicker'
import { Card, IconButton, LiveClock } from './ui'

/** Keep only digits and one decimal point. Accepts comma (Norwegian keyboards). */
const cleanNumber = (v) => {
  const s = v.replace(',', '.').replace(/[^0-9.]/g, '')
  const [whole, ...rest] = s.split('.')
  return rest.length ? `${whole}.${rest.join('')}` : whole
}

export default function WorkoutScreen({ workout, history, onChange, onFinish, onDiscard, onStart, onRepeatLast, onHowTo }) {
  const [pickerOpen, setPickerOpen] = useState(false)

  if (!workout) return <NoActiveWorkout lastWorkout={history[0]} onStart={onStart} onRepeatLast={onRepeatLast} />

  const updateExercise = (id, fn) => onChange((w) => ({ ...w, exercises: w.exercises.map((e) => (e.id === id ? fn(e) : e)) }))
  const removeExercise = (id) => onChange((w) => ({ ...w, exercises: w.exercises.filter((e) => e.id !== id) }))

  // New exercise gets as many empty sets as last time (min 1, default 3). Previous values show as placeholders.
  const addExercise = (name) => {
    const prev = previousSets(history, name)
    const count = prev?.length || 3
    const sets = Array.from({ length: count }, () => ({ id: newId(), kg: '', reps: '', done: false }))
    onChange((w) => ({ ...w, exercises: [...w.exercises, { id: newId(), name, sets }] }))
    setPickerOpen(false)
  }

  return (
    <div>
      {/* ---------- Sticky header ---------- */}
      <header className="sticky top-0 z-20 border-b border-ink-800 bg-ink-950/85 px-5 pb-4 pt-[calc(env(safe-area-inset-top)+1rem)] backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <input
              value={workout.name}
              onChange={(e) => onChange((w) => ({ ...w, name: e.target.value }))}
              aria-label="Workout name"
              className="w-full truncate rounded-md bg-transparent text-xl font-bold tracking-tight outline-none focus:bg-ink-850"
            />
            <div className="mt-0.5 flex items-center gap-2 text-sm font-medium text-brand-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" />
              <LiveClock start={workout.startTime} />
            </div>
          </div>
          <button className="btn btn-primary h-10 px-5" onClick={onFinish}>
            Finish
          </button>
        </div>
        <div className="mt-4 grid grid-cols-3 divide-x divide-ink-800 rounded-xl border border-ink-800 bg-ink-900 py-2 text-center">
          <MiniStat label="Volume" value={`${formatCompact(workoutVolume(workout))} kg`} />
          <MiniStat label="Sets" value={completedSets(workout)} />
          <MiniStat label="Exercises" value={workout.exercises.length} />
        </div>
      </header>

      {/* ---------- Exercises ---------- */}
      <div className="space-y-4 px-4 pt-4">
        {workout.exercises.length === 0 && (
          <div className="px-6 py-10 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-ink-850 text-ink-400">
              <Dumbbell size={24} />
            </div>
            <p className="mt-4 font-semibold">Add your first exercise</p>
            <p className="mt-1 text-sm text-ink-400">Pick from the library or create your own.</p>
          </div>
        )}

        {workout.exercises.map((ex) => (
          <ExerciseCard
            key={ex.id}
            exercise={ex}
            previous={previousSets(history, ex.name)}
            onUpdate={(fn) => updateExercise(ex.id, fn)}
            onRemove={() => removeExercise(ex.id)}
            onHowTo={() => onHowTo(ex.name)}
          />
        ))}

        <button
          onClick={() => setPickerOpen(true)}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-700/70 bg-brand-950/30 text-sm font-semibold text-brand-300 transition hover:border-brand-500 hover:bg-brand-950/60"
        >
          <Plus size={18} /> Add exercise
        </button>

        <button onClick={onDiscard} className="mx-auto block py-4 text-sm font-medium text-red-400/90 hover:text-red-400">
          Discard workout
        </button>
      </div>

      {pickerOpen && (
        <ExercisePicker
          alreadyAdded={workout.exercises.map((e) => e.name)}
          onPick={addExercise}
          onClose={() => setPickerOpen(false)}
        />
      )}
    </div>
  )
}

function MiniStat({ label, value }) {
  return (
    <div>
      <p className="tabular text-sm font-semibold">{value}</p>
      <p className="text-[10px] font-medium uppercase tracking-wider text-ink-500">{label}</p>
    </div>
  )
}

// ---------------------------------------------------------------------

function ExerciseCard({ exercise, previous, onUpdate, onRemove, onHowTo }) {
  const info = findExercise(exercise.name)
  const doneCount = exercise.sets.filter((s) => s.done).length

  const updateSet = (id, patch) => onUpdate((e) => ({ ...e, sets: e.sets.map((s) => (s.id === id ? { ...s, ...patch } : s)) }))

  // Ticking a set fills empty fields from last time, so you can just tap ✓ if you repeat the same weight.
  const toggleDone = (set, index) => {
    if (set.done) return updateSet(set.id, { done: false })
    const prev = previous?.[index]
    const kg = set.kg === '' && prev ? prev.kg : set.kg
    const reps = set.reps === '' && prev ? prev.reps : set.reps
    if (!(Number(reps) > 0)) return // need at least reps to complete a set
    updateSet(set.id, { kg: kg === '' ? '0' : kg, reps, done: true })
  }

  const addSet = () =>
    onUpdate((e) => {
      const last = e.sets.at(-1)
      return { ...e, sets: [...e.sets, { id: newId(), kg: last?.kg ?? '', reps: last?.reps ?? '', done: false }] }
    })

  const removeLastSet = () => onUpdate((e) => ({ ...e, sets: e.sets.slice(0, -1) }))

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center gap-2 px-4 pb-2 pt-3.5">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-brand-300">{exercise.name}</h3>
          <p className="text-xs text-ink-400">
            {info ? `${info.muscle} · ${info.equipment}` : 'Custom exercise'} · {doneCount}/{exercise.sets.length} sets
          </p>
        </div>
        <IconButton label="How to do this exercise" onClick={onHowTo}>
          <Info size={18} />
        </IconButton>
        <IconButton label="Remove exercise" onClick={onRemove} className="hover:!text-red-400">
          <Trash2 size={17} />
        </IconButton>
      </div>

      {/* Column headers */}
      <div className="grid grid-cols-[28px_1fr_64px_64px_40px] items-center gap-2 px-4 pb-1 text-[10px] font-semibold uppercase tracking-wider text-ink-500">
        <span className="text-center">Set</span>
        <span>Previous</span>
        <span className="text-center">kg</span>
        <span className="text-center">Reps</span>
        <span />
      </div>

      {/* Set rows */}
      <div className="pb-2">
        {exercise.sets.map((set, i) => {
          const prev = previous?.[i]
          return (
            <div
              key={set.id}
              className={`grid grid-cols-[28px_1fr_64px_64px_40px] items-center gap-2 px-4 py-1.5 transition ${set.done ? 'bg-brand-950/50' : ''}`}
            >
              <span className={`tabular text-center text-sm font-semibold ${set.done ? 'text-brand-400' : 'text-ink-300'}`}>{i + 1}</span>
              <span className="tabular truncate text-xs text-ink-500">{prev ? `${prev.kg} kg × ${prev.reps}` : '—'}</span>
              <SetInput value={set.kg} placeholder={prev?.kg ?? '0'} done={set.done} label={`Set ${i + 1} kg`} onChange={(v) => updateSet(set.id, { kg: v })} />
              <SetInput value={set.reps} placeholder={prev?.reps ?? '0'} done={set.done} label={`Set ${i + 1} reps`} onChange={(v) => updateSet(set.id, { reps: v })} />
              <button
                aria-label={set.done ? 'Mark set as not done' : 'Complete set'}
                onClick={() => toggleDone(set, i)}
                className={`grid h-9 w-9 place-items-center rounded-lg transition ${
                  set.done ? 'bg-brand-600 text-white shadow-glow' : 'bg-ink-800 text-ink-500 hover:bg-ink-700 hover:text-ink-200'
                }`}
              >
                <Check size={18} strokeWidth={3} />
              </button>
            </div>
          )
        })}
      </div>

      <div className="flex border-t border-ink-800">
        <button onClick={addSet} className="flex flex-1 items-center justify-center gap-1.5 py-3 text-sm font-semibold text-ink-200 transition hover:bg-ink-800/60">
          <Plus size={16} /> Add set
        </button>
        {exercise.sets.length > 1 && (
          <button
            onClick={removeLastSet}
            aria-label="Remove last set"
            className="flex items-center justify-center border-l border-ink-800 px-5 text-ink-400 transition hover:bg-ink-800/60 hover:text-ink-200"
          >
            <Minus size={16} />
          </button>
        )}
      </div>
    </Card>
  )
}

function SetInput({ value, placeholder, done, label, onChange }) {
  return (
    <input
      type="text"
      inputMode="decimal"
      aria-label={label}
      value={value}
      placeholder={String(placeholder)}
      onChange={(e) => onChange(cleanNumber(e.target.value))}
      onFocus={(e) => e.target.select()}
      className={`tabular h-9 w-full rounded-lg border text-center text-sm font-semibold outline-none transition placeholder:font-normal placeholder:text-ink-600 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/25 ${
        done ? 'border-transparent bg-transparent text-brand-200' : 'border-ink-700 bg-ink-800 text-ink-100'
      }`}
    />
  )
}

// ---------------------------------------------------------------------

function NoActiveWorkout({ lastWorkout, onStart, onRepeatLast }) {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-8 text-center">
      <div className="relative">
        <div className="absolute inset-0 rounded-3xl bg-brand-500/20 blur-2xl" />
        <div className="relative grid h-20 w-20 place-items-center rounded-3xl border border-brand-800 bg-gradient-to-br from-brand-900 to-ink-900 text-brand-300">
          <Dumbbell size={34} />
        </div>
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">No active workout</h1>
      <p className="mt-2 max-w-xs text-sm text-ink-400">Start a fresh session, or repeat your last one with the same exercises.</p>
      <div className="mt-8 w-full max-w-xs space-y-2">
        <button className="btn btn-primary w-full" onClick={onStart}>
          <Play size={16} fill="currentColor" /> Start empty workout
        </button>
        {lastWorkout && (
          <button className="btn btn-secondary w-full" onClick={onRepeatLast}>
            <RotateCcw size={16} /> Repeat “{lastWorkout.name}”
          </button>
        )}
      </div>
    </div>
  )
}
