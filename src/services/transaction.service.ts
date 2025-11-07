import { apiClient } from '@/lib/api-client'
import { env } from '@/config/env'
import type { Transaction } from '@/types/transaction'

export const transactionService = {
  async getUserTransactions(email: string): Promise<Transaction[]> {
    return apiClient.get<Transaction[]>(
      `/transactions/${encodeURIComponent(email)}`,
      {
        'Authorization': `Bearer ${env.dashboardApiKey}`
      }
    )
  }
}
