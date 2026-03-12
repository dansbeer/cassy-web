import type { LoginResult, ReportSummary, Transaction, User, Wallet } from './types'

const DEFAULT_BASE_URL = ''
const NO_AUTH_PATHS = new Set([
  '/api/auth/login',
  '/api/auth/register',
  '/api/auth/forgot_password',
])

export const API_BASE_URL = normalizeBaseUrl(
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? DEFAULT_BASE_URL,
)

type RequestOptions = {
  method?: string
  token?: string
  body?: unknown
}

let authToken: string | null = null

export function setAuthToken(token: string | null) {
  authToken = token
}

function shouldAttachToken(path: string): boolean {
  for (const noAuthPath of NO_AUTH_PATHS) {
    if (path.startsWith(noAuthPath)) {
      return false
    }
  }
  return true
}

function normalizeBaseUrl(value: string): string {
  if (!value) {
    return DEFAULT_BASE_URL
  }

  return value.endsWith('/') ? value.slice(0, -1) : value
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }

  if (shouldAttachToken(path)) {
    const token = options.token ?? authToken
    if (token) {
      headers.Authorization = `Bearer ${token}`
    }
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method ?? (options.body ? 'POST' : 'GET'),
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  if (!response.ok) {
    const payload = await safeJson(response)
    const message = extractErrorMessage(payload) || `Request failed (${response.status})`
    throw new Error(message)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}

async function safeJson(response: Response): Promise<unknown> {
  try {
    return await response.json()
  } catch {
    return null
  }
}

function extractErrorMessage(payload: unknown): string | null {
  if (!payload || typeof payload !== 'object') {
    return null
  }

  const candidate = payload as { message?: unknown }
  if (typeof candidate.message === 'string' && candidate.message.trim().length > 0) {
    return candidate.message
  }

  return null
}

export async function login(username: string, password: string): Promise<LoginResult> {
  const result = await request<LoginResult>('/api/auth/login', {
    method: 'POST',
    body: { username, password },
  })
  setAuthToken(result.access_token)
  return result
}

export type RegisterPayload = {
  username: string
  email: string
  password: string
  full_name: string
}

export async function register(payload: RegisterPayload): Promise<void> {
  await request('/api/auth/register', {
    method: 'POST',
    body: payload,
  })
}

export async function getUser(userId: string, token: string): Promise<User> {
  return request<User>(`/api/users/${userId}`, { token })
}

export async function listWallets(userId: string, token: string): Promise<Wallet[]> {
  const params = new URLSearchParams({ user_id: userId })
  return request<Wallet[]>(`/api/wallets?${params.toString()}`, { token })
}

export async function listTransactions(
  userId: string,
  token: string,
  options: { type?: 'income' | 'expense'; from?: string; to?: string; limit?: number } = {},
): Promise<Transaction[]> {
  const params = new URLSearchParams({ user_id: userId })
  if (options.type) {
    params.set('type', options.type)
  }
  if (options.from) {
    params.set('from', options.from)
  }
  if (options.to) {
    params.set('to', options.to)
  }
  if (options.limit) {
    params.set('limit', String(options.limit))
  }

  return request<Transaction[]>(`/api/transactions?${params.toString()}`, { token })
}

export async function getMonthlyReport(
  userId: string,
  month: string,
  token: string,
): Promise<ReportSummary> {
  const params = new URLSearchParams({ user_id: userId, month })
  return request<ReportSummary>(`/api/reports/monthly?${params.toString()}`, { token })
}
