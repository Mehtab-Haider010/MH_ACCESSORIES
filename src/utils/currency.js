export function formatCurrency(value) {
  try {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      currencyDisplay: 'code',
      maximumFractionDigits: 0,
    }).format(value)
  } catch {
    const n = Number(value) || 0
    return `PKR ${n.toFixed(0)}`
  }
}
