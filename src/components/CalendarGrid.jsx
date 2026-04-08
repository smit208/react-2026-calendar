import { useMemo } from 'react'
import DayCell from './DayCell'
import { buildMonthGrid } from '../utils/dateHelpers'
import { DAY_LABELS } from '../utils/constants'

function CalendarGrid({ month, year, rangeStart, rangeEnd, notes, onDayClick, selectedDay }) {
  const cells = useMemo(() => buildMonthGrid(year, month), [year, month])

  return (
    <div className="paper-bg" style={{ padding: '14px 18px 22px' }}>
      {/* day labels row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        marginBottom: '6px',   // a little extra gap here looked better optically
      }}>
        {DAY_LABELS.map((label, i) => (
          <div key={label} style={{
            textAlign: 'center',
            fontSize: '0.62rem',
            fontWeight: '500',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: i === 0 || i === 6 ? 'var(--color-accent-light)' : 'var(--color-ink-muted)',
            padding: '5px 0 9px',  // asymmetric — slightly more bottom to sit above the divider
          }}>
            {label}
          </div>
        ))}
      </div>

      {/* divider under day labels */}
      <div style={{ height: '1px', background: 'var(--color-ink-faint)', marginBottom: '10px', opacity: 0.6 }} />

      <div
        role="grid"
        aria-label={`Calendar grid for month ${month + 1} ${year}`}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '3px',   // 2px felt too tight, 4px too loose
        }}
      >
        {cells.map((date, idx) => (
          <DayCell
            key={idx}
            date={date}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            notes={notes}
            onDayClick={onDayClick}
            selectedDay={selectedDay}
          />
        ))}
      </div>
    </div>
  )
}

export default CalendarGrid
