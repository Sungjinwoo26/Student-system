import React, { useEffect, useRef } from 'react'

/**
 * Simple accessible modal with focus trap.
 * Usage: <Modal open={open} onClose={() => setOpen(false)}>...</Modal>
 */
export default function Modal({ open, onClose, children, title = 'Modal' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const previousActive = document.activeElement
    const node = ref.current
    // focus first focusable element
    const focusable = node.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    focusable?.focus()

    function onKey(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        // basic focus trap
        const focusables = node.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      previousActive?.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div ref={ref} role="dialog" aria-modal="true" aria-label={title} className="z-10 max-w-lg w-full mx-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">{title}</h3>
            <button onClick={onClose} aria-label="Close" className="text-gray-600">✕</button>
          </div>
          <div>{children}</div>
        </div>
      </div>
    </div>
  )
}
