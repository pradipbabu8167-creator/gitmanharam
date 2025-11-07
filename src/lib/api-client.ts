import { env } from '@/config/env'

export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public data?: unknown
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

const sanitizeInput = (input: string): string => {
  return input.trim()
}

export const apiClient = {
  async post<T>(endpoint: string, data: Record<string, unknown>, headers?: Record<string, string>): Promise<T> {
    try {
      const sanitizedData = Object.entries(data).reduce((acc, [key, value]) => {
        acc[key] = typeof value === 'string' ? sanitizeInput(value) : value
        return acc
      }, {} as Record<string, unknown>)

      const baseUrl = headers ? env.dashboardApiBaseUrl : env.authApiBaseUrl

      const response = await fetch(`${baseUrl}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        body: JSON.stringify(sanitizedData),
      })

      const responseData = await response.json()

      if (!response.ok) {
        throw new ApiError(
          responseData.message || 'An error occurred',
          response.status,
          responseData
        )
      }

      return responseData as T
    } catch (error) {
      if (error instanceof ApiError) {
        throw error
      }
      
      if (error instanceof TypeError) {
        throw new ApiError('Network error. Please check your connection.')
      }

      throw new ApiError('An unexpected error occurred')
    }
  },

  async get<T>(endpoint: string, headers?: Record<string, string>): Promise<T> {
    try {
      const response = await fetch(`${env.dashboardApiBaseUrl}${endpoint}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
      })

      const responseData = await response.json()

      if (!response.ok) {
        throw new ApiError(
          responseData.message || 'An error occurred',
          response.status,
          responseData
        )
      }

      return responseData as T
    } catch (error) {
      if (error instanceof ApiError) {
        throw error
      }
      
      if (error instanceof TypeError) {
        throw new ApiError('Network error. Please check your connection.')
      }

      throw new ApiError('An unexpected error occurred')
    }
  },
}
