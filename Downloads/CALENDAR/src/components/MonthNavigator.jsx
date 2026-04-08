import { MONTH_NAMES, START_YEAR, END_YEAR } from '../utils/constants'

function MonthNavigator({ month, year, onPrev, onNext }) {
  const isFirst = year === START_YEAR && month === 0
  const isLast = year === END_YEAR && month === 11

  const arrowStyle = (disabled) => ({
    background: 'none',
    border: 'none',
    cursor: disabled ? 'default' : 'pointer',
    color: disabled ? 'var(--color-ink-faint)' : 'var(--color-ink-light)',
    fontSize: '1.1rem',
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    fontFamily: 'Inter, sans-serif',
    transition: 'background 0.15s, color 0.15s',
    flexShrink: 0,
  })

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 20px 10px',
      background: 'var(--color-paper)',
      borderBottom: '1px solid var(--color-ink-faint)',
    }}>
      <button
        onClick={onPrev}
        disabled={isFirst}
        aria-label="Previous month"
        style={arrowStyle(isFirst)}
        onMouseEnter={e => { if (!isFirst) { e.currentTarget.style.background = 'var(--color-paper-dark)'; e.currentTarget.style.color = 'var(--color-ink)' }}}
        onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = isFirst ? 'var(--color-ink-faint)' : 'var(--color-ink-light)' }}
      >
        ←
      </button>

      <div style={{ textAlign: 'center', lineHeight: 1.1 }}>
        {/* italic serif to match the hero — this was the missing link */}
        <span style={{
          display: 'block',
          fontFamily: "'Playfair Display', Georgia, serif",
          fontStyle: 'italic',
          fontWeight: 400,
          fontSize: '1.35rem',
          color: 'var(--color-ink)',
          letterSpacing: '-0.01em',
        }}>
          {MONTH_NAMES[month]}
        </span>
        <span style={{
          display: 'block',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: '0.62rem',
          color: 'var(--color-ink-muted)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginTop: '3px',
        }}>
          {year}
        </span>
      </div>

      <button
        onClick={onNext}
        disabled={isLast}
        aria-label="Next month"
        style={arrowStyle(isLast)}
        onMouseEnter={e => { if (!isLast) { e.currentTarget.style.background = 'var(--color-paper-dark)'; e.currentTarget.style.color = 'var(--color-ink)' }}}
        onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = isLast ? 'var(--color-ink-faint)' : 'var(--color-ink-light)' }}
      >
        →
      </button>
    </div>
  )
}

export default MonthNavigator
