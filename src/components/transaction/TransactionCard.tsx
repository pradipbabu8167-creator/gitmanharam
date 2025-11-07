import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ProcessedTransaction } from '@/types/transaction'
import { getTransactionTypeColor, getTransactionTypeIcon } from '@/lib/transaction-utils'
import { 
  ArrowCircleDown, 
  ArrowCircleUp, 
  ArrowsClockwise,
  Clock,
  Receipt
} from '@phosphor-icons/react'

interface TransactionCardProps {
  transaction: ProcessedTransaction
  index: number
}

export function TransactionCard({ transaction, index }: TransactionCardProps) {
  const isDebit = transaction.type === 'debit'
  const isRefund = transaction.type === 'refund'
  const isCredit = transaction.type === 'credit'

  const getIcon = () => {
    if (isDebit) return <ArrowCircleDown size={24} weight="fill" className="text-red-500" />
    if (isRefund) return <ArrowsClockwise size={24} weight="fill" className="text-green-500" />
    if (isCredit) return <ArrowCircleUp size={24} weight="fill" className="text-blue-500" />
    return <Receipt size={24} weight="regular" className="text-gray-500" />
  }

  const getAmountColor = () => {
    if (isDebit) return 'text-red-600'
    if (isRefund) return 'text-green-600'
    if (isCredit) return 'text-blue-600'
    return 'text-gray-600'
  }

  const getAmountPrefix = () => {
    if (isDebit) return '-'
    if (isRefund || isCredit) return '+'
    return ''
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      <Card className="p-4 sm:p-5 hover:shadow-md transition-all duration-200 border border-gray-200/60 bg-white">
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div className="flex-shrink-0 mt-1">
            {getIcon()}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex-1 min-w-0">
                <p className="text-sm sm:text-base font-medium text-gray-900 leading-snug mb-1">
                  {transaction.description}
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge 
                    variant="outline" 
                    className={`text-xs font-medium capitalize ${getTransactionTypeColor(transaction.type)}`}
                  >
                    {transaction.type}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock size={14} weight="regular" />
                    <span>{transaction.formattedTime}</span>
                  </div>
                </div>
              </div>

              {/* Amount */}
              <div className="flex-shrink-0 text-right">
                <p className={`text-lg sm:text-xl font-bold ${getAmountColor()} tabular-nums`}>
                  {getAmountPrefix()}{transaction.formattedAmount}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {transaction.formattedDate}
                </p>
              </div>
            </div>

            {/* Transaction ID */}
            <p className="text-xs text-gray-400 font-mono truncate mt-2">
              ID: {transaction.id}
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
