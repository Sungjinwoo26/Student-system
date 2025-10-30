import React from 'react'

export default function Input({ label, error, id, ...props }) {
  return (
    <div className="flex flex-col">
      {label && <label htmlFor={id} className="text-sm font-medium mb-1">{label}</label>}
      <input
        id={id}
        className={`px-3 py-2 rounded border ${error ? 'border-red-500' : 'border-gray-300'} bg-white dark:bg-gray-700 text-gray-900`}
        {...props}
      />
      {error && <span className="text-sm text-red-600 mt-1">{error}</span>}
    </div>
  )
}
