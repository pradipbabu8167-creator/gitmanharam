import { motion } from 'framer-motion'
import { Cube } from '@phosphor-icons/react'

export function ModelsTab() {
  return (
    <motion.div
      key="models"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="text-center py-16"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-2xl mb-6">
        <Cube size={32} weight="duotone" className="text-gray-400" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Models Inference</h2>
      <p className="text-gray-600">Coming soon - AI model inference interface</p>
    </motion.div>
  )
}
