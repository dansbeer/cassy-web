export function formatRupiah(value: number): string {
  const rounded = Math.round(value)
  const sign = rounded < 0 ? '-' : ''
  const normalized = Math.abs(rounded)
  return `${sign}Rp${normalized.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`
}

export function formatCompactRupiah(value: number): string {
  const absValue = Math.abs(value)
  const sign = value < 0 ? '-' : ''
  if (absValue >= 1_000_000_000) {
    return `${sign}Rp${(absValue / 1_000_000_000).toFixed(1)} m`
  }
  if (absValue >= 1_000_000) {
    return `${sign}Rp${(absValue / 1_000_000).toFixed(2)} jt`
  }
  if (absValue >= 1_000) {
    return `${sign}Rp${Math.round(absValue / 1_000)} rb`
  }

  return formatRupiah(value)
}

export function formatShortDate(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return value
  }

  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
  })
}

export function formatSignedRupiah(
  value: number,
  type: 'income' | 'expense',
): string {
  const amount = formatRupiah(value)
  return type === 'income' ? `+${amount}` : `-${amount}`
}
