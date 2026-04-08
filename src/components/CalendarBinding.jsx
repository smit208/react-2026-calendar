// the binding between the photo and the grid
// keeping it minimal — a thin ruled line with small eyelets, not big plastic circles
function CalendarBinding() {
  const eyelets = Array.from({ length: 11 })

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '22px',
      background: '#2c2825',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      paddingLeft: '12px',
      paddingRight: '12px',
    }}>
      {/* thin rule lines top and bottom */}
      <div style={{
        position: 'absolute',
        top: '5px',
        left: 0,
        right: 0,
        height: '1px',
        background: 'rgba(255,255,255,0.08)',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '5px',
        left: 0,
        right: 0,
        height: '1px',
        background: 'rgba(255,255,255,0.08)',
      }} />

      {eyelets.map((_, i) => (
        <div
          key={i}
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: '#1a1714',
            border: '1.5px solid #4a443e',
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)',
            flexShrink: 0,
          }}
        />
      ))}
    </div>
  )
}

export default CalendarBinding
