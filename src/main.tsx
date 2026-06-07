import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { AuthProvider } from './context/AuthContext.tsx' // <--- Πρόσθεσε αυτό το import

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider> {/* <--- Άνοιξε το AuthProvider εδώ */}
      <App />
    </AuthProvider> {/* <--- Κλείσε το AuthProvider εδώ */}
  </React.StrictMode>,
)