import { motion } from 'framer-motion'
import { InferenceOutput } from '@/components/InferenceOutput'

interface InferenceTabProps {
  userEmail: string
}

export function InferenceTab({ userEmail }: InferenceTabProps) {
  return (
    <motion.div
      key="inference"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <InferenceOutput userEmail={userEmail} />
    </motion.div>
  )
}
