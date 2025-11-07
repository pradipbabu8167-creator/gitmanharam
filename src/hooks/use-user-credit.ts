import { useState, useEffect, useCallback } from 'react'
import { dashboardService } from '@/services/dashboard.service'
import { env } from '@/config/env'

interface UseUserCreditResult {
  credit: number | null
  isLoading: boolean
  error: string | null
  refetch: () => Promise<void>
}

export function useUserCredit(email: string | null): UseUserCreditResult {
  const [credit, setCredit] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCredit = useCallback(async () => {
    if (!email) {
      setIsLoading(false)
      return
    }

    try {
      setError(null)
      const response = await dashboardService.getUserBalance(email)
      setCredit(response.balance)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch credit')
      console.error('Error fetching user credit:', err)
    } finally {
      setIsLoading(false)
    }
  }, [email])

  useEffect(() => {
    fetchCredit()

    const interval = setInterval(() => {
      fetchCredit()
    }, env.creditRefreshInterval)

    return () => clearInterval(interval)
  }, [fetchCredit])

  return {
    credit,
    isLoading,
    error,
    refetch: fetchCredit,
  }
}
