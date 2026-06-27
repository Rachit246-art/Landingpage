import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowRight, BookOpen, Target, PenTool, DollarSign } from 'lucide-react'

const pillars = [
  { icon: BookOpen, label: 'Learn' },
  { icon: Target, label: 'Practice' },
  { icon: PenTool, label: 'Draft' },
  { icon: DollarSign, label: 'Earn' },
]

export default function FinalCTA() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section className="relative overflow-hidden py-20" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f2e] via-[#0d1635] to-[#080d28]" />
      <div className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-yellow-500/10 blur-3xl rounded-full" />

      <div className="relative z-10 container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Subtext */}
          <p className="text-gray-400 text-sm mb-4">
            Join thousands of legal professionals who are building successful freelancing careers with Lawctopus.
          </p>

          {/* Main heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-8">
            Ready to Start Your<br />
            <span className="text-yellow-400">Freelancing Journey?</span>
          </h2>

          {/* Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-6 mb-10 flex-wrap"
          >
            {pillars.map(({ icon: Icon, label }, i) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 bg-yellow-500/10 border border-yellow-500/30 rounded-xl flex items-center justify-center">
                  <Icon size={18} className="text-yellow-400" />
                </div>
                <span className="text-white text-xs font-semibold">{label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.a
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            href="https://www.lawctopus.com/expert-level-mastering-contract-drafting-freelancing/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-yellow-500 text-black font-black text-lg px-10 py-5 rounded-2xl shadow-glow-accent hover:bg-yellow-400 transition-all duration-300"
          >
            Enroll Now & Transform Your Career
            <ArrowRight size={22} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
