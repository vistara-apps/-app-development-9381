import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  const login = (email, password) => {
    // Mock login logic
    if (email && password) {
      setUser({
        userId: '1',
        email,
        subscriptionTier: 'Pro',
        createdAt: new Date().toISOString()
      })
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  const signup = (email, password, name) => {
    // Mock signup logic
    if (email && password && name) {
      setUser({
        userId: '1',
        email,
        name,
        subscriptionTier: 'Basic',
        createdAt: new Date().toISOString()
      })
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
  }

  const value = {
    user,
    isAuthenticated,
    login,
    signup,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}