// =====================================================================
//  LiftRank – app shell.
//  Owns all state (saved workouts + the active workout) and passes it
//  down to the screens. Data is saved to localStorage automatically.
//
//  File map:
//    components/HomeScreen.jsx     – dashboard
//    components/WorkoutScreen.jsx  – active workout + set logging
//    components/HistoryScreen.jsx  – past workouts
//    components/RanksScreen.jsx    – medals + leaderboard
//    components/BottomNav.jsx      – tab bar (+ "in progress" pill)
//    components/ui.jsx             – shared building blocks
//    lib/data.js                   – exercise library, medal tiers, demo friends
//    lib/stats.js                  – calculations + formatting
//    lib/hooks.js                  – usePersistentState, useNow
// =====================================================================
import { useState } from 'react'
import BottomNav from './components/BottomNav'
import HistoryScreen from './components/HistoryScreen'
import HomeScreen from './components/HomeScreen'
import HowToSheet from './components/HowToSheet'
import RanksScreen from './components/RanksScreen'
import WorkoutScreen from './components/WorkoutScreen'
import { ConfirmDialog } from './components/ui'
import { usePersistentState } from './lib/hooks'
import { defaultWorkoutName, newId } from './lib/stats'

export default function App() {
  // history is stored newest-first
  const [history, setHistory] = usePersistentState('liftrank.history', [])
  const [activeWorkout, setActiveWorkout] = usePersistentState('liftrank.active', null)
  const [tab, setTab] = useState(activeWorkout ? 'train' : 'home')
  const [howTo, setHowTo] = useState(null) // exercise name or null
  const [confirm, setConfirm] = useState(null) // props for ConfirmDialog or null

  const navigate = (next) => {
    setTab(next)
    window.scrollTo({ top: 0 })
  }

  // ---------- Workout actions ----------

  /** Start a new workout. Pass a previous workout to copy its exercises (with empty sets). */
  function startWorkout(template) {
    const now = Date.now()
    const exercises = (template?.exercises ?? []).map((e) => ({
      id: newId(),
      name: e.name,
      sets: e.sets.map(() => ({ id: newId(), kg: '', reps: '', done: false })),
    }))
    setActiveWorkout({ id: newId(), name: template?.name ?? defaultWorkoutName(new Date(now)), startTime: now, exercises })
    navigate('train')
  }

  function finishWorkout() {
    // Only keep completed sets, and drop exercises with no completed sets
    const exercises = activeWorkout.exercises
      .map((e) => ({ ...e, sets: e.sets.filter((s) => s.done) }))
      .filter((e) => e.sets.length > 0)

    if (exercises.length === 0) {
      setConfirm({
        title: 'Nothing logged yet',
        message: 'Tick off at least one set (✓) before finishing, or discard this workout.',
        confirmLabel: 'Discard',
        cancelLabel: 'Keep training',
        danger: true,
        onConfirm: discardNow,
      })
      return
    }

    setHistory((h) => [{ ...activeWorkout, exercises, endTime: Date.now() }, ...h])
    setActiveWorkout(null)
    navigate('home')
  }

  function discardNow() {
    setActiveWorkout(null)
    navigate('home')
  }

  const askDiscard = () =>
    setConfirm({
      title: 'Discard workout?',
      message: 'Everything you logged in this session will be lost.',
      confirmLabel: 'Discard',
      danger: true,
      onConfirm: discardNow,
    })

  const askDelete = (workout) =>
    setConfirm({
      title: 'Delete workout?',
      message: `“${workout.name}” will be removed from your history and ranks.`,
      confirmLabel: 'Delete',
      danger: true,
      onConfirm: () => setHistory((h) => h.filter((w) => w.id !== workout.id)),
    })

  // ---------- Screens ----------
  const screens = {
    home: (
      <HomeScreen
        history={history}
        activeWorkout={activeWorkout}
        onStart={() => startWorkout()}
        onRepeatLast={() => startWorkout(history[0])}
        onNavigate={navigate}
      />
    ),
    train: (
      <WorkoutScreen
        workout={activeWorkout}
        history={history}
        onChange={(fn) => setActiveWorkout((w) => fn(w))}
        onFinish={finishWorkout}
        onDiscard={askDiscard}
        onStart={() => startWorkout()}
        onRepeatLast={() => startWorkout(history[0])}
        onHowTo={setHowTo}
      />
    ),
    history: <HistoryScreen history={history} onDelete={askDelete} />,
    ranks: <RanksScreen history={history} />,
  }

  return (
    <div className="min-h-screen bg-ink-950">
      {/* Phone-width column, centred on desktop */}
      <div className="relative mx-auto min-h-screen max-w-md bg-ink-950 sm:border-x sm:border-ink-800/60">
        <main className={activeWorkout && tab !== 'train' ? 'pb-40' : 'pb-24'}>{screens[tab]}</main>
        <BottomNav tab={tab} onChange={navigate} activeWorkout={activeWorkout} />
      </div>

      {howTo && <HowToSheet name={howTo} onClose={() => setHowTo(null)} />}
      {confirm && <ConfirmDialog {...confirm} onClose={() => setConfirm(null)} />}
    </div>
  )
}
