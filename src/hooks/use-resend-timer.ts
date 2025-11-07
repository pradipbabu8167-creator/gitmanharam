import { useState } from 'react'
import { env } from '@/config/env'

export const useResendTimer = () => {
  const [timeLeft, setTimeLeft] = useState(0)
  const [isActive, setIsActive] = useState(false)

  const startTimer = () => {
    setTimeLeft(env.otpResendCooldown)
    setIsActive(true)

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          setIsActive(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }

  return {
    timeLeft,
    isActive,
    startTimer,
  }
}
