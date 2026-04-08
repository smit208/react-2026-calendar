import { toDateKey } from '../utils/dateHelpers'
import { format } from 'date-fns'

// NotesPanel — bottom sheet that slides up when you tap a date
function NotesPanel({ selectedDay, notes, onCommitNote, onClose }) {
  if (!selectedDay) return null

  const dateKey     = toDateKey(selectedDay)
  const existingMemo = notes[dateKey] || ''

  const displayDate = format(selectedDay, 'EEEE, MMMM d')
  const displayYear = format(selectedDay, 'yyyy')

  function submitNote(e) {
    e.preventDefault()

    const rawInput  = e.target.elements.noteText.value
    const trimmed   = rawInput.trim()

    // found that empty strings were cluttering my localStorage during testing,
    // so I'm trimming here and letting the parent decide what to do with an
    // empty string (it deletes the key). Seemed cleaner than checking it in two places.
    onCommitNote(dateKey, trimmed)
  }

  function clearThisNote() {
    // passing empty string signals the parent to delete this date's memo
    onCommitNote(dateKey, '')
    onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Add a note"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        background: 'rgba(28, 25, 23, 0.5)',
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="sheet-enter"
        style={{
          width: '100%',
          maxWidth: '520px',
          background: 'var(--color-paper)',
          borderTopLeftRadius: '18px',
          borderTopRightRadius: '18px',
          padding: '0',
          overflow: 'hidden',
          boxShadow: '0 -12px 48px rgba(28,25,23,0.25)',
        }}
      >
        {/* drag handle pill — purely cosmetic but feels right on mobile */}
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '10px', paddingBottom: '4px' }}>
          <div style={{ width: '36px', height: '3px', borderRadius: '2px', background: 'var(--color-ink-faint)' }} />
        </div>

        <div style={{ padding: '16px 24px 32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '18px' }}>
            <div>
              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.62rem',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--color-ink-muted)',
                marginBottom: '4px',
              }}>
                {displayYear}
              </p>
              <h2 style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 600,
                fontSize: '1.35rem',
                color: 'var(--color-ink)',
                lineHeight: 1.2,
              }}>
                {displayDate}
              </h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              style={{
                background: 'var(--color-paper-dark)',
                border: '1px solid var(--color-ink-faint)',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                cursor: 'pointer',
                fontSize: '0.8rem',
                color: 'var(--color-ink-muted)',
                fontFamily: 'Inter, sans-serif',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              ✕
            </button>
          </div>

          <div style={{ height: '1px', background: 'var(--color-ink-faint)', marginBottom: '16px', opacity: 0.6 }} />

          <form onSubmit={submitNote}>
            <textarea
              name="noteText"
              defaultValue={existingMemo}
              placeholder="What's happening on this day…"
              rows={4}
              autoFocus
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid var(--color-ink-faint)',
                padding: '4px 0 12px',
                color: 'var(--color-ink)',
                fontSize: '0.92rem',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                lineHeight: 1.7,
                resize: 'none',
                outline: 'none',
              }}
            />

            <div style={{ display: 'flex', gap: '10px', marginTop: '18px', alignItems: 'center' }}>
              <button
                type="submit"
                style={{
                  flex: 1,
                  background: 'var(--color-ink)',
                  color: 'var(--color-paper)',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px',
                  fontWeight: '500',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '0.03em',
                  transition: 'opacity 0.15s',
                }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.8' }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
              >
                Save
              </button>

              {/* only show delete if there's actually something saved for this day */}
              {existingMemo && (
                <button
                  type="button"
                  onClick={clearThisNote}
                  style={{
                    background: 'transparent',
                    color: '#a84040',
                    border: '1px solid #ddc4c4',
                    borderRadius: '8px',
                    padding: '12px 18px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  Delete
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default NotesPanel
