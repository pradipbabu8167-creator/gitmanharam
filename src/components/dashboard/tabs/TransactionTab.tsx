import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { transactionService } from '@/services/transaction.service'
import { dashboardService } from '@/services/dashboard.service'
import { processTransaction, calculateTransactionStats } from '@/lib/transaction-utils'
import { Transaction, ProcessedTransaction, TransactionFilterType } from '@/types/transaction'
import { toast } from 'sonner'
import { TransactionCard } from '@/components/transaction/TransactionCard'
import { TransactionFilters } from '@/components/transaction/TransactionFilters'
import { TransactionStatsCards } from '@/components/transaction/TransactionStatsCards'
import { TransactionSearch } from '@/components/transaction/TransactionSearch'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { 
  ArrowsClockwise, 
  WarningCircle,
  Receipt,
  FileText,
  DownloadSimple
} from '@phosphor-icons/react'

interface TransactionTabProps {
  userEmail: string
}

export function TransactionTab({ userEmail }: TransactionTabProps) {
  const [transactions, setTransactions] = useState<ProcessedTransaction[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filterType, setFilterType] = useState<TransactionFilterType>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [isGeneratingReport, setIsGeneratingReport] = useState(false)

  const fetchTransactions = async () => {
    if (!userEmail) return
    
    setIsLoading(true)
    setError(null)

    try {
      const data = await transactionService.getUserTransactions(userEmail)
      const processed = data.map(processTransaction)
      setTransactions(processed)
    } catch (err) {
      setError('Unable to load transactions')
      toast.error('Failed to load transaction history')
      console.error('Error fetching transactions:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleGenerateReport = async () => {
    if (!userEmail || isGeneratingReport) return

    setIsGeneratingReport(true)
    
    try {
      const report = await dashboardService.generateAccountReport(userEmail)
      
      if (report.pdf_url) {
        const response = await fetch(report.pdf_url)
        
        if (!response.ok) {
          throw new Error('Failed to download report')
        }
        
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        
        const filename = `account-report-${userEmail.split('@')[0]}-${new Date().toISOString().split('T')[0]}.pdf`
        link.download = filename
        
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
        
        toast.success('Report Downloaded Successfully', {
          description: `Balance: ${report.details.current_balance} | Tasks: ${report.details.tasks_count} | Transactions: ${report.details.transactions_count}`,
          duration: 5000,
        })
      } else {
        toast.success('Account Report Generated', {
          description: `Balance: ${report.details.current_balance} | Tasks: ${report.details.tasks_count} | Transactions: ${report.details.transactions_count}`,
          duration: 5000,
        })
      }
    } catch (err) {
      toast.error('Failed to generate account report')
      console.error('Error generating report:', err)
    } finally {
      setIsGeneratingReport(false)
    }
  }

  useEffect(() => {
    fetchTransactions()
  }, [userEmail])

  // Filter transactions
  const filteredTransactions = transactions.filter(transaction => {
    // Filter by type
    const matchesType = filterType === 'all' || transaction.type === filterType
    
    // Filter by search term
    const matchesSearch = searchTerm === '' || 
      transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.id.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesType && matchesSearch
  })

  // Calculate stats for ALL transactions (not filtered)
  const stats = calculateTransactionStats(transactions)

  // Filter counts
  const filterCounts: Record<TransactionFilterType, number> = {
    all: transactions.length,
    debit: transactions.filter(t => t.type === 'debit').length,
    refund: transactions.filter(t => t.type === 'refund').length,
    credit: transactions.filter(t => t.type === 'credit').length,
  }

  // Loading state
  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-lg" />
          ))}
        </div>
        <div className="space-y-3">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-lg" />
          ))}
        </div>
      </motion.div>
    )
  }

  // Error state
  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-16 px-4"
      >
        <WarningCircle size={64} weight="duotone" className="text-red-400 mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Unable to Load Transactions</h3>
        <p className="text-gray-600 mb-6 text-center max-w-md">
          We couldn't retrieve your transaction history. Please try again.
        </p>
        <Button 
          onClick={fetchTransactions}
          className="bg-black hover:bg-gray-900 text-white"
        >
          <ArrowsClockwise size={18} weight="bold" className="mr-2" />
          Retry
        </Button>
      </motion.div>
    )
  }

  // Empty state
  if (transactions.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-16 px-4"
      >
        <Receipt size={64} weight="duotone" className="text-gray-300 mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Transactions Yet</h3>
        <p className="text-gray-600 text-center max-w-md">
          Your transaction history will appear here once you start creating content.
        </p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Stats Cards */}
      <TransactionStatsCards stats={stats} />

      {/* Report Generation Card */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-xl p-4 sm:p-5"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-white rounded-lg border border-gray-200 shadow-sm">
              <FileText size={24} weight="duotone" className="text-gray-700" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">
                Account Report
              </h3>
              <p className="text-sm text-gray-600">
                Download a comprehensive report of your account activity, balance, and transactions
              </p>
            </div>
          </div>
          <Button 
            onClick={handleGenerateReport}
            disabled={isGeneratingReport}
            className="bg-black hover:bg-gray-900 text-white shadow-sm whitespace-nowrap"
          >
            {isGeneratingReport ? (
              <>
                <ArrowsClockwise size={18} weight="bold" className="animate-spin" />
                <span className="ml-2">Generating...</span>
              </>
            ) : (
              <>
                <DownloadSimple size={18} weight="bold" />
                <span className="ml-2">Download Report</span>
              </>
            )}
          </Button>
        </div>
      </motion.div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex-1 w-full sm:max-w-md">
          <TransactionSearch 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        </div>
        <Button 
          variant="outline"
          size="sm"
          onClick={fetchTransactions}
          className="border-gray-300 hover:bg-gray-50"
        >
          <ArrowsClockwise size={16} weight="bold" />
          <span className="ml-2">Refresh</span>
        </Button>
      </div>

      {/* Filters */}
      <TransactionFilters
        activeFilter={filterType}
        onFilterChange={setFilterType}
        counts={filterCounts}
      />

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing <span className="font-semibold text-gray-900">{filteredTransactions.length}</span> of{' '}
          <span className="font-semibold text-gray-900">{transactions.length}</span> transactions
        </p>
      </div>

      {/* Transactions List */}
      <AnimatePresence mode="wait">
        {filteredTransactions.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center py-12 px-4"
          >
            <Receipt size={48} weight="duotone" className="text-gray-300 mb-3" />
            <p className="text-gray-600 text-center">
              No transactions match your search or filter.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            {filteredTransactions.map((transaction, index) => (
              <TransactionCard
                key={transaction.id}
                transaction={transaction}
                index={index}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
