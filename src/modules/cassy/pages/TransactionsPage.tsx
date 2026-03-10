import { ActivityCard } from '../components/ActivityCard'
import type { Activity, Filter } from '../types'

type TransactionsPageProps = {
  activities: Activity[]
  filter: Filter
  onChangeFilter: (filter: Filter) => void
}

const filters: Filter[] = ['all', 'income', 'expense']

export function TransactionsPage({
  activities,
  filter,
  onChangeFilter,
}: TransactionsPageProps) {
  return (
    <section className="px-5 pb-12 pt-4 md:px-8">
      <h1 className="text-[2rem] font-semibold tracking-[-0.05em] text-cassy-ink">Transactions</h1>
      <p className="mt-2 text-sm text-cassy-muted">Filter activity by cash in and cash out.</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {filters.map((item) => {
          const active = item === filter

          return (
            <button
              key={item}
              type="button"
              onClick={() => onChangeFilter(item)}
              className={`rounded-2xl border px-5 py-3 text-sm font-semibold capitalize transition ${
                active
                  ? 'border-cassy-primary bg-cassy-primary text-white shadow-[0_20px_45px_-28px_rgba(10,116,108,0.9)]'
                  : 'border-cassy-line bg-white text-cassy-ink shadow-[0_16px_35px_-26px_rgba(35,58,90,0.3)]'
              }`}
            >
              {item}
            </button>
          )
        })}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {activities.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </div>
    </section>
  )
}
