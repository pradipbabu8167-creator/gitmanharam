import { motion } from 'framer-motion'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Eye, EyeSlash, Envelope, Lock, ArrowRight, User } from '@phosphor-icons/react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signupSchema, type SignupInput } from '@/lib/validation'
import { toast } from 'sonner'
import { authService } from '@/services/auth.service'
import { ApiError } from '@/lib/api-client'

interface SignupFormProps {
  onSuccess: (email: string) => void
  onSwitchToLogin: () => void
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

export function SignupForm({ onSuccess, onSwitchToLogin }: SignupFormProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  })

  const onSubmit = async (data: SignupInput) => {
    setIsLoading(true)
    try {
      const response = await authService.signup(data)
      toast.success(response.message || 'OTP sent to your email')
      onSuccess(data.email)
    } catch (error) {
      if (error instanceof ApiError) {
        toast.error(error.message)
      } else {
        toast.error('An unexpected error occurred')
      }
    } finally {
      setIsLoading(false)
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
      <motion.div variants={itemVariants} className="mb-6 sm:mb-8">
        <h1 className="text-[28px] sm:text-[32px] font-semibold text-gray-900 mb-2 tracking-tight">
          Create an account
        </h1>
        <p className="text-[14px] sm:text-[15px] text-gray-600">
          Sign up to start creating amazing videos
        </p>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 sm:gap-5">
        <motion.div variants={itemVariants} className="flex flex-col gap-2">
          <Label htmlFor="name" className="text-[13px] sm:text-[14px] font-medium text-gray-700">
            Full Name
          </Label>
          <div className="relative group">
            <User 
              className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-600 transition-colors pointer-events-none" 
              size={18} 
              weight="regular"
            />
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              className="pl-10 sm:pl-11 h-11 sm:h-12 bg-gray-50/50 border-gray-200 focus:bg-white focus:border-gray-300 transition-all duration-200 text-[14px] sm:text-[15px]"
              {...register('name')}
              disabled={isLoading}
            />
          </div>
          {errors.name && (
            <motion.p 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[12px] sm:text-[13px] text-red-500 font-medium"
            >
              {errors.name.message}
            </motion.p>
          )}
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col gap-2">
          <Label htmlFor="email" className="text-[13px] sm:text-[14px] font-medium text-gray-700">
            Email Address
          </Label>
          <div className="relative group">
            <Envelope 
              className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-600 transition-colors pointer-events-none" 
              size={18} 
              weight="regular"
            />
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              className="pl-10 sm:pl-11 h-11 sm:h-12 bg-gray-50/50 border-gray-200 focus:bg-white focus:border-gray-300 transition-all duration-200 text-[14px] sm:text-[15px]"
              {...register('email')}
              disabled={isLoading}
            />
          </div>
          {errors.email && (
            <motion.p 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[12px] sm:text-[13px] text-red-500 font-medium"
            >
              {errors.email.message}
            </motion.p>
          )}
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col gap-2">
          <Label htmlFor="password" className="text-[13px] sm:text-[14px] font-medium text-gray-700">
            Password
          </Label>
          <div className="relative group">
            <Lock 
              className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-600 transition-colors pointer-events-none" 
              size={18} 
              weight="regular"
            />
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              className="pl-10 sm:pl-11 pr-11 h-11 sm:h-12 bg-gray-50/50 border-gray-200 focus:bg-white focus:border-gray-300 transition-all duration-200 text-[14px] sm:text-[15px]"
              {...register('password')}
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                setShowPassword(!showPassword)
              }}
              className="absolute right-3 sm:right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors touch-manipulation active:scale-95 cursor-pointer"
              tabIndex={-1}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeSlash size={18} weight="regular" /> : <Eye size={18} weight="regular" />}
            </button>
          </div>
          {errors.password && (
            <motion.p 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[12px] sm:text-[13px] text-red-500 font-medium"
            >
              {errors.password.message}
            </motion.p>
          )}
        </motion.div>

        <motion.div variants={itemVariants} className="mt-1 sm:mt-2">
          <Button 
            type="submit" 
            className="w-full h-11 sm:h-12 bg-black hover:bg-gray-900 active:bg-gray-800 text-white rounded-lg font-medium text-[14px] sm:text-[15px] transition-all duration-200 shadow-sm hover:shadow-md group touch-manipulation" 
            disabled={isLoading}
          >
            <span className="flex items-center justify-center gap-2">
              {isLoading ? 'Creating account...' : 'Continue'}
              {!isLoading && (
                <ArrowRight 
                  size={18} 
                  weight="regular"
                  className="group-hover:translate-x-0.5 transition-transform" 
                />
              )}
            </span>
          </Button>
        </motion.div>

        <motion.p 
          variants={itemVariants}
          className="text-center text-[13px] sm:text-[14px] text-gray-600 mt-1 sm:mt-2"
        >
          Already have an account?{' '}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              onSwitchToLogin()
            }}
            className="text-black font-semibold hover:underline underline-offset-2 transition-all touch-manipulation active:scale-95 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isLoading}
          >
            Log in
          </button>
        </motion.p>
      </form>
    </motion.div>
  )
}
