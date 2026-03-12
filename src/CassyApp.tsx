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
import { BottomNav } from './components/BottomNav'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { ReportsPage } from './pages/ReportsPage'
import { SettingsPage } from './pages/SettingsPage'
import { TransactionsPage } from './pages/TransactionsPage'
import type { Activity, Filter, SpendingCard, Tab } from './types'
import {
  formatCompactRupiah,
  formatRupiah,
  formatShortDate,
  formatSignedRupiah,
} from './utils/format'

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
  const displayName = user?.full_name || user?.username || session?.username || 'there'
  const navigate = useNavigate()
  const location = useLocation()

  const activityItems: Activity[] = transactions.map((transaction) => {
    const amountValue = Number(transaction.amount ?? 0)
    const subtitlePrefix = transaction.category?.name || 'Category'
    return {
      id: transaction.id,
      title: transaction.description || subtitlePrefix,
      subtitle: `${subtitlePrefix} · ${formatShortDate(transaction.transaction_date)}`,
      amount: formatSignedRupiah(amountValue, transaction.type),
      type: transaction.type,
      icon: transaction.type === 'income' ? 'in' : 'out',
    }
  })

  const filteredActivities = activityItems.filter((activity) => {
    if (filter === 'all') {
      return true
    }

    return activity.type === filter
  })

  const totalBalanceValue = wallets.reduce((sum, wallet) => {
    const raw = wallet.balance ?? 0
    const parsed = typeof raw === 'string' ? Number(raw) : raw
    return sum + (Number.isFinite(parsed) ? parsed : 0)
  }, 0)

  const totalBalanceLabel = formatRupiah(totalBalanceValue)
  const balanceDeltaLabel = formatCompactRupiah(report?.net_total ?? 0)
  const spendingCards = buildSpendingCards(report)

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

  const renderScreen = () => {
    if (!isSignedIn) {
      return (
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
    }

    if (activeTab === 'transactions') {
      return (
        <TransactionsPage
          activities={filteredActivities}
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
      <HomePage
        displayName={displayName}
        totalBalance={totalBalanceLabel}
        balanceDelta={balanceDeltaLabel}
        activities={activityItems}
        spendingCards={spendingCards}
        onSeeAll={() => setActiveTab('transactions')}
      />
    )
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-cassy-bg text-cassy-ink">
      <div className="absolute left-0 top-0 h-64 w-64 -translate-x-1/3 rounded-full bg-cassy-accent/10 blur-3xl" />
      <div className="absolute right-0 top-20 h-72 w-72 translate-x-1/3 rounded-full bg-cassy-primary/10 blur-3xl" />

      <section className="mx-auto min-h-screen w-full max-w-6xl px-4 py-6 sm:px-6 md:px-10 md:py-10">
        {isSignedIn ? <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} /> : null}
        {syncError ? (
          <div className="px-5 pt-2 text-sm text-[#b14444]">{syncError}</div>
        ) : null}
        {isSignedIn && isSyncing ? (
          <div className="px-5 pt-2 text-xs text-cassy-muted">Syncing data...</div>
        ) : null}
        {renderScreen()}
      </section>
    </main>
  )
}

function buildSpendingCards(report: ReportSummary | null): SpendingCard[] {
  const income = report?.income_total ?? 0
  const expense = report?.expense_total ?? 0
  const maxValue = Math.max(income, expense, 1)

  return [
    {
      label: 'Monthly income',
      value: formatCompactRupiah(income),
      width: `${Math.round((income / maxValue) * 100)}%`,
    },
    {
      label: 'Monthly expense',
      value: formatCompactRupiah(expense),
      width: `${Math.round((expense / maxValue) * 100)}%`,
    },
  ]
}
