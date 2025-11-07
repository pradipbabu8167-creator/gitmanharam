import { apiClient } from '@/lib/api-client'
import { env } from '@/config/env'
import { InferenceResult } from '@/types/inference'

export const inferenceService = {
  async getResultsDirect(email: string): Promise<InferenceResult[]> {
    const response = await fetch(
      `https://videotitan-backend.fly.dev/generate/results/${encodeURIComponent(email)}`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${env.dashboardApiKey}`,
          'Content-Type': 'application/json',
        },
      }
    )

    if (!response.ok) {
      throw new Error('Failed to fetch inference results')
    }

    const data = await response.json()
    return Array.isArray(data) ? data : []
  },


  async downloadFile(fileUrl: string, retries = 3): Promise<Blob> {
    let lastError: Error | null = null

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 60000)

        const response = await fetch(fileUrl, {
          method: 'GET',
          mode: 'cors',
          credentials: 'omit',
          cache: 'no-cache',
          signal: controller.signal,
          headers: {
            'Accept': '*/*',
          },
        })

        clearTimeout(timeoutId)

        if (!response.ok) {
          const errorText = await response.text().catch(() => response.statusText)
          throw new Error(`HTTP ${response.status}: ${errorText}`)
        }

        const blob = await response.blob()
        
        if (blob.size === 0) {
          throw new Error('Downloaded file is empty or corrupted')
        }

        return blob
      } catch (error) {
        lastError = error instanceof Error ? error : new Error('Unknown error')
        
        console.warn(`Download attempt ${attempt + 1}/${retries + 1} failed:`, lastError.message)
        
        if (attempt < retries) {
          await new Promise(resolve => setTimeout(resolve, 1500 * (attempt + 1)))
        }
      }
    }

    if (lastError?.name === 'AbortError') {
      throw new Error('Download timed out. The file may be too large or the server is slow. Please try again.')
    }

    if (lastError?.message.includes('Failed to fetch') || 
        lastError?.message.includes('NetworkError') ||
        lastError?.message.includes('network')) {
      throw new Error('Unable to connect to the file server. This may be due to CORS restrictions or network issues. Please try again or contact support.')
    }

    throw lastError || new Error('Failed to download file after multiple attempts. Please try again later.')
  },

  async downloadFileViaProxy(fileUrl: string): Promise<Blob> {
    try {
      const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(fileUrl)}`
      
      const response = await fetch(proxyUrl, {
        method: 'GET',
      })

      if (!response.ok) {
        throw new Error(`Proxy download failed: HTTP ${response.status}`)
      }

      const blob = await response.blob()
      
      if (blob.size === 0) {
        throw new Error('Downloaded file is empty')
      }

      return blob
    } catch (error) {
      throw new Error(`Proxy download failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  },
}
