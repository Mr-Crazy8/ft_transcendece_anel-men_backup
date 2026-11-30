import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import {bootstrapAuth} from '../src/utils/api.ts'

// Fire the session restore, but do not block the first paint on it: a slow or
// stalled /auth/refresh used to freeze the app on a blank screen.
bootstrapAuth()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
