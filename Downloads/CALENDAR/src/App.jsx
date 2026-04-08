import { useState } from 'react'
import HeroImage from './components/HeroImage'
import CalendarBinding from './components/CalendarBinding'
import CalendarGrid from './components/CalendarGrid'
import MonthNavigator from './components/MonthNavigator'
import NotesPanel from './components/NotesPanel'
import useLocalStorage from './hooks/useLocalStorage'
import { isSameDate } from './utils/dateHelpers'
import { START_YEAR } from './utils/constants'

function App() {
  const now = new Date()

  // if the user opens this in 2026, start on the current month.
  // otherwise just default to January. The calendar is 2026-only.
  const initMonth = now.getFullYear() === START_YEAR ? now.getMonth() : 0

  const [currentMonth, setCurrentMonth] = useState(initMonth)
  const [currentYear, setCurrentYear]   = useState(START_YEAR)
  const [monthKey, setMonthKey]         = useState(0) // bumping this re-triggers the CSS fade

  // range selection — two separate pieces of state felt cleaner than one array
  const [rangeStart, setRangeStart] = useState(null)
  const [rangeEnd,   setRangeEnd]   = useState(null)

  // which day the notes panel is open for (not always the same as rangeStart)
  const [selectedDay, setSelectedDay] = useState(null)
  const [notePanelOpen, setNotePanelOpen] = useState(false)

  // storedMemos = { "2026-04-08": "doctor appt", ... }
  const [storedMemos, setStoredMemos] = useLocalStorage('wall-calendar-notes', {})

  function goToPrevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(y => y - 1)
    } else {
      setCurrentMonth(m => m - 1)
    }
    setMonthKey(k => k + 1)
  }

  function goToNextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(y => y + 1)
    } else {
      setCurrentMonth(m => m + 1)
    }
    setMonthKey(k => k + 1)
  }

  // Three-click flow:
  // Click 1 → pick the range start (also opens notes for that day)
  // Click 2 → pick the range end (highlights everything between)
  // Click 3 → decided to just reset the whole range here rather than extend it,
  //           because extending felt confusing — user would lose track of where
  //           the original start was. Simpler to start fresh.
  function toggleDateSelection(date) {
    if (!rangeStart) {
      setRangeStart(date)
      setRangeEnd(null)
      setSelectedDay(date)
      setNotePanelOpen(true)
      return
    }

    if (!rangeEnd) {
      // edge case: user clicked the exact same date twice.
      // isWithinInterval throws when start === end, so catch it here.
      if (isSameDate(date, rangeStart)) {
        setSelectedDay(date)
        setNotePanelOpen(true)
        return
      }
      setRangeEnd(date)
      setSelectedDay(date)
      setNotePanelOpen(true)
      return
    }

    // third click — reset and treat this as a new start
    setRangeStart(date)
    setRangeEnd(null)
    setSelectedDay(date)
    setNotePanelOpen(true)
  }

  function commitNoteToStorage(dateKey, rawText) {
    // found that empty strings were cluttering my localStorage during testing,
    // so added this trim+guard before writing anything
    const cleanedText = rawText.trim()

    setStoredMemos(prev => {
      const memosCopy = { ...prev }
      if (!cleanedText) {
        // if they cleared the text, just remove that date from storage entirely
        delete memosCopy[dateKey]
      } else {
        memosCopy[dateKey] = cleanedText
      }
      return memosCopy
    })

    setNotePanelOpen(false)
  }

  function clearActiveRange() {
    setRangeStart(null)
    setRangeEnd(null)
  }

  const activeRangeSet = rangeStart && rangeEnd

  return (
    // dark linen-ish background — like the wall behind a calendar
    <div style={{
      minHeight: '100vh',
      background: '#2a2520',
      backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingTop: '40px',
      paddingBottom: '60px',
      paddingLeft: '16px',
      paddingRight: '16px',
    }}>

      {/* only show the top bar when a range is active — keeps space above card clean */}
      {activeRangeSet && (
        <div style={{
          width: '100%',
          maxWidth: '460px',
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: '10px',
        }}>
          <button
            onClick={clearActiveRange}
            style={{
              background: 'rgba(245,240,232,0.07)',
              color: 'rgba(245,240,232,0.4)',
              border: '1px solid rgba(245,240,232,0.1)',
              borderRadius: '20px',
              padding: '5px 13px',
              fontSize: '0.68rem',
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            Clear range
          </button>
        </div>
      )}

      {/* the calendar itself */}
      <main
        key={monthKey}
        className="month-fade"
        style={{
          width: '100%',
          maxWidth: '460px',
          borderRadius: '4px',
          overflow: 'hidden',
          // real book-like shadow
          boxShadow: '0 4px 6px rgba(0,0,0,0.1), 0 12px 30px rgba(0,0,0,0.35), 0 40px 60px rgba(0,0,0,0.2)',
        }}
      >
        <HeroImage month={currentMonth} year={currentYear} />
        <CalendarBinding />
        <MonthNavigator
          month={currentMonth}
          year={currentYear}
          onPrev={goToPrevMonth}
          onNext={goToNextMonth}
        />
        <CalendarGrid
          month={currentMonth}
          year={currentYear}
          rangeStart={rangeStart}
          rangeEnd={rangeEnd}
          notes={storedMemos}
          onDayClick={toggleDateSelection}
          selectedDay={selectedDay}
        />
      </main>

      {/* range summary — only shows if range is selected */}
      {activeRangeSet && (
        <div style={{
          marginTop: '18px',
          maxWidth: '460px',
          width: '100%',
          padding: '10px 16px',
          borderRadius: '6px',
          background: 'rgba(245,240,232,0.06)',
          border: '1px solid rgba(245,240,232,0.1)',
          fontSize: '0.78rem',
          color: 'rgba(245,240,232,0.45)',
          fontFamily: 'Inter, sans-serif',
          letterSpacing: '0.03em',
        }}>
          {rangeStart?.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
          <span style={{ margin: '0 8px', opacity: 0.5 }}>→</span>
          {rangeEnd?.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </div>
      )}

      {/* plain caption below the card — no box, no icon, just text */}
      <p style={{
        marginTop: '16px',
        maxWidth: '460px',
        width: '100%',
        textAlign: 'center',
        fontSize: '0.7rem',
        color: 'rgba(245,240,232,0.38)',
        fontFamily: 'Inter, sans-serif',
        fontWeight: 400,
        letterSpacing: '0.04em',
        lineHeight: 1,
      }}>
        Tap a date to add a note &nbsp;·&nbsp; Tap two dates to select a range
      </p>

      {notePanelOpen && (
        <NotesPanel
          selectedDay={selectedDay}
          notes={storedMemos}
          onCommitNote={commitNoteToStorage}
          onClose={() => setNotePanelOpen(false)}
        />
      )}
    </div>
  )
}

export default App
