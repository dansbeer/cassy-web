import type { ReactNode } from 'react'

import type { Tab } from '../types'
import {
  HomeTabIcon,
  PlusIcon,
  ReportsTabIcon,
  SettingsTabIcon,
  TransactionsTabIcon,
} from './icons'

type BottomNavProps = {
  activeTab: Tab
  onChangeTab: (tab: Tab) => void
}

const navItems: { key: Tab; label: string; icon: ReactNode }[] = [
  { key: 'home', label: 'Home', icon: <HomeTabIcon /> },
  { key: 'transactions', label: 'Transactions', icon: <TransactionsTabIcon /> },
  { key: 'reports', label: 'Reports', icon: <ReportsTabIcon /> },
  { key: 'settings', label: 'Settings', icon: <SettingsTabIcon /> },
]

export function BottomNav({ activeTab, onChangeTab }: BottomNavProps) {
  return (
    <nav className="mb-8 flex items-center justify-between gap-4 rounded-[2rem] border border-white/80 bg-white/92 px-4 py-3 shadow-[0_30px_60px_-36px_rgba(35,58,90,0.55)] backdrop-blur">
      <div className="flex flex-1 items-center justify-center gap-2 sm:gap-4">
        {navItems.map((item) => (
          <NavButton
            key={item.key}
            active={activeTab === item.key}
            label={item.label}
            icon={item.icon}
            onClick={() => onChangeTab(item.key)}
          />
        ))}
      </div>

      <button
        type="button"
        className="flex h-12 w-20 items-center justify-center rounded-[1.1rem] bg-cassy-primary text-white shadow-[0_24px_40px_-28px_rgba(10,116,108,0.9)]"
        aria-label="Add transaction"
      >
        <span className="flex items-center gap-2 text-sm font-semibold">
          <PlusIcon />
          Add
        </span>
      </button>
    </nav>
  )
}

type NavButtonProps = {
  active: boolean
  icon: ReactNode
  label: string
  onClick: () => void
}

function NavButton({ active, icon, label, onClick }: NavButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-w-[4.7rem] flex-col items-center gap-1 px-1 py-1 text-center"
    >
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
          active ? 'bg-[#eef8df] text-cassy-primary' : 'text-cassy-muted'
        }`}
      >
        {icon}
      </span>
      <span className={`text-[0.72rem] font-semibold ${active ? 'text-cassy-primary' : 'text-cassy-muted'}`}>
        {label}
      </span>
    </button>
  )
}
