import { Clock } from 'lucide-react'

export function PlaceholderBadge({ label, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-xs border border-bronze/50 bg-bronze-dark/20 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-gold-light ${className}`}
    >
      <Clock className="h-3 w-3 shrink-0 text-gold" aria-hidden="true" />
      <span>{label}</span>
    </span>
  )
}
