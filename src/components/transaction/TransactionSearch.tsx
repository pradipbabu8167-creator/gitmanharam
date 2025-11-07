import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { MagnifyingGlass, X } from '@phosphor-icons/react'

interface TransactionSearchProps {
  searchTerm: string
  onSearchChange: (value: string) => void
}

export function TransactionSearch({ searchTerm, onSearchChange }: TransactionSearchProps) {
  return (
    <div className="relative">
      <MagnifyingGlass 
        size={18} 
        weight="regular" 
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" 
      />
      <Input
        type="text"
        placeholder="Search transactions..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="pl-10 pr-10 h-10 bg-white border-gray-300 focus:border-black focus:ring-black"
      />
      {searchTerm && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onSearchChange('')}
            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-gray-100"
          >
            <X size={16} weight="bold" className="text-gray-500" />
          </Button>
        </motion.div>
      )}
    </div>
  )
}
