import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'; // <--- أتأكد إن السطر ده موجود ومكتوب صح كدة
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
