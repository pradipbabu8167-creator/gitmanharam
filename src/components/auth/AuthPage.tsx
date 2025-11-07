import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SignupForm } from '@/components/auth/SignupForm'
import { LoginForm } from '@/components/auth/LoginForm'
import { OtpVerification } from '@/components/auth/OtpVerification'
import { AnimatedBackground } from '@/components/auth/AnimatedBackground'

type AuthView = 'signup' | 'login' | 'verify-otp'

interface AuthPageProps {
  onAuthSuccess: () => void
}

export function AuthPage({ onAuthSuccess }: AuthPageProps) {
  const [currentView, setCurrentView] = useState<AuthView>('login')
  const [userEmail, setUserEmail] = useState('')

  const handleSignupSuccess = (email: string) => {
    setUserEmail(email)
    setCurrentView('verify-otp')
  }

  const handleVerificationSuccess = () => {
    setUserEmail('')
    onAuthSuccess()
  }

  const handleBackFromOtp = () => {
    setCurrentView('signup')
    setUserEmail('')
  }

  return (
    <div className="min-h-screen flex bg-[#FAFAFA]">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full lg:w-[45%] flex items-center justify-center p-4 sm:p-6 lg:p-12 relative z-10"
      >
        <div className="w-full max-w-[440px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-white rounded-2xl sm:rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-8 lg:p-12 border border-gray-100/50"
          >
            <AnimatePresence mode="wait">
              {currentView === 'signup' && (
                <SignupForm
                  key="signup"
                  onSuccess={handleSignupSuccess}
                  onSwitchToLogin={() => setCurrentView('login')}
                />
              )}

              {currentView === 'login' && (
                <LoginForm
                  key="login"
                  onAuthSuccess={onAuthSuccess}
                  onSwitchToSignup={() => setCurrentView('signup')}
                />
              )}

              {currentView === 'verify-otp' && (
                <OtpVerification
                  key="verify-otp"
                  email={userEmail}
                  onSuccess={handleVerificationSuccess}
                  onBack={handleBackFromOtp}
                />
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.div>

      <div className="hidden lg:block lg:w-[55%] relative">
        <AnimatedBackground />
      </div>
    </div>
  )
}
