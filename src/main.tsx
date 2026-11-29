import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Decorative blueprint drawings behind sections; loaded after Tailwind so its rules apply on top
import './styles/blueprint-backgrounds.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
