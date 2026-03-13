import { useEffect, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'

import {
  getMonthlyReport,
  getUser,
  listTransactions,
  listWallets,
  login,
  register,
  setAuthToken,
} from './api/client'
import type {
  ReportSummary,
  Transaction as ApiTransaction,
  User as ApiUser,
  Wallet as ApiWallet,
} from './api/types'
import { SidebarLayout } from './components/SidebarLayout'
import { DashboardPage } from './pages/DashboardPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { ReportsPage } from './pages/ReportsPage'
import { SettingsPage } from './pages/SettingsPage'
import { TransactionsPage } from './pages/TransactionsPage'
import type { Filter, Tab } from './types'

type Session = {
  token: string
  userId: string
  username: string
}

const STORAGE_KEY = 'cassy_auth_token'

function parseJwt(token: string): { sub: string; username: string } | null {
  const payload = token.split('.')[1]
  if (!payload) {
    return null
  }

  try {
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/')
    const json = atob(normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), '='))
    const decoded = JSON.parse(json) as { sub?: unknown; username?: unknown }

    if (typeof decoded.sub !== 'string' || typeof decoded.username !== 'string') {
      return null
    }

    return { sub: decoded.sub, username: decoded.username }
  } catch {
    return null
  }
}

export function CassyApp() {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<ApiUser | null>(null)
  const [wallets, setWallets] = useState<ApiWallet[]>([])
  const [transactions, setTransactions] = useState<ApiTransaction[]>([])
  const [report, setReport] = useState<ReportSummary | null>(null)
  const [authError, setAuthError] = useState<string | null>(null)
  const [syncError, setSyncError] = useState<string | null>(null)
  const [isAuthLoading, setIsAuthLoading] = useState(false)
  const [isSyncing, setIsSyncing] = useState(false)
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [filter, setFilter] = useState<Filter>('all')

  const isSignedIn = session !== null
  const navigate = useNavigate()
  const location = useLocation()

  const dashboardDummy = {
    displayName: 'Steve',
    userEmail: 'steve@example.com',
    totalBalance: 'Rp. 2.000.000,00',
    income: 'Rp. 2.000.000,00',
    expense: 'Rp. 2.000.000,00',
    savings: 'Rp. 2.000.000,00',
  }

  const transactionFallback: ApiTransaction[] = [
    {
      id: 'dummy-income-1',
      amount: '2500000',
      type: 'income',
      description: 'Salary payout',
      transaction_date: '2026-02-01',
      wallet: { id: 'wallet-1', name: 'Main Wallet' },
      category: { id: 'cat-income-1', name: 'Salary', type: 'income' },
    },
    {
      id: 'dummy-income-2',
      amount: '350000',
      type: 'income',
      description: 'Project bonus',
      transaction_date: '2026-02-05',
      wallet: { id: 'wallet-1', name: 'Main Wallet' },
      category: { id: 'cat-income-2', name: 'Bonus', type: 'income' },
    },
    {
      id: 'dummy-income-3',
      amount: '120000',
      type: 'income',
      description: 'Dividends',
      transaction_date: '2026-02-08',
      wallet: { id: 'wallet-2', name: 'Savings Wallet' },
      category: { id: 'cat-income-3', name: 'Investments', type: 'income' },
    },
    {
      id: 'dummy-income-4',
      amount: '450000',
      type: 'income',
      description: 'Freelance UI kit',
      transaction_date: '2026-02-12',
      wallet: { id: 'wallet-1', name: 'Main Wallet' },
      category: { id: 'cat-income-4', name: 'Freelance', type: 'income' },
    },
    {
      id: 'dummy-income-5',
      amount: '98000',
      type: 'income',
      description: 'Refund',
      transaction_date: '2026-02-15',
      wallet: { id: 'wallet-3', name: 'Cash Wallet' },
      category: { id: 'cat-income-5', name: 'Refund', type: 'income' },
    },
    {
      id: 'dummy-expense-1',
      amount: '150000',
      type: 'expense',
      description: 'Cafe meetup',
      transaction_date: '2026-02-02',
      wallet: { id: 'wallet-1', name: 'Main Wallet' },
      category: { id: 'cat-expense-1', name: 'Cafe & Restaurants', type: 'expense' },
    },
    {
      id: 'dummy-expense-2',
      amount: '450000',
      type: 'expense',
      description: 'Groceries',
      transaction_date: '2026-02-06',
      wallet: { id: 'wallet-1', name: 'Main Wallet' },
      category: { id: 'cat-expense-2', name: 'Food & Groceries', type: 'expense' },
    },
    {
      id: 'dummy-expense-3',
      amount: '90000',
      type: 'expense',
      description: 'Movie night',
      transaction_date: '2026-02-09',
      wallet: { id: 'wallet-3', name: 'Cash Wallet' },
      category: { id: 'cat-expense-3', name: 'Entertainment', type: 'expense' },
    },
    {
      id: 'dummy-expense-4',
      amount: '250000',
      type: 'expense',
      description: 'Ride hailing',
      transaction_date: '2026-02-13',
      wallet: { id: 'wallet-1', name: 'Main Wallet' },
      category: { id: 'cat-expense-4', name: 'Transportation', type: 'expense' },
    },
    {
      id: 'dummy-expense-5',
      amount: '320000',
      type: 'expense',
      description: 'Monthly subscription',
      transaction_date: '2026-02-16',
      wallet: { id: 'wallet-2', name: 'Savings Wallet' },
      category: { id: 'cat-expense-5', name: 'Subscription', type: 'expense' },
    },
  ]

  const handleSignOut = () => {
    localStorage.removeItem(STORAGE_KEY)
    setAuthToken(null)
    setSession(null)
    setUser(null)
    setWallets([])
    setTransactions([])
    setReport(null)
    setAuthError(null)
    setSyncError(null)
    setActiveTab('home')
    setFilter('all')
    navigate('/', { replace: true })
  }

  const loadDashboardData = async (activeSession: Session) => {
    setIsSyncing(true)
    setSyncError(null)

    try {
      const currentMonth = new Date().toISOString().slice(0, 7)
      const [userProfile, walletList, transactionList, reportSummary] = await Promise.all([
        getUser(activeSession.userId, activeSession.token),
        listWallets(activeSession.userId, activeSession.token),
        listTransactions(activeSession.userId, activeSession.token, { limit: 25 }),
        getMonthlyReport(activeSession.userId, currentMonth, activeSession.token),
      ])

      setUser(userProfile)
      setWallets(walletList)
      setTransactions(transactionList)
      setReport(reportSummary)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to sync data'
      setSyncError(message)
    } finally {
      setIsSyncing(false)
    }
  }

  const handleSignIn = async (credentials: { username: string; password: string }) => {
    if (!credentials.username || !credentials.password) {
      setAuthError('Username dan password wajib diisi.')
      return
    }

    setIsAuthLoading(true)
    setAuthError(null)

    try {
      const tokenResult = await login(credentials.username, credentials.password)
      const payload = parseJwt(tokenResult.access_token)
      if (!payload) {
        throw new Error('Token tidak valid, coba login ulang.')
      }

      const nextSession: Session = {
        token: tokenResult.access_token,
        userId: payload.sub,
        username: payload.username,
      }

      localStorage.setItem(STORAGE_KEY, nextSession.token)
      setAuthToken(nextSession.token)
      setSession(nextSession)
      await loadDashboardData(nextSession)
      navigate('/', { replace: true })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login gagal'
      setAuthError(message)
    } finally {
      setIsAuthLoading(false)
    }
  }

  const handleRegister = async (payload: {
    username: string
    email: string
    password: string
    full_name: string
  }) => {
    if (!payload.username || !payload.email || !payload.password || !payload.full_name) {
      setAuthError('Semua field wajib diisi.')
      return
    }

    setIsAuthLoading(true)
    setAuthError(null)

    try {
      await register(payload)
      navigate('/', { replace: true })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Register gagal'
      setAuthError(message)
    } finally {
      setIsAuthLoading(false)
    }
  }

  useEffect(() => {
    const storedToken = localStorage.getItem(STORAGE_KEY)
    if (!storedToken) {
      return
    }

    const payload = parseJwt(storedToken)
    if (!payload) {
      localStorage.removeItem(STORAGE_KEY)
      return
    }

    const nextSession: Session = {
      token: storedToken,
      userId: payload.sub,
      username: payload.username,
    }

    setAuthToken(nextSession.token)
    setSession(nextSession)
    void loadDashboardData(nextSession)
  }, [])

  useEffect(() => {
    if (isSignedIn && location.pathname === '/register') {
      navigate('/', { replace: true })
    }
  }, [isSignedIn, location.pathname, navigate])

  const renderAuthScreen = () => (
    <Routes>
      <Route
        path="/register"
        element={
          <RegisterPage
            onRegister={handleRegister}
            onBack={() => navigate('/')}
            isLoading={isAuthLoading}
            error={authError}
          />
        }
      />
      <Route
        path="*"
        element={
          <LoginPage
            onSignIn={handleSignIn}
            onRegister={() => navigate('/register')}
            isLoading={isAuthLoading}
            error={authError}
          />
        }
      />
    </Routes>
  )

  const renderSignedInContent = () => {
    if (activeTab === 'transactions') {
      return (
        <TransactionsPage
          transactions={transactions.length ? transactions : transactionFallback}
          filter={filter}
          onChangeFilter={setFilter}
        />
      )
    }

    if (activeTab === 'reports') {
      return <ReportsPage />
    }

    if (activeTab === 'settings') {
      return <SettingsPage onSignOut={handleSignOut} />
    }

    return (
      <DashboardPage
        displayName={dashboardDummy.displayName}
        userEmail={dashboardDummy.userEmail}
        totalBalance={dashboardDummy.totalBalance}
        income={dashboardDummy.income}
        expense={dashboardDummy.expense}
        savings={dashboardDummy.savings}
      />
    )
  }

  if (!isSignedIn) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-cassy-bg text-cassy-ink">
        <div className="absolute left-0 top-0 h-64 w-64 -translate-x-1/3 rounded-full bg-cassy-accent/10 blur-3xl" />
        <div className="absolute right-0 top-20 h-72 w-72 translate-x-1/3 rounded-full bg-cassy-primary/10 blur-3xl" />
        <section className="mx-auto min-h-screen w-full max-w-6xl px-4 py-6 sm:px-6 md:px-10 md:py-10">
          {renderAuthScreen()}
        </section>
      </main>
    )
  }

  return (
    <SidebarLayout
      activeTab={activeTab}
      onChangeTab={setActiveTab}
      onSignOut={handleSignOut}
    >
      {syncError ? (
        <div className="px-5 pt-2 text-sm text-[#b14444]">{syncError}</div>
      ) : null}
      {isSyncing ? (
        <div className="px-5 pt-2 text-xs text-cassy-muted">Syncing data...</div>
      ) : null}
      {renderSignedInContent()}
    </SidebarLayout>
  )
}
