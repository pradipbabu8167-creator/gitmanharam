import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import { toast } from 'sonner'
import { authService } from '@/services/auth.service'
import { ApiError } from '@/lib/api-client'
import { useResendTimer } from '@/hooks/use-resend-timer'
import { ArrowLeft, CheckCircle, XCircle } from '@phosphor-icons/react'
import { sessionManager } from '@/lib/session'

interface OtpVerificationProps {
  email: string
  onSuccess: () => void
  onBack: () => void
}

const formVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.1
    }
  },
  exit: { 
    opacity: 0, 
    y: -20,
    transition: { duration: 0.3 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4 }
  }
}

export function OtpVerification({ email, onSuccess, onBack }: OtpVerificationProps) {
  const [otp, setOtp] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const { timeLeft, isActive, startTimer } = useResendTimer()

  useEffect(() => {
    startTimer()
  }, [])

  useEffect(() => {
    if (otp.length === 4 && !isVerifying && verificationStatus !== 'success') {
      handleVerify()
    }
  }, [otp])

  const handleVerify = async () => {
    if (otp.length !== 4) {
      return
    }

    setIsVerifying(true)
    setVerificationStatus('idle')
    try {
      const response = await authService.verifyOtp({ email, otp })
      setVerificationStatus('success')
      
      const token = response.token || 'temp_token'
      const userId = response.user?.id || Date.now().toString()
      
      sessionManager.setSession(email, userId, token)
      
      toast.success(response.message || 'Logged in successfully!')
      setTimeout(() => {
        onSuccess()
      }, 800)
    } catch (error) {
      setVerificationStatus('error')
      if (error instanceof ApiError) {
        toast.error(error.message)
      } else {
        toast.error('Verification failed')
      }
      setTimeout(() => {
        setOtp('')
        setVerificationStatus('idle')
      }, 1000)
    } finally {
      setIsVerifying(false)
    }
  }

  const handleResend = async () => {
    if (isActive) return

    setIsResending(true)
    try {
      const response = await authService.resendOtp({ email })
      toast.success(response.message || 'New OTP sent to your email')
      startTimer()
      setOtp('')
    } catch (error) {
      if (error instanceof ApiError) {
        toast.error(error.message)
      } else {
        toast.error('Failed to resend OTP')
      }
    } finally {
      setIsResending(false)
    }
  }

  return (
    <motion.div
      variants={formVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full"
    >
      <motion.button
        variants={itemVariants}
        type="button"
        onClick={(e) => {
          e.preventDefault()
          onBack()
        }}
        className="flex items-center gap-2 text-[13px] sm:text-[14px] text-gray-600 hover:text-gray-900 transition-colors mb-6 sm:mb-8 group touch-manipulation active:scale-95 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
        disabled={isVerifying || isResending}
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
        Back
      </motion.button>

      <div className="flex flex-col gap-6 sm:gap-8">
        <motion.div variants={itemVariants} className="flex flex-col gap-3 text-center">
          <h2 className="text-[28px] sm:text-[32px] font-semibold text-gray-900 tracking-tight">
            Verify your email
          </h2>
          <p className="text-[14px] sm:text-[15px] text-gray-600 leading-relaxed px-2">
            We sent a 4-digit code to{' '}
            <span className="font-semibold text-gray-900 break-all">{email}</span>
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col gap-6 items-center">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <InputOTP
                value={otp}
                onChange={setOtp}
                maxLength={4}
                disabled={isVerifying || isResending}
                className="gap-2 sm:gap-3"
              >
                <InputOTPGroup className="gap-2 sm:gap-3">
                  <InputOTPSlot 
                    index={0} 
                    className={`w-12 h-14 sm:w-14 sm:h-16 text-[22px] sm:text-[24px] font-semibold border-2 rounded-xl transition-all duration-300 ${
                      verificationStatus === 'success' 
                        ? 'border-green-500 bg-green-50/50' 
                        : verificationStatus === 'error'
                        ? 'border-red-500 bg-red-50/50 animate-shake'
                        : 'border-gray-200 bg-gray-50/50 focus:border-gray-400 focus:bg-white'
                    }`}
                  />
                  <InputOTPSlot 
                    index={1} 
                    className={`w-12 h-14 sm:w-14 sm:h-16 text-[22px] sm:text-[24px] font-semibold border-2 rounded-xl transition-all duration-300 ${
                      verificationStatus === 'success' 
                        ? 'border-green-500 bg-green-50/50' 
                        : verificationStatus === 'error'
                        ? 'border-red-500 bg-red-50/50 animate-shake'
                        : 'border-gray-200 bg-gray-50/50 focus:border-gray-400 focus:bg-white'
                    }`}
                  />
                  <InputOTPSlot 
                    index={2} 
                    className={`w-12 h-14 sm:w-14 sm:h-16 text-[22px] sm:text-[24px] font-semibold border-2 rounded-xl transition-all duration-300 ${
                      verificationStatus === 'success' 
                        ? 'border-green-500 bg-green-50/50' 
                        : verificationStatus === 'error'
                        ? 'border-red-500 bg-red-50/50 animate-shake'
                        : 'border-gray-200 bg-gray-50/50 focus:border-gray-400 focus:bg-white'
                    }`}
                  />
                  <InputOTPSlot 
                    index={3} 
                    className={`w-12 h-14 sm:w-14 sm:h-16 text-[22px] sm:text-[24px] font-semibold border-2 rounded-xl transition-all duration-300 ${
                      verificationStatus === 'success' 
                        ? 'border-green-500 bg-green-50/50' 
                        : verificationStatus === 'error'
                        ? 'border-red-500 bg-red-50/50 animate-shake'
                        : 'border-gray-200 bg-gray-50/50 focus:border-gray-400 focus:bg-white'
                    }`}
                  />
                </InputOTPGroup>
              </InputOTP>
              
              {verificationStatus === 'success' && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute -right-8 sm:-right-12 top-1/2 -translate-y-1/2"
                >
                  <CheckCircle size={28} weight="fill" className="text-green-500 sm:w-8 sm:h-8" />
                </motion.div>
              )}
              
              {verificationStatus === 'error' && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute -right-8 sm:-right-12 top-1/2 -translate-y-1/2"
                >
                  <XCircle size={28} weight="fill" className="text-red-500 sm:w-8 sm:h-8" />
                </motion.div>
              )}
            </div>

            {isVerifying && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[13px] sm:text-[14px] text-gray-600 font-medium"
              >
                Verifying...
              </motion.p>
            )}
            
            {verificationStatus === 'error' && !isVerifying && (
              <motion.p 
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[13px] sm:text-[14px] text-red-600 font-medium"
              >
                Incorrect code. Please try again.
              </motion.p>
            )}
          </div>

          <Button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              handleVerify()
            }}
            className="w-full h-11 sm:h-12 bg-black hover:bg-gray-900 active:bg-gray-800 text-white rounded-lg font-medium text-[14px] sm:text-[15px] transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
            disabled={otp.length !== 4 || isVerifying || isResending}
          >
            {isVerifying ? 'Verifying...' : 'Verify Code'}
          </Button>

          <div className="flex items-center gap-2 text-[13px] sm:text-[14px]">
            <span className="text-gray-600">Didn't receive the code?</span>
            {isActive ? (
              <span className="text-gray-900 font-semibold tabular-nums">
                Resend in {timeLeft}s
              </span>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  handleResend()
                }}
                className="text-black font-semibold hover:underline underline-offset-2 transition-all touch-manipulation active:scale-95 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                disabled={isResending}
              >
                {isResending ? 'Sending...' : 'Resend'}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
