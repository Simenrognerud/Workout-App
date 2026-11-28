// =====================================================================
//  Small reusable UI building blocks used by every screen.
// =====================================================================
import { Medal, X } from 'lucide-react'
import { useNow } from '../lib/hooks'
import { formatClock } from '../lib/stats'

export function Card({ className = '', children, ...props }) {
  return (
    <div className={`card ${className}`} {...props}>
      {children}
    </div>
  )
}

/** Big page title with optional small label above and element on the right. */
export function ScreenHeader({ eyebrow, title, right }) {
  return (
    <header className="flex items-end justify-between gap-4 px-5 pb-4 pt-[calc(env(safe-area-inset-top)+1.5rem)]">
      <div className="min-w-0">
        {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
        <h1 className="truncate text-[28px] font-bold leading-tight tracking-tight">{title}</h1>
      </div>
      {right}
    </header>
  )
}

export function SectionTitle({ children, action }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-[15px] font-semibold text-ink-100">{children}</h2>
      {action}
    </div>
  )
}

export function StatTile({ icon, label, value, unit }) {
  const Icon = icon
  return (
    <Card className="p-3.5">
      <div className="flex items-center gap-1.5 text-ink-400">
        <Icon size={14} />
        <span className="text-[11px] font-medium uppercase tracking-wider">{label}</span>
      </div>
      <p className="tabular mt-2 whitespace-nowrap text-xl font-bold tracking-tight">
        {value}
        {unit && <span className="ml-1 text-xs font-medium text-ink-400">{unit}</span>}
      </p>
    </Card>
  )
}

export function ProgressBar({ value, className = '' }) {
  const pct = Math.min(100, Math.max(0, value * 100))
  return (
    <div className={`h-1.5 overflow-hidden rounded-full bg-ink-700 ${className}`}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-brand-700 to-brand-400 transition-[width] duration-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

/** Round medal. Pass a tier from MEDAL_TIERS, or null for "unranked". */
export function MedalBadge({ tier, size = 40 }) {
  if (!tier) {
    return (
      <div
        style={{ width: size, height: size }}
        className="grid shrink-0 place-items-center rounded-full border border-dashed border-ink-500 text-ink-500"
      >
        <Medal size={size * 0.45} />
      </div>
    )
  }
  return (
    <div
      title={tier.name}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 25%, ${tier.light}, ${tier.color} 55%, ${tier.dark})`,
        boxShadow: `inset 0 0 0 1px ${tier.light}55, 0 4px 14px -4px ${tier.color}`,
      }}
      className="grid shrink-0 place-items-center rounded-full text-black/60"
    >
      <Medal size={size * 0.48} strokeWidth={2.2} />
    </div>
  )
}

export function IconButton({ label, className = '', children, ...props }) {
  return (
    <button
      aria-label={label}
      title={label}
      className={`grid h-9 w-9 place-items-center rounded-full text-ink-300 transition hover:bg-ink-800 hover:text-ink-100 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

/** Live stopwatch since `start` (timestamp). */
export function LiveClock({ start, className = '' }) {
  const now = useNow(1000)
  return <span className={`tabular ${className}`}>{formatClock(now - start)}</span>
}

/** Bottom sheet (slides up on phones, centred dialog on desktop). */
export function Sheet({ title, onClose, children, footer }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0 animate-fade-in bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative flex max-h-[90vh] w-full max-w-md animate-slide-up flex-col rounded-t-3xl border border-ink-700 bg-ink-900 shadow-2xl sm:rounded-3xl">
        <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-ink-600 sm:hidden" />
        <div className="flex items-center justify-between gap-3 px-5 pb-3 pt-3">
          <h3 className="truncate text-lg font-semibold">{title}</h3>
          <IconButton label="Close" onClick={onClose} className="-mr-2">
            <X size={18} />
          </IconButton>
        </div>
        <div className="overflow-y-auto px-5 pb-5">{children}</div>
        {footer && (
          <div className="border-t border-ink-800 px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3">{footer}</div>
        )}
      </div>
    </div>
  )
}

/** Yes/no dialog. `danger` makes the confirm button red. */
export function ConfirmDialog({ title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger, onConfirm, onClose }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-6">
      <div className="absolute inset-0 animate-fade-in bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-sm animate-slide-up rounded-3xl border border-ink-700 bg-ink-900 p-6 shadow-2xl">
        <h3 className="text-lg font-semibold">{title}</h3>
        {message && <p className="mt-2 text-sm leading-relaxed text-ink-300">{message}</p>}
        <div className="mt-6 grid grid-cols-2 gap-2">
          <button className="btn btn-secondary" onClick={onClose}>
            {cancelLabel}
          </button>
          <button
            className={`btn ${danger ? 'btn-danger' : 'btn-primary'}`}
            onClick={() => {
              onConfirm()
              onClose()
            }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
