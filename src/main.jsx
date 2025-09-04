import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import './index.css'
import App from './App'
import Quiz from './pages/Quiz'
import Results from './pages/Results'

const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/quiz" replace /> },
  { path: '/', element: <App />,
    children: [
      { path: 'quiz', element: <Quiz /> },
      { path: 'results', element: <Results /> },
    ]
  },
  { path: '*', element: <Navigate to="/quiz" replace /> }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
