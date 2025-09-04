import React from 'react'

export default function ProgressBar({ current, total }) {
  const pct = total ? Math.round((current / total) * 100) : 0
  return (
    <div className="w-full bg-gray-200 h-2 rounded">
      <div
        className="h-2 rounded bg-blue-500 transition-all"
        style={{ width: `${pct}%` }}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        role="progressbar"
      />
    </div>
  )
}
