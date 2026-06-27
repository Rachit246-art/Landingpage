import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { Users, Video, FileText, Star } from 'lucide-react'

const stats = [
  {
    icon: Video,
    value: 54,
    suffix: '',
    label: 'Live Sessions',
    sub: 'Interactive & Practical',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
  },
  {
    icon: FileText,
    value: 24,
    suffix: '+',
    label: 'Real Contracts',
    sub: 'Draft & Practice',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    icon: Users,
    value: 5000,
    suffix: '+',
    label: 'Students Enrolled',
    sub: 'Across India & abroad',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
  },
  {
    icon: Star,
    value: 4.9,
    suffix: '★',
    label: 'Average Rating',
    sub: 'From verified students',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    decimals: 1,
  },
]

export default function TrustSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section className="relative py-16 bg-[#080d28] border-y border-white/5" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`bg-white/5 rounded-2xl p-6 border ${stat.border} text-center cursor-default`}
            >
              <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                <stat.icon size={22} className={stat.color} />
              </div>

              <div className={`text-4xl font-black ${stat.color} mb-1 leading-none`}>
                {inView ? (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2.2}
                    delay={i * 0.15}
                    decimals={stat.decimals || 0}
                    suffix={stat.suffix}
                  />
                ) : (
                  <span>0{stat.suffix}</span>
                )}
              </div>
              <div className="text-sm font-bold text-white mb-1">{stat.label}</div>
              <div className="text-xs text-gray-500">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
