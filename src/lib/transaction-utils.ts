import { Transaction, ProcessedTransaction, TransactionStats } from '@/types/transaction'
import { format, parseISO } from 'date-fns'

export function processTransaction(transaction: Transaction): ProcessedTransaction {
  const date = parseISO(transaction.created_at)
  
  return {
    ...transaction,
    formattedDate: format(date, 'MMM dd, yyyy'),
    formattedTime: format(date, 'hh:mm a'),
    formattedAmount: transaction.amount.toFixed(2),
  }
}

export function calculateTransactionStats(transactions: Transaction[]): TransactionStats {
  const stats: TransactionStats = {
    totalDebit: 0,
    totalRefund: 0,
    totalCredit: 0,
    totalTransactions: transactions.length,
  }

  transactions.forEach(transaction => {
    switch (transaction.type) {
      case 'debit':
        stats.totalDebit += transaction.amount
        break
      case 'refund':
        stats.totalRefund += transaction.amount
        break
      case 'credit':
        stats.totalCredit += transaction.amount
        break
    }
  })

  return stats
}

export function getTransactionTypeColor(type: string): string {
  switch (type) {
    case 'debit':
      return 'text-red-600 bg-red-50 border-red-200'
    case 'refund':
      return 'text-green-600 bg-green-50 border-green-200'
    case 'credit':
      return 'text-blue-600 bg-blue-50 border-blue-200'
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200'
  }
}

export function getTransactionTypeIcon(type: string): string {
  switch (type) {
    case 'debit':
      return '↓'
    case 'refund':
      return '↺'
    case 'credit':
      return '↑'
    default:
      return '•'
  }
}
