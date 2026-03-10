import type { Activity } from '../types'

type ActivityCardProps = {
  activity: Activity
  compact?: boolean
}

export function ActivityCard({ activity, compact = false }: ActivityCardProps) {
  const positive = activity.type === 'income'

  return (
    <article
      className={`flex items-center gap-3 rounded-[1.5rem] border border-cassy-line bg-white px-4 shadow-[0_16px_30px_-28px_rgba(35,58,90,0.45)] ${
        compact ? 'py-3' : 'py-4'
      }`}
    >
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-full ${
          positive ? 'bg-[#edfdf2] text-cassy-accent' : 'bg-[#f4edff] text-[#2dc66d]'
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.1">
          {activity.icon === 'in' ? (
            <path d="m7 14 5-5 5 5M8 9h9v9" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="m7 10 5 5 5-5M8 15h9V6" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[1.05rem] font-semibold tracking-[-0.03em] text-cassy-ink">
          {activity.title}
        </p>
        <p className="mt-1 text-sm text-cassy-muted">{activity.subtitle}</p>
      </div>

      <p
        className={`text-right text-[1.05rem] font-semibold tracking-[-0.04em] ${
          positive ? 'text-[#67cb7d]' : 'text-cassy-muted'
        }`}
      >
        {activity.amount}
      </p>
    </article>
  )
}
