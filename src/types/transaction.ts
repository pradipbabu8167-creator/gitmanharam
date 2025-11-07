export interface Transaction {
  id: string
  user_email: string
  type: 'debit' | 'refund' | 'credit'
  amount: number
  description: string
  created_at: string
}

export interface ProcessedTransaction extends Transaction {
  formattedDate: string
  formattedTime: string
  formattedAmount: string
}

export interface TransactionStats {
  totalDebit: number
  totalRefund: number
  totalCredit: number
  totalTransactions: number
}

export type TransactionFilterType = 'all' | 'debit' | 'refund' | 'credit'
