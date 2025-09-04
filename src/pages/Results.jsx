import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function Results() {
  const navigate = useNavigate()
  const { state } = useLocation()
  if (!state) {
    return (
      <div className="text-center">
        <p className="mb-4">No results to show.</p>
        <button className="px-4 py-2 rounded-lg bg-blue-600 text-white" onClick={() => navigate('/quiz')}>
          Start Quiz
        </button>
      </div>
    )
  }

  const { answers, total, questions } = state
  const score = answers.filter(a => a.isCorrect).length

  return (
    <div className="space-y-6">
      <div className="bg-white border rounded-2xl p-6 shadow">
        <h2 className="text-xl font-semibold mb-2">Your Score</h2>
        <p className="text-3xl font-bold">{score} / {total}</p>
        <p className="text-sm text-gray-600 mt-1">
          {Math.round((score / total) * 100)}% correct
        </p>
        <div className="mt-4 flex items-center gap-3">
          <button
            className="px-4 py-2 rounded-lg bg-blue-600 text-white"
            onClick={() => navigate('/quiz', { replace: true })}
          >
            Restart Quiz
          </button>
        </div>
      </div>

      <div className="bg-white border rounded-2xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-4">Answer Summary</h3>
        <ol className="space-y-4 list-decimal pl-5">
          {questions.map((q, i) => {
            const a = answers[i]
            const userPicked = a?.selectedIndex
            return (
              <li key={i} className="">
                <div className="font-medium">{q.question}</div>
                <div className="mt-2 grid gap-1 text-sm">
                  {q.options.map((opt, idx) => {
                    const isCorrect = idx === q.correctIndex
                    const isUser = idx === userPicked
                    return (
                      <div
                        key={idx}
                        className={
                          'rounded-md px-3 py-2 border ' +
                          (isCorrect ? 'bg-emerald-50 border-emerald-500' :
                          isUser && !isCorrect ? 'bg-rose-50 border-rose-500' : '')
                        }
                      >
                        <span className="font-medium">{String.fromCharCode(65 + idx)}.</span>{' '}{opt}
                        {isCorrect && <span className="ml-2 text-emerald-700 font-medium">(Correct)</span>}
                        {isUser && !isCorrect && <span className="ml-2 text-rose-700">(Your choice)</span>}
                      </div>
                    )
                  })}
                  {userPicked === -1 && (
                    <div className="text-rose-600">No answer selected (timed out)</div>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
