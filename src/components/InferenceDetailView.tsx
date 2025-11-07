import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Warning } from '@phosphor-icons/react'
import { ProcessedResult } from '@/types/inference'
import { useDownload } from '@/hooks/use-download'
import { useKeyboardNavigation } from '@/hooks/use-keyboard-navigation'
import { DetailViewHeader } from '@/components/detail-view/DetailViewHeader'
import { MediaPreview } from '@/components/detail-view/MediaPreview'
import { ThumbnailGallery } from '@/components/detail-view/ThumbnailGallery'
import { DetailInfoPanel } from '@/components/detail-view/DetailInfoPanel'
import { 
  Warning as WarningIcon,
  CheckCircle,
  SpinnerGap
} from '@phosphor-icons/react'

interface InferenceDetailViewProps {
  result: ProcessedResult
  onBack: () => void
}

function getStatusIcon(status: string) {
  switch (status) {
    case 'completed':
      return <CheckCircle size={18} weight="fill" className="text-green-600" />
    case 'pending':
      return <SpinnerGap size={18} weight="bold" className="text-amber-600 animate-spin" />
    case 'refunded':
    case 'failed':
      return <WarningIcon size={18} weight="fill" className="text-red-600" />
    default:
      return null
  }
}

export function InferenceDetailView({ result, onBack }: InferenceDetailViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { isDownloading, isDownloadingAll, downloadFile, downloadAllFiles } = useDownload()

  useKeyboardNavigation({
    maxIndex: result.urls.length - 1,
    currentIndex,
    onIndexChange: setCurrentIndex,
    enabled: result.urls.length > 1,
  })

  const handleDownload = () => {
    if (!result.urls[currentIndex]) return
    downloadFile(result.urls[currentIndex], result.task_id, result.mediaType)
  }

  const handleDownloadAll = () => {
    downloadAllFiles(result.urls, result.task_id, result.mediaType)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50"
    >
      <DetailViewHeader
        taskId={result.task_id}
        mediaType={result.mediaType}
        hasOutputs={result.status === 'completed' && result.urls.length > 0}
        urlCount={result.urls.length}
        isDownloading={isDownloading}
        isDownloadingAll={isDownloadingAll}
        onBack={onBack}
        onDownload={handleDownload}
        onDownloadAll={handleDownloadAll}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <MediaPreview result={result} currentIndex={currentIndex} />
            <ThumbnailGallery
              urls={result.urls}
              currentIndex={currentIndex}
              mediaType={result.mediaType}
              onIndexChange={setCurrentIndex}
            />

            {result.error && (
              <Card className="border-red-200 bg-red-50/50">
                <div className="p-6">
                  <div className="flex items-start gap-3">
                    <Warning size={24} weight="duotone" className="text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-red-900 mb-2">Error Information</p>
                      <p className="text-sm text-red-700 break-words leading-relaxed">
                        {result.error}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>

          <DetailInfoPanel result={result} statusIcon={getStatusIcon(result.status)} />
        </div>
      </main>
    </motion.div>
  )
}
