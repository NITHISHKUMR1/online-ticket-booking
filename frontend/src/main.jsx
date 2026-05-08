import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Toaster } from 'react-hot-toast'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: '#1a2235',
          color: '#f1f5f9',
          border: '1px solid rgba(245,158,11,0.3)',
          borderRadius: '12px',
          fontFamily: 'Outfit, sans-serif',
          fontSize: '0.9rem',
        },
        success: { iconTheme: { primary: '#f59e0b', secondary: '#000' } },
        error:   { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
      }}
    />
  </React.StrictMode>,
)
