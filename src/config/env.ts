const getEnvVar = (key: string, defaultValue?: string): string => {
  const value = import.meta.env[key] || defaultValue
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`)
  }
  return value
}

export const env = {
  authApiBaseUrl: getEnvVar('VITE_AUTH_API_BASE_URL', 'https://videotitan-backend.fly.dev'),
  dashboardApiBaseUrl: getEnvVar('VITE_DASHBOARD_API_BASE_URL', 'https://videotitan-backend.fly.dev'),
  dashboardApiKey: getEnvVar('VITE_DASHBOARD_API_KEY'),
  otpResendCooldown: parseInt(getEnvVar('VITE_OTP_RESEND_COOLDOWN', '60'), 10),
  creditRefreshInterval: parseInt(getEnvVar('VITE_CREDIT_REFRESH_INTERVAL', '30000'), 10),
} as const
