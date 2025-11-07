import { useState, useEffect } from 'react'
import { AuthPage } from '@/components/auth/AuthPage'
import { Dashboard } from '@/components/Dashboard'
import { Toaster } from '@/components/ui/sonner'
import { sessionManager } from '@/lib/session'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const session = sessionManager.getSession()
    setIsAuthenticated(session !== null)
    setIsLoading(false)
  }, [])

  const handleAuthSuccess = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    sessionManager.clearSession()
    setIsAuthenticated(false)
  }

  if (isLoading) {
    return null
  }

  return (
    <>
      {isAuthenticated ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <AuthPage onAuthSuccess={handleAuthSuccess} />
      )}
      <Toaster />
    </>
  )
}

export default App