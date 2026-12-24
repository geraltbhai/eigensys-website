import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import ClaudeSetup from './pages/ClaudeSetup'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClaudeSetup />
  </StrictMode>,
)
