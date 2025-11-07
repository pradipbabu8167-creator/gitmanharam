import { ProcessedResult, InferenceResult, MediaType } from '@/types/inference'
import { format, parseISO } from 'date-fns'

export function detectMediaType(url: string): MediaType {
  const urlLower = url.toLowerCase()
  
  if (urlLower.match(/\.(mp4|webm|mov|avi)$/) || urlLower.includes('/video-') || urlLower.includes('/video/')) {
    return 'video'
  }
  
  if (urlLower.match(/\.(wav|mp3|ogg|flac)$/) || urlLower.includes('/audio-')) {
    return 'audio'
  }
  
  if (urlLower.includes('/images/') || urlLower.includes('/image-') || urlLower.match(/\.(jpg|jpeg|png|gif|webp)$/)) {
    return 'image'
  }
  
  return 'unknown'
}

export function processInferenceResult(result: InferenceResult): ProcessedResult {
  let urls: string[] = []
  let mediaType: MediaType = 'unknown'

  if (result.result_url) {
    if (Array.isArray(result.result_url)) {
      urls = result.result_url
      if (urls.length > 0) {
        mediaType = detectMediaType(urls[0])
      }
    } else if (typeof result.result_url === 'string') {
      const urlString = result.result_url.trim()
      
      if (urlString.startsWith('[') && urlString.endsWith(']')) {
        try {
          const parsed = JSON.parse(urlString)
          if (Array.isArray(parsed)) {
            urls = parsed
            if (urls.length > 0) {
              mediaType = detectMediaType(urls[0])
            }
          } else {
            urls = [result.result_url]
            mediaType = detectMediaType(result.result_url)
          }
        } catch (e) {
          console.error('Failed to parse result_url as JSON array:', e)
          urls = [result.result_url]
          mediaType = detectMediaType(result.result_url)
        }
      } else {
        urls = [result.result_url]
        mediaType = detectMediaType(result.result_url)
      }
    }
  }

  const date = parseISO(result.created_at)
  
  return {
    ...result,
    mediaType,
    urls,
    formattedDate: format(date, 'MMM dd, yyyy'),
    formattedTime: format(date, 'hh:mm a'),
  }
}

export function getMediaTypeIcon(mediaType: MediaType): string {
  switch (mediaType) {
    case 'image':
      return '🖼️'
    case 'video':
      return '🎬'
    case 'audio':
      return '🎵'
    default:
      return '📄'
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'completed':
      return 'text-green-600 bg-green-50 border-green-200'
    case 'pending':
      return 'text-amber-600 bg-amber-50 border-amber-200'
    case 'refunded':
      return 'text-blue-600 bg-blue-50 border-blue-200'
    case 'failed':
      return 'text-red-600 bg-red-50 border-red-200'
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200'
  }
}
