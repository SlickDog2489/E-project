import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Store from './store'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Store />
  </StrictMode>,
)
