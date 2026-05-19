import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@winnimal-ui/theme/index.css'
import './styles/layout.css'
import './styles/login.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
