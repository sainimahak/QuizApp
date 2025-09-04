
# Quiz App (React + Vite + Tailwind)

A clean, responsive quiz app that shows one question at a time, tracks your score, and presents a detailed results page. Built with React functional components, hooks, and React Router.

## Features
- 10 MCQs (from local JSON by default) — easily switch to Open Trivia DB API
- One question at a time, 4 options each
- Prevent progress until an answer is locked (unless timer expires)
- 30s **timer per question** with auto-lock on timeout
- Progress indicator + best score persisted in `localStorage`
- Results page with correct/incorrect breakdown and **Restart Quiz**
- Responsive UI with TailwindCSS

## Getting Started

```bash
# 1) Install deps
npm install

# 2) Start dev server
npm run dev

# 3) Build for production
npm run build && npm run preview
```

Open http://localhost:5173 in your browser for development.

## Switch to Open Trivia DB (API)
Open `src/pages/Quiz.jsx` and set:
```js
const USE_API = true
```
The app will fetch 10 multiple choice questions and normalize them for the UI.
It also handles loading and error states.

## Project Structure
```
quiz-app/
  ├── index.html
  ├── package.json
  ├── postcss.config.js
  ├── tailwind.config.js
  ├── vite.config.js
  ├── public/
  │   └── favicon.svg
  └── src/
      ├── App.jsx
      ├── index.css
      ├── main.jsx
      ├── components/
      │   ├── ProgressBar.jsx
      │   ├── QuestionCard.jsx
      │   └── Timer.jsx
      ├── data/
      │   └── questions.json
      ├── pages/
      │   ├── Quiz.jsx
      │   └── Results.jsx
      └── utils/
          └── normalize.js
```

## Accessibility
- Keyboard focus styles on options and buttons
- ARIA attributes on progress bar

## Notes for Reviewers
- The UI is kept intentionally simple and readable.
- State flow: Load → Select → Lock → Next → Results → Restart.
- Edge cases handled: API/network failure, empty list fallback, timeout without selection.

## License
MIT
