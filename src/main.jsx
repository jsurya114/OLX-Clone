import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import AuthProvider, { FirebaseContext } from './shared/FirebaseContext.jsx';
import { db } from './firebase/config.js';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FirebaseContext.Provider value={{db}}>
      <AuthProvider>
      <App />
    </AuthProvider>
    </FirebaseContext.Provider>
  </StrictMode>,
)
