import React from 'react'
import { NavLink } from 'react-router-dom'

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: (p) => (<svg {...p} viewBox="0 0 24 24" fill="none"><path d="M3 13h8V3H3v10zM3 21h8v-6H3v6zM13 21h8V11h-8v10zM13 3v6h8V3h-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>) },
  { to: '/students', label: 'Students', icon: (p) => (<svg {...p} viewBox="0 0 24 24" fill="none"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zM6 20v-1c0-2.8 2.2-5 5-5h2c2.8 0 5 2.2 5 5v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>) },
  { to: '/attendance', label: 'Attendance', icon: (p) => (<svg {...p} viewBox="0 0 24 24" fill="none"><path d="M3 7h18M12 11v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>) },
  { to: '/marks', label: 'Marks', icon: (p) => (<svg {...p} viewBox="0 0 24 24" fill="none"><path d="M12 2l3 7h7l-5.5 4.5L19 22l-7-4-7 4 1.5-8.5L1 9h7l3-7z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/></svg>) },
  { to: '/reports', label: 'Reports', icon: (p) => (<svg {...p} viewBox="0 0 24 24" fill="none"><path d="M3 3h18v18H3zM7 7h10M7 11h10M7 15h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>) },
  { to: '/imports', label: 'Imports', icon: (p) => (<svg {...p} viewBox="0 0 24 24" fill="none"><path d="M12 3v12M8 7l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>) },
  { to: '/admin', label: 'Admin', icon: (p) => (<svg {...p} viewBox="0 0 24 24" fill="none"><path d="M12 12a4 4 0 100-8 4 4 0 000 8zM6 20a6 6 0 0112 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>) }
]

const NavItem = ({ to, label, icon: Icon }) => (
  <NavLink to={to} className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded ${isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'}`}>
    <span className="w-5 h-5 text-gray-500 dark:text-gray-300" aria-hidden>
      {Icon({ width: 20, height: 20, className: 'w-5 h-5' })}
    </span>
    <span className="text-sm">{label}</span>
  </NavLink>
)

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r hidden md:block">
      <div className="h-full p-4">
        <nav className="space-y-1">
          {items.map(i => <NavItem key={i.to} {...i} />)}
        </nav>
      </div>
    </aside>
  )
}
