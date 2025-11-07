import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Image as ImageIcon, 
  VideoCamera, 
  MusicNote,
  File,
  Clock,
  Coins,
  Warning,
  CheckCircle,
  SpinnerGap
} from '@phosphor-icons/react'
import { ProcessedResult, MediaType } from '@/types/inference'
import { getStatusColor } from '@/lib/inference-utils'

interface InferenceCardProps {
  result: ProcessedResult
  index: number
  onClick: () => void
}

function getMediaIcon(mediaType: MediaType) {
  switch (mediaType) {
    case 'image':
      return <ImageIcon size={20} weight="duotone" />
    case 'video':
      return <VideoCamera size={20} weight="duotone" />
    case 'audio':
      return <MusicNote size={20} weight="duotone" />
    default:
      return <File size={20} weight="duotone" />
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case 'completed':
      return <CheckCircle size={16} weight="fill" className="text-green-600" />
    case 'pending':
      return <SpinnerGap size={16} weight="bold" className="text-amber-600 animate-spin" />
    case 'refunded':
    case 'failed':
      return <Warning size={16} weight="fill" className="text-red-600" />
    default:
      return null
  }
}

export function InferenceCard({ result, index, onClick }: InferenceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Card 
        className="group overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer border-gray-200 hover:border-gray-300 select-none"
        onClick={onClick}
        onContextMenu={(e) => e.preventDefault()}
        style={{ userSelect: 'none' }}
      >
        <div className="relative aspect-video bg-gradient-to-br from-gray-100 to-gray-50 overflow-hidden">
          {result.status === 'completed' && result.urls.length > 0 ? (
            <>
              <div className="relative w-full h-full">
                {result.mediaType === 'image' && (
                  <>
                    <img
                      src={result.urls[0]}
                      alt={`Result ${result.task_id}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 pointer-events-none select-none"
                      loading="lazy"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      style={{ userSelect: 'none', pointerEvents: 'none' }}
                    />
                    {result.urls.length > 1 && (
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 backdrop-blur-sm p-3 flex items-center justify-center">
                        <div className="grid grid-cols-2 gap-2 max-w-[80%]">
                          {result.urls.slice(0, 4).map((url, idx) => (
                            <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border-2 border-white/50 shadow-lg">
                              <img
                                src={url}
                                alt={`Preview ${idx + 1}`}
                                className="w-full h-full object-cover"
                                draggable={false}
                              />
                              {idx === 3 && result.urls.length > 4 && (
                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                  <p className="text-white text-xs font-bold">+{result.urls.length - 4}</p>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
                {result.mediaType === 'video' && (
                  <video
                    src={result.urls[0]}
                    className="w-full h-full object-cover pointer-events-none"
                    muted
                    playsInline
                    onContextMenu={(e) => e.preventDefault()}
                  />
                )}
                {result.mediaType === 'audio' && (
                  <div className="w-full h-full flex items-center justify-center">
                    <MusicNote size={64} weight="duotone" className="text-gray-400" />
                  </div>
                )}
                {result.mediaType === 'unknown' && (
                  <div className="w-full h-full flex items-center justify-center">
                    <File size={64} weight="duotone" className="text-gray-400" />
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center space-y-2">
                {getStatusIcon(result.status)}
                <p className="text-xs text-gray-500 capitalize">{result.status}</p>
              </div>
            </div>
          )}
          
          {result.urls.length > 1 && (
            <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-lg">
              <div className="flex -space-x-1">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
              {result.urls.length} outputs
            </div>
          )}

          <div className="absolute top-2 left-2">
            <div className="bg-white/90 backdrop-blur-sm rounded-md px-2 py-1 flex items-center gap-1.5">
              {getMediaIcon(result.mediaType)}
              <span className="text-xs font-medium text-gray-700 capitalize">
                {result.mediaType === 'unknown' ? 'other' : result.mediaType}
              </span>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-mono text-gray-500 truncate">
                {result.task_id}
              </p>
            </div>
            <Badge 
              variant="outline" 
              className={`flex items-center gap-1 ${getStatusColor(result.status)} flex-shrink-0`}
            >
              {getStatusIcon(result.status)}
              <span className="capitalize text-xs">{result.status}</span>
            </Badge>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-600">
            <div className="flex items-center gap-1">
              <Coins size={14} weight="duotone" />
              <span className="font-semibold">{result.cost}</span>
              <span>credits</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={14} weight="duotone" />
              <span>{result.formattedDate}</span>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
