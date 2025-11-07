import { apiClient } from '@/lib/api-client'
import type { SignupInput, LoginInput, VerifyOtpInput, ResendOtpInput } from '@/lib/validation'

interface AuthResponse {
  message: string
  token?: string
  user?: {
    email: string
    id: string
  }
}

export const authService = {
  async signup(data: SignupInput): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>('/signup', data)
  },

  async login(data: LoginInput): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>('/login', data)
  },

  async verifyOtp(data: VerifyOtpInput): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>('/verify-otp', data)
  },

  async resendOtp(data: ResendOtpInput): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>('/resend-otp', data)
  },
}
