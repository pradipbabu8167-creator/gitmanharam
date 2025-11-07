import { apiClient } from '@/lib/api-client'
import { env } from '@/config/env'

interface UserBalanceResponse {
  email: string
  balance: number
}

interface AccountReportDetails {
  current_balance: number
  tasks_count: number
  transactions_count: number
}

interface AccountReportResponse {
  email: string
  message: string
  details: AccountReportDetails
  pdf_url?: string
}

export const dashboardService = {
  async getUserBalance(email: string): Promise<UserBalanceResponse> {
    return apiClient.get<UserBalanceResponse>(
      `/admin/balance/${encodeURIComponent(email)}`,
      {
        'Authorization': `Bearer ${env.dashboardApiKey}`,
      }
    )
  },

  async generateAccountReport(email: string): Promise<AccountReportResponse> {
    return apiClient.post<AccountReportResponse>(
      '/account-report',
      { email },
      {
        'Authorization': `Bearer ${env.dashboardApiKey}`,
      }
    )
  },
}
