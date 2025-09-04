import React from 'react'
import clsx from 'clsx'

export default function QuestionCard({
  question,
  options,
  selectedIndex,
  onSelect,
  locked,
  showCorrect,
  correctIndex,
}) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 border">
      <h2 className="text-lg font-semibold mb-4">{question}</h2>
      <div className="grid gap-3">
        {options.map((opt, idx) => {
          const isSelected = selectedIndex === idx
          const isCorrect = showCorrect && idx === correctIndex
          const isWrong = showCorrect && isSelected && idx !== correctIndex

          return (
            <button
              key={idx}
              type="button"
              disabled={locked}
              onClick={() => onSelect(idx)}
              className={clsx(
                'text-left border rounded-xl px-4 py-3 transition transform active:scale-[0.99] focus:outline-none focus:ring',
                isSelected && !showCorrect && 'border-blue-500 ring-2 ring-blue-200',
                isCorrect && 'border-emerald-500 bg-emerald-50',
                isWrong && 'border-rose-500 bg-rose-50',
                !isSelected && !isCorrect && !isWrong && 'hover:bg-gray-50'
              )}
              aria-pressed={isSelected}
            >
              <span className="font-medium">{String.fromCharCode(65 + idx)}.</span>{' '}
              <span>{opt}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
