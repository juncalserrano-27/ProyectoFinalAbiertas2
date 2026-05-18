import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CarsProvider } from './context/CarsContext'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CarsProvider>
      <App />
    </CarsProvider>
  </StrictMode>,
)
