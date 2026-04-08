import { MONTH_IMAGES, MONTH_NAMES } from '../utils/constants'

function HeroImage({ month, year }) {
  const imgSrc = MONTH_IMAGES[month]
  const monthName = MONTH_NAMES[month]

  return (
    <div style={{ position: 'relative', width: '100%', height: '320px', overflow: 'hidden' }}>
      <img
        src={imgSrc}
        alt={`${monthName} ${year}`}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 40%',
          display: 'block',
        }}
      />

      {/* darkening vignette at bottom */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0) 30%, rgba(0,0,0,0.55) 100%)',
      }} />

      {/* month name in the bottom-left — Playfair Display italic */}
      <div style={{
        position: 'absolute',
        bottom: '22px',
        left: '28px',
        right: '28px',
      }}>
        <span style={{
          display: 'block',
          fontFamily: "'Inter', sans-serif",
          fontWeight: 300,
          fontSize: '0.67rem',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.75)',
          marginBottom: '5px',
        }}>
          {year}
        </span>
        <span style={{
          display: 'block',
          fontFamily: "'Playfair Display', Georgia, serif",
          fontStyle: 'italic',
          fontWeight: 400,
          fontSize: '2.8rem',
          lineHeight: 1,
          color: '#ffffff',
          textShadow: '0 2px 12px rgba(0,0,0,0.4)',
          letterSpacing: '-0.01em',
        }}>
          {monthName}
        </span>
      </div>
    </div>
  )
}

export default HeroImage
