import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, MusicNote, VideoCamera } from '@phosphor-icons/react'
import { MediaType } from '@/types/inference'

interface ThumbnailGalleryProps {
  urls: string[]
  currentIndex: number
  mediaType: MediaType
  onIndexChange: (index: number) => void
}

export function ThumbnailGallery({ urls, currentIndex, mediaType, onIndexChange }: ThumbnailGalleryProps) {
  if (urls.length <= 1) return null

  return (
    <Card className="border-t border-gray-200">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-semibold text-gray-900">
            All Outputs ({urls.length})
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onIndexChange(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              className="cursor-pointer"
            >
              <ArrowLeft size={16} />
            </Button>
            <span className="text-sm text-gray-600 min-w-[60px] text-center">
              {currentIndex + 1} / {urls.length}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onIndexChange(Math.min(urls.length - 1, currentIndex + 1))}
              disabled={currentIndex === urls.length - 1}
              className="cursor-pointer rotate-180"
            >
              <ArrowLeft size={16} />
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
          {urls.map((url, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onIndexChange(index)}
              className={`
                relative aspect-square rounded-lg overflow-hidden cursor-pointer
                transition-all duration-200 border-2
                ${index === currentIndex 
                  ? 'border-gray-900 ring-2 ring-gray-900 ring-offset-2 scale-105' 
                  : 'border-gray-200 hover:border-gray-400 hover:scale-105'
                }
              `}
            >
              {mediaType === 'image' && (
                <img
                  src={url}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              )}
              {mediaType === 'video' && (
                <div className="w-full h-full bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
                  <VideoCamera size={20} weight="duotone" className="text-purple-600" />
                </div>
              )}
              {mediaType === 'audio' && (
                <div className="w-full h-full bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                  <MusicNote size={20} weight="duotone" className="text-pink-600" />
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-1">
                <p className="text-[10px] font-bold text-white text-center">
                  {index + 1}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </Card>
  )
}
