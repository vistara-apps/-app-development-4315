import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate checking for existing session
    const existingUser = localStorage.getItem('ideaforge_user')
    if (existingUser) {
      setUser(JSON.parse(existingUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email, niche) => {
    // Simulate login
    const userData = {
      id: Date.now(),
      email,
      niche,
      scanCredits: 1, // Free scan for new users
      createdAt: new Date().toISOString(),
      lastScanDate: null
    }
    
    localStorage.setItem('ideaforge_user', JSON.stringify(userData))
    setUser(userData)
    return userData
  }

  const logout = () => {
    localStorage.removeItem('ideaforge_user')
    setUser(null)
  }

  const updateCredits = (newCredits) => {
    const updatedUser = { ...user, scanCredits: newCredits }
    localStorage.setItem('ideaforge_user', JSON.stringify(updatedUser))
    setUser(updatedUser)
  }

  const useCredit = () => {
    if (user.scanCredits > 0) {
      updateCredits(user.scanCredits - 1)
      return true
    }
    return false
  }

  return (
    <UserContext.Provider value={{
      user,
      isLoading,
      login,
      logout,
      updateCredits,
      useCredit
    }}>
      {children}
    </UserContext.Provider>
  )
}