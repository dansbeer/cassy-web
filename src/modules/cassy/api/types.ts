export type LoginResult = {
  access_token: string
  token_type: 'Bearer'
  expires_in: string
}

export type User = {
  id: string
  username: string
  email: string
  full_name?: string
  created_at: string
}

export type Wallet = {
  id: string
  name?: string
  balance?: number | string
  is_active?: boolean
}

export type Category = {
  id: string
  name?: string
  type?: 'income' | 'expense'
  icon?: string | null
}

export type Transaction = {
  id: string
  amount: string
  type: 'income' | 'expense'
  description: string
  transaction_date: string
  wallet?: Wallet
  category?: Category
}

export type ReportSummary = {
  from: string | null
  to: string | null
  income_total: number
  expense_total: number
  net_total: number
  transaction_count: number
}
