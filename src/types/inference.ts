export interface InferenceResult {
  id: string
  task_id: string
  user_email: string
  cost: number
  status: 'completed' | 'pending' | 'refunded' | 'failed'
  result_url?: string | string[]
  error?: string
  created_at: string
}

export type MediaType = 'image' | 'video' | 'audio' | 'unknown'

export interface ProcessedResult extends InferenceResult {
  mediaType: MediaType
  urls: string[]
  formattedDate: string
  formattedTime: string
}
