import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import Os from './Os.tsx'
import Window from './Component/Window/Window.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Window/>
    {/* <Os /> */}
  </StrictMode>,
)



