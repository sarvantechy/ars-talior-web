import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './global.css'
import MainSite from './MainSite.tsx'
import { initializeAnalytics } from './analytics'

initializeAnalytics()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MainSite />
  </StrictMode>,
)
