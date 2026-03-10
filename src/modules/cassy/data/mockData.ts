import type { Activity, SpendingCard } from '../types'

export const activities: Activity[] = [
  {
    id: '1',
    title: 'tes',
    subtitle: 'default - 4 Mar',
    amount: '+Rp3.000.000',
    type: 'income',
    icon: 'in',
  },
  {
    id: '2',
    title: 'tes',
    subtitle: 'tes - 4 Mar',
    amount: '-Rp300.000',
    type: 'expense',
    icon: 'out',
  },
  {
    id: '3',
    title: 'tes',
    subtitle: 'My Income - 4 Mar',
    amount: '+Rp128.000',
    type: 'income',
    icon: 'in',
  },
  {
    id: '4',
    title: 're',
    subtitle: 'My Expense - 4 Mar',
    amount: '-Rp1.200',
    type: 'expense',
    icon: 'out',
  },
]

export const spendingCards: SpendingCard[] = [
  { label: 'Monthly income', value: 'Rp3128 rb', width: '74%' },
  { label: 'Monthly expense', value: 'Rp301 rb', width: '52%' },
]
