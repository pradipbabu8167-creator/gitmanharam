import { useState } from 'react'
import { toast } from 'sonner'
import { inferenceService } from '@/services/inference.service'

interface UseDownloadResult {
  isDownloading: boolean
  isDownloadingAll: boolean
  downloadFile: (url: string, taskId: string, mediaType: string) => Promise<void>
  downloadAllFiles: (urls: string[], taskId: string, mediaType: string) => Promise<void>
}

function getFileExtension(url: string, mediaType: string): string {
  const urlPath = url
  const urlExtension = urlPath.split('.').pop()?.split('?')[0]
  
  if (urlExtension && ['png', 'jpg', 'jpeg', 'gif', 'webp', 'mp4', 'webm', 'mov', 'mp3', 'wav', 'ogg'].includes(urlExtension.toLowerCase())) {
    return urlExtension.toLowerCase()
  }
  
  switch (mediaType) {
    case 'image':
      return 'png'
    case 'video':
      return 'mp4'
    case 'audio':
      return 'mp3'
    default:
      return 'file'
  }
}

function createDownloadLink(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.style.display = 'none'
  a.href = url
  a.download = filename
  a.setAttribute('download', filename)
  
  document.body.appendChild(a)
  a.click()
  
  setTimeout(() => {
    window.URL.revokeObjectURL(url)
    if (document.body.contains(a)) {
      document.body.removeChild(a)
    }
  }, 100)
}

export function useDownload(): UseDownloadResult {
  const [isDownloading, setIsDownloading] = useState(false)
  const [isDownloadingAll, setIsDownloadingAll] = useState(false)

  const downloadFile = async (url: string, taskId: string, mediaType: string) => {
    setIsDownloading(true)
    const toastId = toast.loading('Preparing download...')
    
    try {
      const extension = getFileExtension(url, mediaType)
      const timestamp = new Date().getTime()
      const filename = `videotitan-${taskId.substring(0, 8)}-${timestamp}.${extension}`

      toast.loading('Downloading file... This may take a moment for larger files.', { id: toastId })
      
      let blob: Blob
      
      try {
        blob = await inferenceService.downloadFile(url)
      } catch (directError) {
        console.warn('Direct download failed, trying proxy method...', directError)
        toast.loading('Trying alternative download method...', { id: toastId })
        blob = await inferenceService.downloadFileViaProxy(url)
      }

      createDownloadLink(blob, filename)
      toast.success('Download completed successfully!', { id: toastId })
    } catch (error) {
      console.error('Download error:', error)
      
      let errorMessage = 'Download failed'
      let errorDetail = ''
      
      if (error instanceof Error) {
        const msg = error.message
        
        if (msg.includes('CORS') || msg.includes('connect to the file server')) {
          errorMessage = 'Unable to download directly from storage'
          errorDetail = 'The file storage service has CORS restrictions. Please try: 1) Right-click the image/video above and save it manually, or 2) Open the file in a new tab and save from there.'
        } else if (msg.includes('timed out')) {
          errorMessage = 'Download timed out'
          errorDetail = 'The file is taking too long to download. It may be very large. Please try again or check your connection.'
        } else if (msg.includes('Failed to fetch') || msg.includes('network')) {
          errorMessage = 'Network error'
          errorDetail = 'Unable to reach the file server. Please check your internet connection and try again.'
        } else if (msg.includes('403') || msg.includes('unauthorized')) {
          errorMessage = 'Access denied'
          errorDetail = 'The download link may have expired. Please refresh the page and try again.'
        } else if (msg.includes('404') || msg.includes('not found')) {
          errorMessage = 'File not found'
          errorDetail = 'The file may have been deleted or moved from storage.'
        } else if (msg.includes('empty') || msg.includes('corrupted')) {
          errorMessage = 'File is corrupted'
          errorDetail = 'The downloaded file appears to be corrupted. Please contact support.'
        } else if (msg.includes('500') || msg.includes('502') || msg.includes('503')) {
          errorMessage = 'Server error'
          errorDetail = 'The storage server is experiencing issues. Please try again in a few minutes.'
        } else if (msg.includes('HTTP')) {
          errorMessage = 'Download error'
          errorDetail = msg
        } else {
          errorMessage = 'Unexpected error'
          errorDetail = msg || 'Please try again or contact support if the issue persists.'
        }
      } else {
        errorMessage = 'Unknown error occurred'
        errorDetail = 'Please refresh the page and try again.'
      }
      
      toast.error(`${errorMessage}: ${errorDetail}`, { 
        id: toastId,
        duration: 8000 
      })
    } finally {
      setIsDownloading(false)
    }
  }

  const downloadAllFiles = async (urls: string[], taskId: string, mediaType: string) => {
    if (urls.length === 0) {
      toast.error('No files available to download')
      return
    }

    setIsDownloadingAll(true)
    const toastId = toast.loading(`Downloading ${urls.length} files...`)
    
    try {
      let successCount = 0
      let failCount = 0

      for (let i = 0; i < urls.length; i++) {
        try {
          const fileUrl = urls[i]
          const extension = getFileExtension(fileUrl, mediaType)
          const timestamp = new Date().getTime()
          const filename = `videotitan-${taskId.substring(0, 8)}-${i + 1}-${timestamp}.${extension}`

          toast.loading(`Downloading file ${i + 1} of ${urls.length}...`, { id: toastId })
          
          let blob: Blob
          
          try {
            blob = await inferenceService.downloadFile(fileUrl)
          } catch (directError) {
            console.warn(`Direct download failed for file ${i + 1}, trying proxy...`, directError)
            blob = await inferenceService.downloadFileViaProxy(fileUrl)
          }

          createDownloadLink(blob, filename)
          successCount++
          await new Promise(resolve => setTimeout(resolve, 500))
        } catch (error) {
          console.error(`Failed to download file ${i + 1}:`, error)
          failCount++
        }
      }
      
      if (successCount === urls.length) {
        toast.success(`All ${urls.length} files downloaded successfully!`, { id: toastId })
      } else if (successCount > 0) {
        toast.warning(`Downloaded ${successCount} of ${urls.length} files. ${failCount} failed.`, { id: toastId })
      } else {
        toast.error('Failed to download files', { id: toastId })
      }
    } catch (error) {
      console.error('Download all error:', error)
      toast.error('Failed to download all files', { id: toastId })
    } finally {
      setIsDownloadingAll(false)
    }
  }

  return {
    isDownloading,
    isDownloadingAll,
    downloadFile,
    downloadAllFiles,
  }
}
