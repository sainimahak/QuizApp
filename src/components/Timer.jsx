import React, { useEffect, useState } from 'react'

export default function Timer({ seconds = 30, onTimeout, resetKey }) {
  const [timeLeft, setTimeLeft] = useState(seconds)

  useEffect(() => {
    setTimeLeft(seconds)
  }, [resetKey, seconds])

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeout?.()
      return
    }
    const id = setTimeout(() => setTimeLeft(t => t - 1), 1000)
    return () => clearTimeout(id)
  }, [timeLeft, onTimeout])

  const pct = Math.round((timeLeft / seconds) * 100)

  return (
    <div className="flex items-center justify-between gap-3 text-sm text-gray-700">
      <div className="w-full bg-gray-200 h-2 rounded">
        <div className="h-2 rounded bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
      </div>
      <span className="tabular-nums w-12 text-right">{timeLeft}s</span>
    </div>
  )
}
