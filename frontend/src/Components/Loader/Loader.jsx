import React, { useEffect, useState } from 'react'
import './Loader.css'

const LOGO_IMG =
  'https://pub-8382ff802c54498292e372e9637656c3.r2.dev/assets/LOGO2-removebg-preview.webp'

const DURATION = 2450 // ms, total loader time

const Loader = ({ onComplete, duration = DURATION }) => {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
      if (onComplete) onComplete()
    }, duration)
    return () => clearTimeout(timer)
  }, [duration, onComplete])

  if (!visible) return null

  return (
    <div
      className="loader"
      style={{ '--loader-duration': `${duration}ms` }}
      role="status"
      aria-live="polite"
      aria-label="Loading rainbow photogrraphy"
    >
      <div className="loader__aura" aria-hidden="true" />

      <div className="loader__dust" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            style={{
              '--i': i,
              '--size': `${2 + (i % 3)}px`,
              '--dur': `${1.6 + (i % 4) * 0.25}s`,
              '--drift': `${((i % 5) - 2) * 14}px`,
            }}
          />
        ))}
      </div>

      <div className="loader__content">
        <div className="loader__emblem">
          <span className="loader__ring" aria-hidden="true" />

          <div className="loader__disc">
            <img src={LOGO_IMG} alt="rainbow photogrraphy" draggable="false" />
            <span className="loader__shine" aria-hidden="true" />
          </div>

          {/* Two circular golden light orbits */}
          <span
            className="loader__orbit loader__orbit--cw"
            aria-hidden="true"
          />
          <span
            className="loader__orbit loader__orbit--ccw"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  )
}

export default Loader