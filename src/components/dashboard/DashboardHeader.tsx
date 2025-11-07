import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { VideoCamera, Coins, ArrowClockwise, SignOut } from '@phosphor-icons/react'

interface DashboardHeaderProps {
  credit: number | null
  isLoading: boolean
  error: string | null
  onRefreshCredit: () => void
  onLogout: () => void
}

export function DashboardHeader({ 
  credit, 
  isLoading, 
  error, 
  onRefreshCredit, 
  onLogout 
}: DashboardHeaderProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-4 sm:gap-8 flex-1 min-w-0">
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-black to-gray-800 rounded-xl flex items-center justify-center shadow-sm">
              <VideoCamera size={20} weight="fill" className="text-white sm:w-6 sm:h-6" />
            </div>
            <h1 className="text-base sm:text-xl font-semibold text-gray-900 truncate">VideoTitan AI</h1>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/50 rounded-lg sm:rounded-xl flex-shrink-0"
          >
            <Coins size={18} weight="duotone" className="text-amber-600 sm:w-5 sm:h-5 flex-shrink-0" />
            <div className="flex items-center gap-1.5 sm:gap-2">
              {isLoading ? (
                <Skeleton className="h-4 sm:h-5 w-12 sm:w-16" />
              ) : error ? (
                <button 
                  type="button"
                  onClick={(e) => {
                    e.preventDefault()
                    onRefreshCredit()
                  }}
                  className="text-xs sm:text-sm text-red-600 hover:text-red-700 active:text-red-800 font-medium flex items-center gap-1 touch-manipulation active:scale-95 cursor-pointer"
                >
                  <ArrowClockwise size={12} className="sm:w-3.5 sm:h-3.5" />
                  Retry
                </button>
              ) : (
                <>
                  <span className="text-base sm:text-lg font-bold text-gray-900 tabular-nums">
                    {credit?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-gray-600 hidden xs:inline">credits</span>
                </>
              )}
            </div>
          </motion.div>
        </div>

        <Button 
          type="button"
          onClick={(e) => {
            e.preventDefault()
            onLogout()
          }}
          variant="outline"
          className="flex items-center gap-1.5 sm:gap-2 hover:bg-gray-50 active:bg-gray-100 text-sm sm:text-base h-9 sm:h-10 px-3 sm:px-4 flex-shrink-0 touch-manipulation cursor-pointer"
        >
          <SignOut size={16} className="sm:w-[18px] sm:h-[18px]" />
          <span className="hidden xs:inline">Logout</span>
        </Button>
      </div>
    </div>
  )
}
