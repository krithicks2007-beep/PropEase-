/* ------------------------------------------------------------------
   Payment rules — every status and late flag is computed from the
   shared payment records, never hard-coded in a screen.

   A payment row looks like:
     { id, tenant, initials, propertyId, property, monthKey: '2025-01',
       amount: 18000, dueDate: '2025-01-05', paidDate: '2025-01-03' | null }
------------------------------------------------------------------- */

import {
  DEMO_TODAY,
  MONTHS_SHORT,
  diffDays,
  formatDay,
  formatFullDate,
  monthLabel,
} from './dates.js'

/* How many closed (paid) months are checked for a late pattern. */
export const LATE_FLAG_WINDOW = 3

/* How many consecutive late months trigger the AI late flag. */
export const LATE_FLAG_STREAK = 2

/* Whole days a payment was late. On-time or unpaid rows return 0. */
export function daysLate(row) {
  if (!row?.paidDate || !row?.dueDate) return 0
  return Math.max(0, diffDays(row.paidDate, row.dueDate))
}

export function isPaid(row) {
  return Boolean(row?.paidDate)
}

export function isOverdue(row, today = DEMO_TODAY) {
  return Boolean(row && !row.paidDate) && diffDays(today, row.dueDate) > 0
}

/* Payment status for the tenant's payment history. */
export function tenantPaymentStatus(row, today = DEMO_TODAY) {
  if (!row.paidDate) {
    const overdueDays = Math.max(0, diffDays(today, row.dueDate))
    if (overdueDays > 0) {
      return {
        key: 'overdue',
        label: `Overdue by ${overdueDays} day${overdueDays === 1 ? '' : 's'}`,
        tone: 'red',
      }
    }
    return { key: 'upcoming', label: 'Upcoming', tone: 'yellow' }
  }

  const late = daysLate(row)
  if (late > 0) {
    return {
      key: 'late',
      label: `Late by ${late} day${late === 1 ? '' : 's'}`,
      tone: 'yellow',
    }
  }
  return { key: 'ontime', label: 'Paid on time', tone: 'mint' }
}

/* Payment status for the owner's tracker table (current bill per tenant). */
export function ownerPaymentStatus(row) {
  if (row.paidDate) return { label: 'Paid', tone: 'mint' }
  return { label: 'Upcoming', tone: 'yellow' }
}

export function sortByMonthAsc(rows) {
  return [...rows].sort((a, b) => String(a.monthKey).localeCompare(String(b.monthKey)))
}

export function sortByMonthDesc(rows) {
  return [...rows].sort((a, b) => String(b.monthKey).localeCompare(String(a.monthKey)))
}

export function tenantPaymentsFor(payments, tenant) {
  return sortByMonthDesc(payments.filter((row) => row.tenant === tenant))
}

/* Latest bill for every tenant — the owner's "this cycle" view. */
export function latestByTenant(payments) {
  const latest = new Map()
  for (const row of payments) {
    const current = latest.get(row.tenant)
    if (!current || row.monthKey > current.monthKey) latest.set(row.tenant, row)
  }
  return [...latest.values()]
}

/* Earliest unpaid bill for a tenant, or null when fully paid up. */
export function nextUnpaidForTenant(payments, tenant) {
  return (
    sortByMonthAsc(payments.filter((row) => row.tenant === tenant && !row.paidDate))[0] || null
  )
}

/* Formatting helpers shared by payment screens. */
export function paidOnText(row) {
  if (!row.paidDate) return '—'
  const late = daysLate(row)
  return `${formatFullDate(row.paidDate)}${late > 0 ? ` · ${late}d late` : ''}`
}

export function dueText(row) {
  return row?.dueDate ? formatFullDate(row.dueDate) : '—'
}

export function dueDayText(row) {
  return row?.dueDate ? formatDay(row.dueDate) : '—'
}

/* Roll-up used by the tenant screens. */
export function tenantPaymentSummary(payments, tenant) {
  const rows = tenantPaymentsFor(payments, tenant)
  const paid = rows.filter((row) => row.paidDate)
  const unpaid = sortByMonthAsc(rows.filter((row) => !row.paidDate))
  const nextDue = unpaid[0] || null

  return {
    rows,
    monthlyRent: rows[0]?.amount || 0,
    paidTotal: paid.reduce((sum, row) => sum + row.amount, 0),
    paidCount: paid.length,
    onTimeCount: paid.filter((row) => daysLate(row) === 0).length,
    lateCount: paid.filter((row) => daysLate(row) > 0).length,
    nextDue,
  }
}

