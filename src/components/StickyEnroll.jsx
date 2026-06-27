import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, X, Zap } from 'lucide-react'

const ENROLL_URL = 'https://www.lawctopus.com/expert-level-mastering-contract-drafting-freelancing/'

export default function StickyEnroll() {
  const [visible,   setVisible]   = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      if (!dismissed) setVisible(window.scrollY > 700)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [dismissed])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sticky-enroll"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          /* sits ABOVE the WhatsApp button (bottom-24 = 6rem) */
          className="fixed bottom-0 left-0 right-0 z-30 lg:hidden"
        >
          <div className="bg-[#0a0f2e] border-t border-white/10 shadow-2xl px-4 py-3 flex items-center gap-3">
            {/* Price info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-lg font-black text-white">₹24,999</span>
                <span className="text-sm text-gray-500 line-through">₹60,000</span>
                <span className="inline-flex items-center gap-1 text-xs font-black bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded-full">
                  <Zap size={10} />58% OFF
                </span>
              </div>
              <p className="text-[11px] text-gray-500 truncate mt-0.5">
                54 Sessions · 24 Contracts · Lifetime Access
              </p>
            </div>

            {/* Enroll CTA */}
            <motion.a
              whileTap={{ scale: 0.95 }}
              href={ENROLL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 bg-yellow-500 text-black font-black px-5 py-3 rounded-xl text-sm flex items-center gap-1.5 hover:bg-yellow-400 transition-colors"
            >
              Enroll <ArrowRight size={14} />
            </motion.a>

            {/* Dismiss */}
            <button
              onClick={() => { setDismissed(true); setVisible(false) }}
              className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-gray-500 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
