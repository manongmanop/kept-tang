/**
 * Format numeric amount as Thai Baht string (e.g. ฿84,250.00 or +฿45,000).
 *
 * @param {number} amount - Monetary value.
 * @param {object} [options] - Formatting options.
 * @param {number} [options.decimals=0] - Fixed fraction digits.
 * @param {boolean} [options.showSign=false] - Prefix + for positive or - for negative values.
 * @returns {string}
 */
export function formatBaht(amount, { decimals = 0, showSign = false } = {}) {
  const numericValue = Number(amount) || 0
  const formatted = Math.abs(numericValue).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  if (!showSign) {
    return numericValue < 0 ? `-฿${formatted}` : `฿${formatted}`
  }

  if (numericValue > 0) return `+฿${formatted}`
  if (numericValue < 0) return `-฿${formatted}`
  return `฿${formatted}`
}
