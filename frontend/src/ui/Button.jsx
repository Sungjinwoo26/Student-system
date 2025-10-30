import React from 'react'

/**
 * Button component with simple variants: primary, ghost, icon
 * Props: variant, onClick, className, children, aria-label
 */
export default function Button({ variant = 'primary', className = '', children, ...props }) {
  const base = 'inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium focus:outline-none'
  const variants = {
    primary: 'bg-brand text-white shadow hover:bg-blue-600',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100',
    icon: 'p-2 rounded-full hover:bg-gray-100'
  }

  return (
    <button className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </button>
  )
}
