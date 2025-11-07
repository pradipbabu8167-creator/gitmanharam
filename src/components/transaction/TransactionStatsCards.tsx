import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { TransactionStats } from '@/types/transaction'
import { 
  ArrowCircleDown, 
  ArrowCircleUp, 
  ArrowsClockwise,
  Receipt
} from '@phosphor-icons/react'

interface TransactionStatsCardsProps {
  stats: TransactionStats
  isLoading?: boolean
}

export function TransactionStatsCards({ stats, isLoading }: TransactionStatsCardsProps) {
  const statCards = [
    {
      label: 'Total Spent',
      value: stats.totalDebit.toFixed(2),
      icon: <ArrowCircleDown size={24} weight="fill" className="text-red-500" />,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-100',
    },
    {
      label: 'Total Refunded',
      value: stats.totalRefund.toFixed(2),
      icon: <ArrowsClockwise size={24} weight="fill" className="text-green-500" />,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-100',
    },
    {
      label: 'Total Credited',
      value: stats.totalCredit.toFixed(2),
      icon: <ArrowCircleUp size={24} weight="fill" className="text-blue-500" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-100',
    },
    {
      label: 'Transactions',
      value: stats.totalTransactions.toString(),
      icon: <Receipt size={24} weight="fill" className="text-purple-500" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-100',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.5,
            delay: index * 0.1,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          <Card className={`p-5 border ${stat.borderColor} ${stat.bgColor}/30 hover:shadow-md transition-all duration-200`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 mb-1">
                  {stat.label}
                </p>
                {isLoading ? (
                  <div className="h-8 w-24 bg-gray-200 animate-pulse rounded" />
                ) : (
                  <p className={`text-2xl sm:text-3xl font-bold ${stat.color} tabular-nums`}>
                    {stat.label.includes('Transactions') ? stat.value : `${stat.value}`}
                  </p>
                )}
              </div>
              <div className={`p-2.5 rounded-lg ${stat.bgColor}`}>
                {stat.icon}
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
