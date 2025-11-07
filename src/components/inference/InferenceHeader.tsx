import { Button } from '@/components/ui/button'
import { ArrowClockwise } from '@phosphor-icons/react'

interface InferenceHeaderProps {
  resultCount: number
  isRefreshing: boolean
  isFromCache: boolean
  onRefresh: () => void
}

export function InferenceHeader({ 
  resultCount, 
  isRefreshing, 
  isFromCache, 
  onRefresh 
}: InferenceHeaderProps) {
  return (
    <div className="flex items-center justify-between flex-wrap gap-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Inference Outputs</h2>
        <p className="text-sm text-gray-600 mt-1">
          {resultCount} result{resultCount !== 1 ? 's' : ''} found
          {isFromCache && (
            <span className="ml-2 text-amber-600 font-medium">
              (from cache)
            </span>
          )}
        </p>
      </div>
      <Button 
        onClick={onRefresh} 
        variant="outline"
        disabled={isRefreshing}
        className="gap-2 hover:bg-gray-50 active:bg-gray-100 cursor-pointer"
      >
        <ArrowClockwise size={16} className={isRefreshing ? 'animate-spin' : ''} />
        {isRefreshing ? 'Refreshing...' : 'Refresh'}
      </Button>
    </div>
  )
}
