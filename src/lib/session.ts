interface UserSession {
  email: string
  id: string
  token: string
  createdAt: number
}

const SESSION_KEY = 'vt_session'
const SESSION_TIMEOUT = 24 * 60 * 60 * 1000

export const sessionManager = {
  setSession(email: string, id: string, token: string): void {
    const session: UserSession = {
      email,
      id,
      token,
      createdAt: Date.now(),
    }
    
    try {
      const encryptedSession = btoa(JSON.stringify(session))
      localStorage.setItem(SESSION_KEY, encryptedSession)
    } catch (error) {
      console.error('Failed to save session:', error)
    }
  },

  getSession(): UserSession | null {
    try {
      const encryptedSession = localStorage.getItem(SESSION_KEY)
      if (!encryptedSession) {
        return null
      }

      const session: UserSession = JSON.parse(atob(encryptedSession))
      
      if (Date.now() - session.createdAt > SESSION_TIMEOUT) {
        this.clearSession()
        return null
      }

      return session
    } catch (error) {
      console.error('Failed to retrieve session:', error)
      this.clearSession()
      return null
    }
  },

  getUserEmail(): string | null {
    const session = this.getSession()
    return session?.email || null
  },

  getToken(): string | null {
    const session = this.getSession()
    return session?.token || null
  },

  isAuthenticated(): boolean {
    return this.getSession() !== null
  },

  clearSession(): void {
    localStorage.removeItem(SESSION_KEY)
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
  },

  updateToken(token: string): void {
    const session = this.getSession()
    if (session) {
      this.setSession(session.email, session.id, token)
    }
  },
}
