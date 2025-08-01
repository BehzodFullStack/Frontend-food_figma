import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // ❗ Routerni import qilamiz
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> {/* ❗ Router konteksti bu yerda */}
      <App />
    </BrowserRouter>
  </StrictMode>
)
