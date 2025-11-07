import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Image as ImageIcon, 
  VideoCamera, 
  MusicNote,
  File,
  Clock,
  Coins,
  DownloadSimple
} from '@phosphor-icons/react'
import { ProcessedResult, MediaType } from '@/types/inference'
import { getStatusColor } from '@/lib/inference-utils'

interface DetailInfoPanelProps {
  result: ProcessedResult
  statusIcon: React.ReactNode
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

export function DetailInfoPanel({ result, statusIcon }: DetailInfoPanelProps) {
  return (
    <div className="space-y-6">
      <Card className="border-gray-200">
        <div className="p-6 space-y-4">
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
              Status
            </p>
            <Badge 
              variant="outline"
              className={`${getStatusColor(result.status)} capitalize flex items-center gap-2 w-fit px-3 py-1.5`}
            >
              {statusIcon}
              {result.status}
            </Badge>
          </div>

          <div className="h-px bg-gray-200" />

          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
              Cost
            </p>
            <div className="flex items-center gap-2 text-lg font-bold text-gray-900">
              <Coins size={20} weight="duotone" />
              {result.cost} credits
            </div>
          </div>

          <div className="h-px bg-gray-200" />

          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
              Created
            </p>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-gray-900">
                {result.formattedDate}
              </p>
              <div className="flex items-center gap-1.5 text-sm text-gray-600">
                <Clock size={14} weight="duotone" />
                {result.formattedTime}
              </div>
            </div>
          </div>

          <div className="h-px bg-gray-200" />

          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
              Media Type
            </p>
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 capitalize">
              {getMediaIcon(result.mediaType)}
              {result.mediaType}
            </div>
          </div>

          <div className="h-px bg-gray-200" />

          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
              Task ID
            </p>
            <p className="text-xs font-mono text-gray-900 bg-gray-50 p-2 rounded-lg break-all">
              {result.task_id}
            </p>
          </div>

          {result.urls.length > 0 && (
            <>
              <div className="h-px bg-gray-200" />
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                  Files Generated
                </p>
                <p className="text-sm font-semibold text-gray-900">
                  {result.urls.length} file{result.urls.length !== 1 ? 's' : ''}
                </p>
              </div>
            </>
          )}
        </div>
      </Card>

      <Card className="border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="p-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
              <DownloadSimple size={20} weight="duotone" className="text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 mb-1">
                {result.urls.length > 1 ? 'Multiple Outputs' : 'Secure Download'}
              </p>
              <p className="text-xs text-gray-700 leading-relaxed">
                {result.urls.length > 1 
                  ? `This task generated ${result.urls.length} outputs. Use arrow keys or thumbnails to navigate. Download individually or all at once.`
                  : 'All downloads are processed securely through our system to protect your content.'
                }
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
