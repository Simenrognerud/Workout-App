import { ChevronRight, Dumbbell, History, House, Trophy } from 'lucide-react'
import { LiveClock } from './ui'

// Add a tab here (and a matching screen in App.jsx) to add a new page.
const TABS = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'train', label: 'Workout', icon: Dumbbell },
  { id: 'history', label: 'History', icon: History },
  { id: 'ranks', label: 'Ranks', icon: Trophy },
]

export default function BottomNav({ tab, onChange, activeWorkout }) {
  const showBar = activeWorkout && tab !== 'train'

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md">
      {/* "Workout in progress" pill, visible on other tabs so you can jump back */}
      {showBar && (
        <div className="px-3 pb-2">
          <button
            onClick={() => onChange('train')}
            className="flex w-full animate-slide-up items-center gap-3 rounded-2xl border border-brand-700/60 bg-gradient-to-r from-brand-900 to-ink-900 px-4 py-3 text-left shadow-glow"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-400" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{activeWorkout.name}</p>
              <p className="text-xs text-brand-300">
                In progress · <LiveClock start={activeWorkout.startTime} />
              </p>
            </div>
            <span className="flex items-center text-sm font-semibold text-brand-300">
              Resume <ChevronRight size={16} />
            </span>
          </button>
        </div>
      )}

      <nav className="border-t border-ink-800 bg-ink-950/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl">
        <ul className="grid grid-cols-4">
          {TABS.map(({ id, label, icon }) => {
            const Icon = icon
            const active = tab === id
            return (
              <li key={id}>
                <button
                  onClick={() => onChange(id)}
                  className={`relative flex h-16 w-full flex-col items-center justify-center gap-1 text-[11px] font-medium transition ${
                    active ? 'text-brand-400' : 'text-ink-400 hover:text-ink-200'
                  }`}
                >
                  {active && <span className="absolute top-0 h-0.5 w-8 rounded-full bg-brand-500" />}
                  <Icon size={22} strokeWidth={active ? 2.3 : 1.8} />
                  {label}
                  {id === 'train' && activeWorkout && !active && (
                    <span className="absolute right-[calc(50%-18px)] top-3 h-2 w-2 rounded-full bg-brand-500 ring-2 ring-ink-950" />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
