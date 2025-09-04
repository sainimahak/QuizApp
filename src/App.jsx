import React from 'react'
import { Outlet, NavLink } from 'react-router-dom'

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/favicon.svg" alt="logo" className="w-8 h-8" />
            <h1 className="text-xl font-semibold">Quiz App</h1>
          </div>
          <nav className="text-sm">
            <NavLink to="/quiz" className={({isActive}) => isActive ? 'font-semibold' : ''}>Quiz</NavLink>
          </nav>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 py-8">
        <Outlet />
      </main>
      <footer className="text-center text-xs text-gray-500 py-6">Built with React + Vite + Tailwind</footer>
    </div>
  )
}
