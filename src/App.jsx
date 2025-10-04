import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { UserProvider } from './contexts/UserContext'
import { ToastProvider } from './contexts/ToastContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Validation from './pages/Validation'
import TrendScanner from './pages/TrendScanner'
import ProductOutliner from './pages/ProductOutliner'
import PricingAssistant from './pages/PricingAssistant'
import Landing from './pages/Landing'

function App() {
  return (
    <UserProvider>
      <ToastProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/validation" element={<Validation />} />
            <Route path="/trends" element={<TrendScanner />} />
            <Route path="/outliner" element={<ProductOutliner />} />
            <Route path="/pricing" element={<PricingAssistant />} />
          </Routes>
        </Layout>
      </ToastProvider>
    </UserProvider>
  )
}

export default App