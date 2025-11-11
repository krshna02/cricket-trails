import { GoogleOAuthProvider } from '@react-oauth/google'
import App from './App'
import './styles.css'

import React from 'react'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId="46472573893-q0sor8lt7oa0cvps1p508ltsebujdu8g.apps.googleusercontent.com">
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
)
