/*
  utils/dateHelpers.js

  Moved all date logic here to keep App.jsx from becoming a mess.
  Early on I had buildMonthGrid() sitting right in CalendarGrid.jsx
  but it made the component hard to read — you'd scroll past 30 lines
  of grid math before getting to any JSX. Separated it here so the
  component file stays focused on rendering.

  Using date-fns throughout instead of writing manual date math.
  Leap years, month lengths, day-of-week offsets — all handled.
*/

import {
  startOfMonth,
  getDay,
  getDaysInMonth,
  format,
  isToday,
  isSameDay,
  isWithinInterval,
} from 'date-fns'

// returns a flat array of day cells for the calendar grid.
// nulls at the start push day 1 into the correct weekday column.
export function buildMonthGrid(year, month) {
  const firstDay    = startOfMonth(new Date(year, month, 1))
  const startOffset = getDay(firstDay) // 0 = Sunday, 6 = Saturday
  const totalDays   = getDaysInMonth(firstDay)

  const cells = []

  // fill the blank slots before day 1
  for (let i = 0; i < startOffset; i++) {
    cells.push(null)
  }

  for (let d = 1; d <= totalDays; d++) {
    cells.push(new Date(year, month, d))
  }

  return cells
}

// formats a date to a simple string key like "2026-07-04"
// used as the localStorage key for notes
export function toDateKey(date) {
  return format(date, 'yyyy-MM-dd')
}

export function isDayToday(date) {
  return isToday(date)
}

export function isSameDate(a, b) {
  if (!a || !b) return false
  return isSameDay(a, b)
}

// check if a date falls within the selected range.
export function isInRange(date, start, end) {
  if (!start || !end) return false

  // had a bug where clicking end-before-start broke the highlight entirely.
  // this just makes sure we always pass the earlier date as 'start'
  let from = start
  let to = end
  if (start > end) {
    from = end
    to = start
  }

  return isWithinInterval(date, { start: from, end: to })
}
