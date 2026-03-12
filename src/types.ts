export type Tab = 'home' | 'transactions' | 'reports' | 'settings'

export type Filter = 'all' | 'income' | 'expense'

export type Activity = {
  id: string
  title: string
  subtitle: string
  amount: string
  type: 'income' | 'expense'
  icon: 'in' | 'out'
}

export type SpendingCard = {
  label: string
  value: string
  width: string
}
