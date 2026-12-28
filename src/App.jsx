import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'

import AppRoutes from './routes/AppRoutes'
import AuthProvider from './context/AuthContext'

function App() {
  return (
    <>
      <BrowserRouter>
      <AuthProvider> <AppRoutes/></AuthProvider>
      </BrowserRouter>
    </>
  )
}

export default App
