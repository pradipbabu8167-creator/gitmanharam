import { AnimatePresence } from 'framer-motion'
import { InferenceCard } from '@/components/inference/InferenceCard'
import { ProcessedResult } from '@/types/inference'

interface InferenceGridProps {
  results: ProcessedResult[]
  onResultClick: (result: ProcessedResult) => void
}

export function InferenceGrid({ results, onResultClick }: InferenceGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <AnimatePresence mode="popLayout">
        {results.map((result, index) => (
          <InferenceCard
            key={result.id}
            result={result}
            index={index}
            onClick={() => onResultClick(result)}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
