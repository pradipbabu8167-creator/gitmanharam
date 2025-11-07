import { motion } from 'framer-motion'
import { VideoCamera } from '@phosphor-icons/react'

interface HomeTabProps {
  userEmail: string | null
}

export function HomeTab({ userEmail }: HomeTabProps) {
  return (
    <motion.div
      key="home"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="text-center py-8"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-black to-gray-800 rounded-2xl mb-6 sm:mb-8 shadow-lg"
      >
        <VideoCamera size={32} weight="duotone" className="text-white sm:w-10 sm:h-10" />
      </motion.div>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 tracking-tight px-4">
        Welcome to VideoTitan AI
      </h2>

      {userEmail && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-sm text-gray-600 px-4 break-all max-w-md mx-auto"
        >
          Logged in as <span className="font-semibold text-gray-900">{userEmail}</span>
        </motion.p>
      )}
    </motion.div>
  )
}
