import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { inferenceService } from '@/services/inference.service'
import { processInferenceResult } from '@/lib/inference-utils'
import { ProcessedResult, InferenceResult } from '@/types/inference'
import { toast } from 'sonner'
import { InferenceDetailView } from '@/components/InferenceDetailView'
import { InferenceHeader } from '@/components/inference/InferenceHeader'
import { InferenceFilters, type FilterType } from '@/components/inference/InferenceFilters'
import { InferenceGrid } from '@/components/inference/InferenceGrid'
import { InferenceLoadingState } from '@/components/inference/InferenceLoadingState'
import { EmptyState } from '@/components/inference/EmptyState'

interface InferenceOutputProps {
  userEmail: string
}

interface CachedData {
  results: InferenceResult[]
  timestamp: number
}

const CACHE_DURATION = 10 * 60 * 1000

export function InferenceOutput({ userEmail }: InferenceOutputProps) {
  const [results, setResults] = useState<ProcessedResult[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedResult, setSelectedResult] = useState<ProcessedResult | null>(null)
  const [filterType, setFilterType] = useState<FilterType>('all')
  const [cachedData, setCachedData] = useKV<CachedData>(`inference_cache_${userEmail}`, { results: [], timestamp: 0 })
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [loadedFromCache, setLoadedFromCache] = useState(false)

  const fetchResults = async (useCache = true) => {
    if (!userEmail) return
    
    try {
      if (useCache && cachedData && cachedData.results.length > 0) {
        const age = Date.now() - cachedData.timestamp
        
        if (age < CACHE_DURATION) {
          const processed = cachedData.results
            .map(processInferenceResult)
            .filter(result => result.status === 'completed')
          setResults(processed)
          setIsLoading(false)
          setLoadedFromCache(true)
          
          setIsRefreshing(true)
          setTimeout(async () => {
            try {
              const data = await inferenceService.getResultsDirect(userEmail)
              const freshProcessed = data
                .map(processInferenceResult)
                .filter(result => result.status === 'completed')
              setResults(freshProcessed)
              setCachedData((currentCache) => ({
                results: data,
                timestamp: Date.now(),
              }))
              setLoadedFromCache(false)
            } catch (err) {
              console.error('Background refresh failed:', err)
            } finally {
              setIsRefreshing(false)
            }
          }, 100)
          return
        }
      }

      setIsLoading(true)
      setError(null)

      const data = await inferenceService.getResultsDirect(userEmail)
      const processed = data
        .map(processInferenceResult)
        .filter(result => result.status === 'completed')
      setResults(processed)

      setCachedData((currentCache) => ({
        results: data,
        timestamp: Date.now(),
      }))
    } catch (err) {
      if (results.length === 0) {
        setError('Unable to load results')
        toast.error('Failed to load inference results')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleRefresh = () => {
    setLoadedFromCache(false)
    fetchResults(false)
  }

  useEffect(() => {
    fetchResults()
  }, [userEmail])

  const filteredResults = results.filter(result => {
    if (filterType === 'all') return true
    if (filterType === 'other') return result.mediaType === 'unknown'
    return result.mediaType === filterType
  })

  const filterCounts: Record<FilterType, number> = {
    all: results.length,
    image: results.filter(r => r.mediaType === 'image').length,
    video: results.filter(r => r.mediaType === 'video').length,
    audio: results.filter(r => r.mediaType === 'audio').length,
    other: results.filter(r => r.mediaType === 'unknown').length,
  }

  if (isLoading) {
    return <InferenceLoadingState />
  }

  if (error) {
    return (
      <EmptyState
        icon="error"
        title="Unable to Load Results"
        description="Please try again later"
        action={{
          label: 'Retry',
          onClick: handleRefresh,
        }}
      />
    )
  }

  if (results.length === 0) {
    return (
      <EmptyState
        icon="empty"
        title="No Results Yet"
        description="Your AI-generated outputs will appear here once you start creating."
      />
    )
  }

  if (selectedResult) {
    return <InferenceDetailView result={selectedResult} onBack={() => setSelectedResult(null)} />
  }

  return (
    <div className="space-y-6">
      <InferenceHeader
        resultCount={filteredResults.length}
        isRefreshing={isRefreshing}
        isFromCache={loadedFromCache}
        onRefresh={handleRefresh}
      />

      <InferenceFilters
        activeFilter={filterType}
        onFilterChange={setFilterType}
        counts={filterCounts}
      />

      {filteredResults.length === 0 ? (
        <EmptyState
          icon="filter"
          title="No Results Found"
          description="No outputs match the selected filter. Try a different filter option."
        />
      ) : (
        <InferenceGrid
          results={filteredResults}
          onResultClick={setSelectedResult}
        />
      )}
    </div>
  )
}
