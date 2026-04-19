import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'

export default function Timer({ duration = 30, onTimeUp, paused }) {
  const [secondsLeft, setSecondsLeft] = useState(duration)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (paused) {
      clearInterval(intervalRef.current)
      return
    }

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          onTimeUp?.()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [paused, onTimeUp])

  const pct = secondsLeft / duration
  const radius = 24
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - pct)

  const color = pct > 0.5 ? '#7c5af6' : pct > 0.25 ? '#f59e0b' : '#ef4444'

  return (
    <div className="flex items-center gap-3">
      <div className="relative w-14 h-14">
        <svg className="w-14 h-14 -rotate-90" viewBox="0 0 60 60">
          <circle cx="30" cy="30" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
          <motion.circle
            cx="30"
            cy="30"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 0.9s linear, stroke 0.5s ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            key={secondsLeft}
            initial={{ scale: 1.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="font-display font-black text-sm"
            style={{ color }}
          >
            {secondsLeft}
          </motion.span>
        </div>
      </div>
      <span className="text-white/30 text-xs font-body font-medium">seconds left</span>
    </div>
  )
}
