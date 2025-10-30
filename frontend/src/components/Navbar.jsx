import React, { useEffect, useState } from 'react'

export default function Navbar() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <header className="bg-white dark:bg-gray-900 border-b">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Student Management System</h1>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setDark(d => !d)}
            aria-label="Toggle dark mode"
            className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {dark ? '🌙' : '☀️'}
          </button>
          <div className="text-sm text-gray-600 dark:text-gray-300">Admin</div>
        </div>
      </div>
    </header>
  )
}
