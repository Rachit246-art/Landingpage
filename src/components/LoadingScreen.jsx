import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import LawctopusLogo from './LawctopusLogo'

export default function LoadingScreen() {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 flex flex-col items-center justify-center z-[99999]"
        style={{ background: 'linear-gradient(135deg, #0a0f2e 0%, #080d28 100%)' }}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <LawctopusLogo dark={false} size="lg" />
        </motion.div>

        {/* Loading bar */}
        <motion.div
          className="w-52 h-1 bg-white/10 rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-yellow-500 to-amber-400 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />
        </motion.div>

        <motion.p
          className="text-gray-600 text-xs mt-4 font-medium tracking-widest uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Expert-Level Contract Drafting
        </motion.p>
      </motion.div>
    </AnimatePresence>
  )
}