/* 'Oct–Nov 2024', or 'Dec 2024–Jan 2025' when the run crosses a year. */
function monthRangeLabel(rows) {
  if (!rows.length) return ''
  const first = rows[0].monthKey.split('-').map(Number)
  const last = rows[rows.length - 1].monthKey.split('-').map(Number)
  const firstLabel = MONTHS_SHORT[first[1] - 1]
  const lastLabel = `${MONTHS_SHORT[last[1] - 1]} ${last[0]}`
  return first[0] === last[0]
    ? `${firstLabel}–${lastLabel}`
    : `${firstLabel} ${first[0]}–${lastLabel}`
}

/* Longest run of consecutive calendar months that were all paid late. */
function longestLateRun(rows) {
  let best = []
  let run = []

  for (const row of rows) {
    if (daysLate(row) > 0) {
      const previous = run[run.length - 1]
      const consecutive =
        previous && shiftMonth(previous.monthKey) === row.monthKey
      run = consecutive ? [...run, row] : [row]
    } else {
      run = []
    }
    if (run.length > best.length) best = run
  }

  return best
}

function shiftMonth(monthKey) {
  const [year, month] = monthKey.split('-').map(Number)
  const zeroBased = year * 12 + (month - 1) + 1
  return `${Math.floor(zeroBased / 12)}-${String((zeroBased % 12) + 1).padStart(2, '0')}`
}

/* ------------------------------------------------------------------
   analyseLatePayments(payments) → flags[]

   Rule (from the project brief): a tenant is flagged when they have
   been late in 2 or more consecutive months. We look at each tenant's
   last 3 closed (paid) months and keep the longest consecutive streak.

   Example — Rahul:
     Oct 2024  paid Oct 9   → 4 days late
     Nov 2024  paid Nov 11  → 6 days late
     Dec 2024  paid Dec 4   → on time
   Last 3 closed months = Oct, Nov, Dec → Oct + Nov are consecutive
   late months → flag: "Late 2 months in a row (Oct–Nov 2024) by 4–6 days."
------------------------------------------------------------------- */
export function analyseLatePayments(payments) {
  const groups = new Map()

  for (const row of payments) {
    if (!row.paidDate) continue
    if (!groups.has(row.tenant)) groups.set(row.tenant, [])
    groups.get(row.tenant).push(row)
  }

  const flags = []

  for (const [tenant, rows] of groups) {
    const recent = sortByMonthAsc(rows).slice(-LATE_FLAG_WINDOW)
    const run = longestLateRun(recent)
    if (run.length < LATE_FLAG_STREAK) continue

    const lateDays = run.map(daysLate)
    const minDays = Math.min(...lateDays)
    const maxDays = Math.max(...lateDays)
    const avgDays = Math.round(lateDays.reduce((sum, day) => sum + day, 0) / lateDays.length)
    const daysText =
      minDays === maxDays ? `${minDays} days` : `${minDays}–${maxDays} days`
    const monthsText = monthRangeLabel(run)
    const latest = run[run.length - 1]

    flags.push({
      tenant,
      initials: latest.initials,
      property: latest.property,
      propertyId: latest.propertyId,
      months: run.map((row) => row.monthKey),
      streak: run.length,
      minDays,
      maxDays,
      avgDays,
      daysText,
      monthsText,
      message: `Late ${run.length} months in a row (${monthsText}) by ${daysText}. Consider a proactive conversation before it becomes a pattern.`,
    })
  }

  return flags
}

/* Everything the owner payments screen needs, computed in one place. */
export function ownerPaymentsSummary(payments) {
  const current = latestByTenant(payments)
  const paid = current.filter((row) => row.paidDate)
  const pending = current.filter((row) => !row.paidDate)
  const flags = analyseLatePayments(payments)

  return {
    current,
    collected: paid.reduce((sum, row) => sum + row.amount, 0),
    paidCount: paid.length,
    pendingTotal: pending.reduce((sum, row) => sum + row.amount, 0),
    pending,
    flags,
  }
}

export { monthLabel }
