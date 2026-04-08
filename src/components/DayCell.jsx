import { isDayToday, isSameDate, isInRange, toDateKey } from '../utils/dateHelpers'

function DayCell({ date, rangeStart, rangeEnd, notes, onDayClick, selectedDay }) {
  if (!date) {
    return <div />
  }

  const isToday   = isDayToday(date)
  const isStart   = isSameDate(date, rangeStart)
  const isEnd     = isSameDate(date, rangeEnd)
  const inRange   = isInRange(date, rangeStart, rangeEnd)
  const dateKey   = toDateKey(date)
  const hasNote   = notes && notes[dateKey] && notes[dateKey].trim().length > 0
  const dayNum    = date.getDate()
  const isWeekend = date.getDay() === 0 || date.getDay() === 6

  // basic aria label — knows about accessibility but didn't overthink the locale string
  const ariaLabel = `${date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}${isToday ? ' (today)' : ''}`

  // figure out what visual state we're in
  let bg = 'transparent'
  let color = isWeekend ? 'var(--color-ink-light)' : 'var(--color-ink)'
  let fontWeight = '400'
  let borderRadius = '6px'
  let border = '1.5px solid transparent'
  let boxShadow = 'none'

  if (isStart || isEnd) {
    bg = 'var(--color-accent)'
    color = '#fff'
    fontWeight = '500'
    boxShadow = '0 2px 8px rgba(176, 92, 46, 0.35)'
  } else if (inRange) {
    bg = 'var(--color-range-bg)'
    color = 'var(--color-accent)'
  }

  if (isToday && !isStart && !isEnd) {
    border = '1.5px solid var(--color-today-ring)'
    color = 'var(--color-accent)'
    fontWeight = '600'
  }

  return (
    <button
      aria-label={ariaLabel}
      onClick={() => onDayClick(date)}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '1',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: bg,
        color,
        fontWeight,
        border,
        borderRadius,
        boxShadow,
        cursor: 'pointer',
        fontSize: '0.82rem',
        fontFamily: 'Inter, sans-serif',
        outline: 'none',
        transition: 'background 0.12s ease, color 0.12s ease, transform 0.12s ease, box-shadow 0.12s ease',
        WebkitTapHighlightColor: 'transparent',
      }}
      onMouseEnter={e => {
        if (!isStart && !isEnd) {
          e.currentTarget.style.background = 'var(--color-paper-dark)'
          // the lift on hover — found that even 1px makes it feel interactive
          e.currentTarget.style.transform = 'translateY(-1px)'
          e.currentTarget.style.boxShadow = '0 2px 6px rgba(28,25,23,0.08)'
        }
      }}
      onMouseLeave={e => {
        if (!isStart && !isEnd) {
          e.currentTarget.style.background = inRange ? 'var(--color-range-bg)' : 'transparent'
          e.currentTarget.style.transform = 'translateY(0)'
          e.currentTarget.style.boxShadow = isStart || isEnd ? '0 2px 8px rgba(176, 92, 46, 0.35)' : 'none'
        }
      }}
      onFocus={e => { e.currentTarget.style.outline = '2px solid var(--color-accent)'; e.currentTarget.style.outlineOffset = '2px' }}
      onBlur={e => { e.currentTarget.style.outline = 'none' }}
    >
      {dayNum}
      {hasNote && (
        <span style={{
          position: 'absolute',
          bottom: '4px',
          width: '3px',
          height: '3px',
          borderRadius: '50%',
          background: isStart || isEnd ? 'rgba(255,255,255,0.8)' : 'var(--color-accent)',
        }} />
      )}
    </button>
  )
}

export default DayCell
