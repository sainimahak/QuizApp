// Helpers for working with Open Trivia DB and local JSON

// Decode HTML entities often present in Open Trivia DB questions
export function decodeHTMLEntities(text) {
  const txt = document.createElement('textarea')
  txt.innerHTML = text
  return txt.value
}

// Shuffle array (Fisher-Yates)
export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Normalize Open Trivia DB results into our UI model
export function normalizeOpenTrivia(results) {
  return results.map((q, idx) => {
    const all = shuffle([q.correct_answer, ...q.incorrect_answers])
    const correctIndex = all.indexOf(q.correct_answer)
    return {
      id: `api-${idx}`,
      question: decodeHTMLEntities(q.question),
      options: all.map(decodeHTMLEntities),
      correctIndex
    }
  })
}
