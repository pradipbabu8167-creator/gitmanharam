import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { TransactionFilterType } from '@/types/transaction'
import { 
  FunnelSimple, 
  ArrowCircleDown, 
  ArrowCircleUp, 
  ArrowsClockwise 
} from '@phosphor-icons/react'

interface TransactionFiltersProps {
  activeFilter: TransactionFilterType
  onFilterChange: (filter: TransactionFilterType) => void
  counts: Record<TransactionFilterType, number>
}

const filters: Array<{
  id: TransactionFilterType
  label: string
  icon: React.ReactNode
}> = [
  { 
    id: 'all', 
    label: 'All', 
    icon: <FunnelSimple size={16} weight="fill" /> 
  },
  { 
    id: 'debit', 
    label: 'Debits', 
    icon: <ArrowCircleDown size={16} weight="fill" /> 
  },
  { 
    id: 'refund', 
    label: 'Refunds', 
    icon: <ArrowsClockwise size={16} weight="fill" /> 
  },
  { 
    id: 'credit', 
    label: 'Credits', 
    icon: <ArrowCircleUp size={16} weight="fill" /> 
  },
]

export function TransactionFilters({ 
  activeFilter, 
  onFilterChange, 
  counts 
}: TransactionFiltersProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id
        const count = counts[filter.id]

        return (
          <motion.div
            key={filter.id}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Button
              variant={isActive ? 'default' : 'outline'}
              size="sm"
              onClick={() => onFilterChange(filter.id)}
              className={`
                flex items-center gap-2 h-9 px-4 font-medium text-sm whitespace-nowrap
                transition-all duration-200
                ${isActive 
                  ? 'bg-black text-white shadow-md' 
                  : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'
                }
              `}
            >
              {filter.icon}
              <span>{filter.label}</span>
              {count > 0 && (
                <span 
                  className={`
                    ml-1 px-2 py-0.5 rounded-full text-xs font-semibold tabular-nums
                    ${isActive 
                      ? 'bg-white text-black' 
                      : 'bg-gray-100 text-gray-700'
                    }
                  `}
                >
                  {count}
                </span>
              )}
            </Button>
          </motion.div>
        )
      })}
    </div>
  )
}
