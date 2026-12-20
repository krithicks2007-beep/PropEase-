/* ------------------------------------------------------------------
   Date helpers for PropEase's demo calendar.

   All dates are stored as ISO 'YYYY-MM-DD' strings and parsed as UTC,
   so day differences are exact and never shift with the timezone.
------------------------------------------------------------------- */

/* "Today" inside the demo. January rent is due on the 5th. */
export const DEMO_TODAY = '2025-01-03'

export const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

export const MONTHS_LONG = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

export function toUTC(iso) {
  const [year, month, day] = String(iso || '').split('-').map(Number)
  if (!year || !month || !day) return null
  return Date.UTC(year, month - 1, day)
}

/* Whole days from earlier → later (positive when later is after earlier). */
export function diffDays(laterISO, earlierISO) {
  const later = toUTC(laterISO)
  const earlier = toUTC(earlierISO)
  if (later === null || earlier === null) return 0
  return Math.round((later - earlier) / 86400000)
}

function parts(iso) {
  const [year, month, day] = String(iso || '').split('-').map(Number)
  return { year, month, day }
}

/* '2025-01-05' → 'Jan 5' */
export function formatDay(iso) {
  const { month, day } = parts(iso)
  if (!month || !day) return '—'
  return `${MONTHS_SHORT[month - 1]} ${day}`
}

/* '2025-01-05' → 'Jan 5, 2025' */
export function formatFullDate(iso) {
  const { year, month, day } = parts(iso)
  if (!year || !month || !day) return '—'
  return `${MONTHS_SHORT[month - 1]} ${day}, ${year}`
}

/* '2025-01' → 'January 2025' */
export function monthLabel(monthKey) {
  const [year, month] = String(monthKey || '').split('-').map(Number)
  if (!year || !month) return ''
  return `${MONTHS_LONG[month - 1]} ${year}`
}

/* '2025-01' → 'Jan 2025' */
export function monthLabelShort(monthKey) {
  const [year, month] = String(monthKey || '').split('-').map(Number)
  if (!year || !month) return ''
  return `${MONTHS_SHORT[month - 1]} ${year}`
}

/* '2025-01' + 1 → '2025-02' */
export function shiftMonthKey(monthKey, step = 1) {
  const [year, month] = String(monthKey || '').split('-').map(Number)
  if (!year || !month) return monthKey
  const zeroBased = year * 12 + (month - 1) + step
  const nextYear = Math.floor(zeroBased / 12)
  const nextMonth = (zeroBased % 12) + 1
  return `${nextYear}-${String(nextMonth).padStart(2, '0')}`
}

/* 'Jan 5' + how many days from the demo's today */
export function relativeDueLabel(dueISO, from = DEMO_TODAY) {
  const days = diffDays(dueISO, from)
  if (days === 0) return 'Due today'
  if (days > 0) return `Due in ${days} day${days === 1 ? '' : 's'}`
  const overdue = Math.abs(days)
  return `Overdue by ${overdue} day${overdue === 1 ? '' : 's'}`
}
