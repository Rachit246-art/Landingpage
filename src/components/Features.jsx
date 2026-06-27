import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { PenTool, Briefcase, Target, MessageSquare, GraduationCap, Infinity } from 'lucide-react'

const features = [
  {
    icon: PenTool,
    title: 'Draft Like a Pro',
    description: 'Learn to draft 24+ industry-grade contracts.',
  },
  {
    icon: Briefcase,
    title: 'Freelancing Training',
    description: 'Step-by-step guidance to start and grow your freelancing career.',
  },
  {
    icon: Target,
    title: 'Real-World Practice',
    description: 'Learn on real-life scenarios and client projects.',
  },
  {
    icon: MessageSquare,
    title: 'Personalized Feedback',
    description: 'Get expert feedback on your drafts and improve continuously.',
  },
  {
    icon: GraduationCap,
    title: 'Industry Experts',
    description: 'Learn from experienced lawyers and industry professionals.',
  },
  {
    icon: Infinity,
    title: 'Lifetime Access',
    description: 'Access all classes, materials, and updates forever.',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } }
}

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } }
}

export default function Features() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="features" className="section-padding bg-[#0a0f2e]" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-section font-black text-white leading-tight mb-4">
            Why Learn From{' '}
            <span className="text-yellow-400">Lawctopus?</span>
          </h2>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariant}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col items-center text-center hover:border-yellow-500/40 hover:bg-white/10 transition-all duration-300 cursor-default"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-yellow-500/20 transition-colors">
                <feature.icon size={22} className="text-yellow-400" />
              </div>

              <h3 className="text-sm font-bold text-white mb-2 leading-snug">{feature.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
