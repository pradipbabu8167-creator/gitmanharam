import { Button } from '@/components/ui/button'
import { 
  ArrowLeft, 
  Image as ImageIcon, 
  VideoCamera, 
  MusicNote,
  File,
  DownloadSimple
} from '@phosphor-icons/react'
import { MediaType } from '@/types/inference'

interface DetailViewHeaderProps {
  taskId: string
  mediaType: MediaType
  hasOutputs: boolean
  urlCount: number
  isDownloading: boolean
  isDownloadingAll: boolean
  onBack: () => void
  onDownload: () => void
  onDownloadAll: () => void
}

function getMediaIcon(mediaType: MediaType) {
  switch (mediaType) {
    case 'image':
      return <ImageIcon size={24} weight="duotone" />
    case 'video':
      return <VideoCamera size={24} weight="duotone" />
    case 'audio':
      return <MusicNote size={24} weight="duotone" />
    default:
      return <File size={24} weight="duotone" />
  }
}

export function DetailViewHeader({
  taskId,
  mediaType,
  hasOutputs,
  urlCount,
  isDownloading,
  isDownloadingAll,
  onBack,
  onDownload,
  onDownloadAll,
}: DetailViewHeaderProps) {
  return (
    <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="hover:bg-gray-100 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center">
                {getMediaIcon(mediaType)}
              </div>
              <div>
                <h1 className="font-semibold text-gray-900">Output Details</h1>
                <p className="text-xs font-mono text-gray-500">{taskId}</p>
              </div>
            </div>
          </div>
          
          {hasOutputs && (
            <div className="flex items-center gap-2">
              {urlCount > 1 && (
                <Button
                  onClick={onDownloadAll}
                  disabled={isDownloadingAll}
                  variant="outline"
                  className="gap-2 cursor-pointer"
                >
                  <DownloadSimple size={18} weight="bold" />
                  {isDownloadingAll ? 'Downloading...' : `Download All (${urlCount})`}
                </Button>
              )}
              <Button
                onClick={onDownload}
                disabled={isDownloading}
                className="gap-2 bg-black hover:bg-gray-800 cursor-pointer"
              >
                <DownloadSimple size={18} weight="bold" />
                {isDownloading ? 'Downloading...' : urlCount > 1 ? 'Download Current' : 'Download'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
