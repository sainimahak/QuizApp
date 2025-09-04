import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'
import QuestionCard from '../components/QuestionCard'
import Timer from '../components/Timer'
import { normalizeOpenTrivia, shuffle } from '../utils/normalize'

const USE_API = false // flip to true to use Open Trivia DB
const API_URL = 'https://opentdb.com/api.php?amount=10&type=multiple'

export default function Quiz() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [questions, setQuestions] = useState([])
  const [idx, setIdx] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answers, setAnswers] = useState([]) // {questionId, selectedIndex, correctIndex, isCorrect}
  const [locked, setLocked] = useState(false)
  const [resetKey, setResetKey] = useState(0)

  // Load questions
  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError(null)
      try {
        if (USE_API) {
          const res = await fetch(API_URL)
          if (!res.ok) throw new Error('Network error')
          const data = await res.json()
          const normalized = normalizeOpenTrivia(data.results)
          if (!cancelled) setQuestions(normalized)
        } else {
          const local = await import('../data/questions.json')
          if (!cancelled) setQuestions(local.default)
        }
      } catch (e) {
        if (!cancelled) setError(e.message || 'Failed to load questions')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const total = questions.length
  const current = questions[idx]

  // handle answer selection
  function handleSelect(i) {
    if (locked) return
    setSelected(i)
  }

  function lockAnswer(auto = false) {
    if (!current) return
    if (selected == null && !auto) return // prevent locking without selection unless auto timeout
    const sel = selected ?? -1
    const isCorrect = sel === current.correctIndex
    setAnswers(prev => [
      ...prev,
      {
        questionId: current.id ?? idx,
        selectedIndex: sel,
        correctIndex: current.correctIndex,
        isCorrect,
      }
    ])
    setLocked(true)
  }

  function nextQuestion() {
    const next = idx + 1
    if (next < total) {
      setIdx(next)
      setSelected(null)
      setLocked(false)
      setResetKey(k => k + 1) // reset timer
    } else {
      // compute score and go to results
      const score = answers.filter(a => a.isCorrect).length
      const finalScore = locked
        ? (answers.filter(a => a.isCorrect).length)
        : score // it's already computed when lockedAnswer called

      const payload = {
        answers,
        total,
        // If last question wasn't locked (e.g., user directly tried to submit), recompute
        score: answers.length === total ? answers.filter(a => a.isCorrect).length : finalScore,
        questions,
      }
      // persist best score
      try {
        const best = parseInt(localStorage.getItem('best-score') || '0', 10)
        const currentScore = payload.score
        if (!Number.isNaN(best) && currentScore > best) {
          localStorage.setItem('best-score', String(currentScore))
        } else if (Number.isNaN(best)) {
          localStorage.setItem('best-score', String(currentScore))
        }
      } catch {}
      navigate('/results', { state: payload, replace: true })
    }
  }

  function handleTimeout() {
    if (!locked) {
      lockAnswer(true) // auto lock without selection
    }
  }

  if (loading) {
    return <div className="text-center text-gray-600">Loading questions…</div>
  }
  if (error) {
    return (
      <div className="max-w-xl mx-auto">
        <div className="bg-white border rounded-xl p-6 shadow">
          <p className="text-rose-600 font-semibold mb-2">Failed to load</p>
          <p className="text-gray-700 mb-4">{error}</p>
          <button
            className="px-4 py-2 rounded-lg bg-blue-600 text-white"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  if (!total) {
    return <div className="text-center text-gray-600">No questions available.</div>
  }

  const progressCurrent = Math.min(idx + (locked ? 1 : 0), total)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Question <span className="font-semibold">{idx + 1}</span> of <span className="font-semibold">{total}</span>
        </div>
        <div className="text-sm text-gray-600">
          Best: <span className="font-semibold">{localStorage.getItem('best-score') || 0}</span> / {total}
        </div>
      </div>

      <ProgressBar current={progressCurrent} total={total} />
      <Timer seconds={30} onTimeout={handleTimeout} resetKey={resetKey} />

      <QuestionCard
        question={current.question}
        options={current.options}
        selectedIndex={selected}
        onSelect={handleSelect}
        locked={locked}
        showCorrect={locked}
        correctIndex={current.correctIndex}
      />

      <div className="flex items-center justify-between gap-3">
        <button
          className="px-4 py-2 rounded-lg border bg-white hover:bg-gray-50 disabled:opacity-50"
          onClick={() => {
            if (idx === 0) return
            setIdx(i => i - 1)
            setSelected(null)
            setLocked(false)
            setResetKey(k => k + 1)
            // remove previous answer to allow change
            setAnswers(prev => prev.slice(0, -1))
          }}
          disabled={idx === 0}
        >
          Previous
        </button>

        {!locked ? (
          <button
            className="px-4 py-2 rounded-lg bg-blue-600 text-white disabled:opacity-50"
            onClick={() => lockAnswer(false)}
            disabled={selected == null}
          >
            Lock Answer
          </button>
        ) : (
          <button
            className="px-4 py-2 rounded-lg bg-blue-600 text-white"
            onClick={nextQuestion}
          >
            {idx + 1 === total ? 'Finish' : 'Next'}
          </button>
        )}
      </div>
    </div>
  )
}
