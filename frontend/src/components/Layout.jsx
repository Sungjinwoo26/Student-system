import React from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="md:flex">
        <Sidebar />
        <div className="flex-1 min-w-0">
          <Navbar />
          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
