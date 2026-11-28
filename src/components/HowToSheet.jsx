import { Lightbulb, PlayCircle } from 'lucide-react'
import { findExercise } from '../lib/data'
import { Sheet } from './ui'

/** "How to" guide for an exercise. Set `videoUrl` in data.js to show an embedded video. */
export default function HowToSheet({ name, onClose }) {
  const info = findExercise(name)

  return (
    <Sheet title={name} onClose={onClose}>
      {/* Video area */}
      {info?.videoUrl ? (
        <iframe
          src={info.videoUrl}
          title={`${name} tutorial`}
          className="aspect-video w-full rounded-2xl border border-ink-700"
          allowFullScreen
        />
      ) : (
        <div className="grid aspect-video w-full place-items-center rounded-2xl border border-ink-700 bg-[radial-gradient(circle_at_50%_40%,rgba(18,184,102,0.18),transparent_65%)] bg-ink-850">
          <div className="text-center">
            <PlayCircle size={40} className="mx-auto text-brand-400" strokeWidth={1.5} />
            <p className="mt-2 text-xs font-medium text-ink-400">Video guide coming soon</p>
          </div>
        </div>
      )}

      {info ? (
        <>
          <div className="mt-4 flex gap-2">
            <span className="rounded-full border border-brand-700/60 bg-brand-600/10 px-3 py-1 text-xs font-semibold text-brand-300">{info.muscle}</span>
            <span className="rounded-full border border-ink-700 px-3 py-1 text-xs font-semibold text-ink-300">{info.equipment}</span>
          </div>

          <h4 className="eyebrow mt-6">Steps</h4>
          <ol className="mt-3 space-y-3">
            {info.steps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">{i + 1}</span>
                <p className="text-sm leading-relaxed text-ink-200">{step}</p>
              </li>
            ))}
          </ol>

          {info.tip && (
            <div className="mt-5 flex gap-3 rounded-xl border-l-2 border-brand-500 bg-ink-850 p-3.5">
              <Lightbulb size={18} className="shrink-0 text-brand-400" />
              <p className="text-sm text-ink-200">{info.tip}</p>
            </div>
          )}
        </>
      ) : (
        <p className="mt-4 text-sm text-ink-400">This is a custom exercise, so there’s no guide for it yet.</p>
      )}
    </Sheet>
  )
}
