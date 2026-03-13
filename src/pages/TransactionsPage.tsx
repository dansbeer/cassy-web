import { useEffect, useMemo, useState } from 'react'
import type { Transaction } from '../api/types'
import type { Filter } from '../types'
import { formatShortDate, formatSignedRupiah } from '../utils/format'

type TransactionsPageProps = {
  transactions: Transaction[]
  filter: Filter
  onChangeFilter: (filter: Filter) => void
}

const filters: Filter[] = ['all', 'income', 'expense']
const PAGE_SIZE = 6

export function TransactionsPage({
  transactions,
  filter,
  onChangeFilter,
}: TransactionsPageProps) {
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      if (filter !== 'all' && transaction.type !== filter) {
        return false
      }

      if (!dateFrom && !dateTo) {
        return true
      }

      const transactionDate = new Date(transaction.transaction_date)
      if (Number.isNaN(transactionDate.getTime())) {
        return false
      }

      if (dateFrom) {
        const start = new Date(dateFrom)
        start.setHours(0, 0, 0, 0)
        if (transactionDate < start) {
          return false
        }
      }

      if (dateTo) {
        const end = new Date(dateTo)
        end.setHours(23, 59, 59, 999)
        if (transactionDate > end) {
          return false
        }
      }

      return true
    })
  }, [transactions, filter, dateFrom, dateTo])

  useEffect(() => {
    setCurrentPage(1)
  }, [filter, dateFrom, dateTo])

  const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * PAGE_SIZE
  const pageItems = filteredTransactions.slice(startIndex, startIndex + PAGE_SIZE)

  return (
    <section className="px-8 py-8">
      <h1 className="text-2xl font-semibold text-[#1f2d1a]">Transactions</h1>
      <p className="mt-2 text-sm text-[#7c8a7a]">
        Filter activity by type or date range.
      </p>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7c8a7a]">
            Type
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {filters.map((item) => {
              const active = item === filter

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => onChangeFilter(item)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold capitalize transition ${
                    active
                      ? 'border-[#7fd36a] bg-[#7fd36a] text-white shadow-[0_14px_25px_-18px_rgba(80,140,60,0.6)]'
                      : 'border-[#cbe7b2] bg-white text-[#2c2f31] hover:bg-[#f3fbe9]'
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7c8a7a]">
              From
            </label>
            <input
              type="date"
              value={dateFrom}
              onChange={(event) => setDateFrom(event.target.value)}
              className="h-10 rounded-full border border-[#cbe7b2] bg-white px-4 text-xs font-semibold text-[#2c2f31] shadow-[0_8px_20px_-18px_rgba(80,120,80,0.3)] focus:border-[#7fd36a] focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7c8a7a]">
              To
            </label>
            <input
              type="date"
              value={dateTo}
              onChange={(event) => setDateTo(event.target.value)}
              className="h-10 rounded-full border border-[#cbe7b2] bg-white px-4 text-xs font-semibold text-[#2c2f31] shadow-[0_8px_20px_-18px_rgba(80,120,80,0.3)] focus:border-[#7fd36a] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-[#cbe7b2] bg-white p-5 shadow-[0_18px_40px_-30px_rgba(80,120,80,0.35)]">
        <div className="grid grid-cols-[1.2fr_1.1fr_0.9fr_0.8fr_1.7fr_0.9fr] gap-3 rounded-2xl bg-[#f3fbe9] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6a7a62]">
          <span>Category</span>
          <span>Wallet</span>
          <span className="text-right">Amount</span>
          <span>Type</span>
          <span>Description</span>
          <span>Date</span>
        </div>

        {pageItems.length === 0 ? (
          <div className="py-8 text-center text-sm text-[#7c8a7a]">
            No transactions found for this filter.
          </div>
        ) : (
          pageItems.map((transaction) => {
            const category = transaction.category?.name || 'General'
            const wallet = transaction.wallet?.name || 'Main Wallet'
            const amountValue = Number(transaction.amount ?? 0)
            const amount = formatSignedRupiah(amountValue, transaction.type)
            const dateLabel = formatShortDate(transaction.transaction_date)
            return (
              <div
                key={transaction.id}
                className="grid grid-cols-[1.2fr_1.1fr_0.9fr_0.8fr_1.7fr_0.9fr] gap-3 border-t border-[#eef4e6] bg-white px-5 py-4 text-xs text-[#2c2f31]"
              >
                <span className="font-semibold text-[#2c2f31]">{category}</span>
                <span className="text-[#5f6f5a]">{wallet}</span>
                <span className="text-right font-semibold text-[#1f2d1a]">
                  {amount}
                </span>
                <span>
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-[10px] font-semibold ${
                      transaction.type === 'income'
                        ? 'bg-[#e6f7de] text-[#2f8e6f]'
                        : 'bg-[#fff1e5] text-[#b35b1d]'
                    }`}
                  >
                    {transaction.type === 'income' ? 'Income' : 'Expense'}
                  </span>
                </span>
                <span className="text-[#5f6f5a]">
                  {transaction.description || category}
                </span>
                <span className="text-[#5f6f5a]">{dateLabel}</span>
              </div>
            )
          })
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#7c8a7a]">
            Showing {filteredTransactions.length === 0 ? 0 : startIndex + 1}-
            {Math.min(startIndex + PAGE_SIZE, filteredTransactions.length)} of{' '}
            {filteredTransactions.length}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={safePage === 1}
              className="rounded-full border border-[#cbe7b2] px-3 py-2 text-xs font-semibold text-[#2c2f31] disabled:opacity-40"
            >
              Prev
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`h-8 w-8 rounded-full text-xs font-semibold transition ${
                    page === safePage
                      ? 'bg-[#7fd36a] text-white'
                      : 'border border-[#cbe7b2] text-[#2c2f31] hover:bg-[#f3fbe9]'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={safePage === totalPages}
              className="rounded-full border border-[#cbe7b2] px-3 py-2 text-xs font-semibold text-[#2c2f31] disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
