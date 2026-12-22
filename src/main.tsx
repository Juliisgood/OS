import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Os from './Os.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
   
    <Os />
  </StrictMode>,
)



