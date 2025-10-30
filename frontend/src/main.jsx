import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

// Start MSW in development before rendering the app. This ensures
// that fetch/axios requests to /api/* are intercepted by the mock
// service worker before the UI issues requests.
async function prepareAndRender() {
  if (import.meta.env.DEV) {
    try {
      const { worker } = await import('./mocks/browser')
      await worker.start({ onUnhandledRequest: 'bypass' })
      // small delay can help in some environments, but avoid for speed
    } catch (e) {
      // If MSW fails to start we still render the app but log the error.
      // In CI or production this code path won't run because import.meta.env.DEV is false.
      // eslint-disable-next-line no-console
      console.error('Failed to start MSW', e)
    }
  }

  createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  )
}

prepareAndRender()
