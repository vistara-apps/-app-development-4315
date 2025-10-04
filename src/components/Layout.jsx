import React from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'

const Layout = ({ children }) => {
  const location = useLocation()
  const isLanding = location.pathname === '/'

  return (
    <div className="min-h-screen bg-background">
      {!isLanding && <Navbar />}
      <main className={isLanding ? '' : 'pt-16'}>
        {children}
      </main>
    </div>
  )
}

export default Layout