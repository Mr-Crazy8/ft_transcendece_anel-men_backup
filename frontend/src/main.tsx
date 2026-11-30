import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { bootstrapAuth } from './utils/api'

// ── CHANGED: restore the session before the first render.
// `refresh` cookie -> new access token -> current user, so the app already
// knows whether the visitor is signed in (no login-page flash for logged-in users).
bootstrapAuth().finally(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
