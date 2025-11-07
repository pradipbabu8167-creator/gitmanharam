import { 
  File,
  MusicNote,
  VideoCamera,
  Warning,
  CheckCircle,
  SpinnerGap
} from '@phosphor-icons/react'
import { Card } from '@/components/ui/card'
import { AudioPlayer } from '@/components/AudioPlayer'
import { ProcessedResult, MediaType } from '@/types/inference'

interface MediaPreviewProps {
  result: ProcessedResult
  currentIndex: number
}

function getStatusIcon(status: string) {
  switch (status) {
    case 'completed':
      return <CheckCircle size={18} weight="fill" className="text-green-600" />
    case 'pending':
      return <SpinnerGap size={18} weight="bold" className="text-amber-600 animate-spin" />
    case 'refunded':
    case 'failed':
      return <Warning size={18} weight="fill" className="text-red-600" />
    default:
      return null
  }
}

export function MediaPreview({ result, currentIndex }: MediaPreviewProps) {
  return (
    <Card className="overflow-hidden border-gray-200">
      {result.status === 'completed' && result.urls.length > 0 ? (
        <div className="bg-gray-50">
          <div className="relative bg-black/5 select-none" style={{ userSelect: 'none' }}>
            {result.mediaType === 'image' && (
              <img
                src={result.urls[currentIndex]}
                alt={`Result ${currentIndex + 1}`}
                className="w-full h-auto max-h-[70vh] object-contain mx-auto select-none pointer-events-none"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                style={{ userSelect: 'none', pointerEvents: 'none' }}
              />
            )}
            {result.mediaType === 'video' && (
              <video
                src={result.urls[currentIndex]}
                controls
                controlsList="nodownload"
                disablePictureInPicture
                className="w-full h-auto max-h-[70vh] mx-auto"
                onContextMenu={(e) => e.preventDefault()}
              />
            )}
            {result.mediaType === 'audio' && (
              <div className="p-8">
                <AudioPlayer src={result.urls[currentIndex]} />
              </div>
            )}
            {result.mediaType === 'unknown' && (
              <div className="p-16 flex items-center justify-center">
                <div className="text-center space-y-3">
                  <File size={64} weight="duotone" className="text-gray-400 mx-auto" />
                  <p className="text-sm text-gray-600">Preview not available</p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="p-16 flex flex-col items-center justify-center space-y-4">
          {getStatusIcon(result.status)}
          <div className="text-center">
            <p className="text-lg font-semibold text-gray-900 capitalize mb-1">
              {result.status}
            </p>
            <p className="text-sm text-gray-600">
              {result.status === 'pending' && 'Your output is being generated'}
              {result.status === 'failed' && 'Generation failed'}
              {result.status === 'refunded' && 'Task was refunded'}
            </p>
          </div>
        </div>
      )}
    </Card>
  )
}
