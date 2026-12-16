import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { PersonnelProvider } from './Personnel'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PersonnelProvider><App /></PersonnelProvider>
  </React.StrictMode>,
)
