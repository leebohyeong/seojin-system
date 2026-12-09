import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/scss/reset.scss'
import './assets/scss/common.scss'
import './i18n.js'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
