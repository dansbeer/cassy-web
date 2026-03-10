import { ActivityCard } from '../components/ActivityCard'
import { InsightIcon, UserIcon } from '../components/icons'
import type { Activity, SpendingCard } from '../types'

type HomePageProps = {
  displayName: string
  totalBalance: string
  balanceDelta: string
  activities: Activity[]
  spendingCards: SpendingCard[]
  onSeeAll: () => void
}

export function HomePage({
  displayName,
  totalBalance,
  balanceDelta,
  activities,
  spendingCards,
  onSeeAll,
}: HomePageProps) {
  return (
    <section className="px-5 pb-12 pt-4 md:px-8">
      <div className="space-y-7 md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-8 md:space-y-0">
        <div className="space-y-7">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ffe9e0] text-cassy-primary shadow-[0_12px_30px_-22px_rgba(10,116,108,0.55)]">
                <UserIcon />
              </div>
              <div>
                <p className="text-[1.7rem] font-semibold tracking-[-0.06em] text-cassy-ink">
                  Hello, {displayName}!
                </p>
                <p className="text-sm text-cassy-muted">Cassy keeps your cash flow in view.</p>
              </div>
            </div>
            <button
              type="button"
              className="h-12 w-12 rounded-full bg-white/90 shadow-[0_18px_45px_-30px_rgba(35,58,90,0.4)]"
              aria-label="Open notifications"
            />
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-cassy-primary-dark via-cassy-primary to-cassy-accent p-6 text-white shadow-[0_30px_90px_-44px_rgba(10,116,108,0.85)]">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-xl" />
            <div className="flex items-start justify-between text-sm text-white/75">
              <span>Total balance</span>
              <button type="button" className="flex items-center gap-2 font-medium text-white">
                Account details
                <span className="text-lg leading-none">{'>'}</span>
              </button>
            </div>
            <p className="mt-8 text-[2.4rem] font-semibold tracking-[-0.07em]">{totalBalance}</p>
            <p className="mt-2 text-sm text-white/75">
              Increase <span className="font-semibold text-white">{balanceDelta}</span>
            </p>
          </div>

          <div>
            <h2 className="text-[2rem] font-semibold tracking-[-0.05em] text-cassy-ink">Spending Overview</h2>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {spendingCards.map((card) => (
                <div
                  key={card.label}
                  className="rounded-[1.8rem] bg-white p-4 shadow-[0_20px_40px_-34px_rgba(35,58,90,0.45)]"
                >
                  <p className="text-xs text-cassy-muted">{card.label}</p>
                  <p className="mt-3 text-[1.9rem] font-semibold tracking-[-0.06em] text-cassy-ink">{card.value}</p>
                  <div className="mt-4 h-2 rounded-full bg-[#e6f5df]">
                    <div className="h-full rounded-full bg-cassy-accent" style={{ width: card.width }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-7">
          <div className="flex items-center justify-between">
            <h2 className="text-[2rem] font-semibold tracking-[-0.05em] text-cassy-ink">Activity</h2>
            <button type="button" onClick={onSeeAll} className="text-sm font-semibold text-cassy-accent">
              See all
            </button>
          </div>

          <div className="rounded-[2rem] border border-cassy-line bg-white/85 p-3 shadow-[0_20px_60px_-38px_rgba(35,58,90,0.45)]">
            <div className="space-y-3 rounded-[1.6rem] border border-cassy-line/80 bg-[#fbfcfa] p-3">
              {activities.slice(0, 3).map((activity) => (
                <ActivityCard key={activity.id} activity={activity} compact />
              ))}
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-[1.8rem] border border-[#daf2d5] bg-cassy-soft p-5 shadow-[0_16px_35px_-28px_rgba(35,58,90,0.4)]">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-cassy-primary">
              <InsightIcon />
            </div>
            <div>
              <p className="font-semibold text-cassy-ink">Oops, where did my money go?</p>
              <p className="mt-1 text-sm leading-6 text-cassy-muted">
                Time to track before it vanishes again.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
