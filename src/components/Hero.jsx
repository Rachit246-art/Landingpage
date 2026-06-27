import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Star, Users, FileText, Clock, Award, CheckCircle, Infinity, MessageSquare } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }
  })
}

const badges = [
  { icon: Clock, label: '54 Live Sessions', sub: 'Interactive & Practical', color: 'text-primary', bg: 'bg-blue-50' },
  { icon: FileText, label: '24+ Real Contracts', sub: 'Draft & Practice', color: 'text-success', bg: 'bg-green-50' },
  { icon: Infinity, label: 'Lifetime Access', sub: 'Learn at Your Pace', color: 'text-accent', bg: 'bg-yellow-50' },
  { icon: Users, label: 'Industry Experts', sub: 'Learn from the Best', color: 'text-purple-600', bg: 'bg-purple-50' },
]

const highlights = [
  '54 Live Sessions',
  '24+ Contracts',
  'Lifetime Access',
  'Certificate',
  'Personalized Feedback',
  'Industry Experts',
]

const trustedBy = ['DLA PIPER', 'TRILEGAL', 'Khaitan & Co', 'Cyril Amarchand Mangaldas', 'Shardul Amarchand Mangaldas', '& More']

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a0f2e 0%, #0d1635 50%, #10193f 100%)' }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-yellow-500/5 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* LEFT CONTENT */}
          <div className="relative z-10">

            {/* Top badge */}
            <motion.div
              variants={fadeUp} custom={0} initial="hidden" animate="show"
              className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-bold px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest"
            >
              <Star size={11} className="fill-yellow-400" />
              Industry Leading Legal Skills Program
            </motion.div>

            {/* Main heading */}
            <motion.h1
              variants={fadeUp} custom={1} initial="hidden" animate="show"
              className="text-4xl sm:text-5xl lg:text-[58px] font-black leading-[1.08] tracking-tight text-white mb-3"
            >
              Expert-Level<br />
              Mastering Contract Drafting
            </motion.h1>
            <motion.h2
              variants={fadeUp} custom={2} initial="hidden" animate="show"
              className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6"
              style={{ color: '#F59E0B' }}
            >
              (Freelancing)
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeUp} custom={3} initial="hidden" animate="show"
              className="text-base text-blue-200 leading-relaxed mb-8 max-w-lg"
            >
              Master 24+ real-world legal contracts, leverage freelancing opportunities, and build a global career on your own terms.
            </motion.p>

            {/* Highlight pills */}
            <motion.div
              variants={fadeUp} custom={4} initial="hidden" animate="show"
              className="flex flex-wrap gap-2 mb-8"
            >
              {highlights.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/10 border border-white/10 text-white px-3 py-1.5 rounded-full">
                  <CheckCircle size={12} className="text-yellow-400" />
                  {item}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp} custom={5} initial="hidden" animate="show"
              className="flex flex-wrap gap-4 mb-8"
            >
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#pricing"
                onClick={e => { e.preventDefault(); document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="inline-flex items-center gap-2 bg-yellow-500 text-black font-black px-8 py-4 rounded-xl text-base shadow-lg hover:bg-yellow-400 transition-all duration-300"
              >
                Enroll Now <ArrowRight size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#curriculum"
                onClick={e => { e.preventDefault(); document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="inline-flex items-center gap-2 bg-transparent text-white font-bold px-8 py-4 rounded-xl text-base border-2 border-white/30 hover:border-white hover:bg-white/10 transition-all duration-300"
              >
                <Download size={18} />
                Download Curriculum
              </motion.a>
            </motion.div>

            {/* Social proof row */}
            <motion.div
              variants={fadeUp} custom={6} initial="hidden" animate="show"
              className="flex items-center gap-4 flex-wrap"
            >
              <div className="flex -space-x-2">
                {['bg-blue-400', 'bg-purple-400', 'bg-pink-400', 'bg-yellow-400'].map((c, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-gray-900 flex items-center justify-center text-white text-xs font-bold`}>
                    {['A','B','R','S'][i]}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-white font-bold text-sm">5,000+ Students Enrolled</span>
                <span className="text-gray-400">|</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={13} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <span className="text-yellow-400 font-bold text-sm">4.9 (320+ Reviews)</span>
              </div>
            </motion.div>

            {/* Trusted by */}
            <motion.div
              variants={fadeUp} custom={7} initial="hidden" animate="show"
              className="mt-8 pt-6 border-t border-white/10"
            >
              <p className="text-xs text-gray-500 font-medium mb-3 uppercase tracking-widest">Trusted by Legal Professionals from</p>
              <div className="flex flex-wrap items-center gap-4">
                {trustedBy.map(name => (
                  <span key={name} className="text-xs font-bold text-gray-400 hover:text-gray-300 transition-colors" dangerouslySetInnerHTML={{ __html: name }} />
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Stats cards + hero visual */}
          <div className="relative flex flex-col items-center lg:items-end">
            {/* 2x2 stat cards grid */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 gap-4 w-full max-w-sm mb-6"
            >
              {badges.map((badge, i) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-4 flex flex-col items-start gap-2"
                >
                  <div className={`w-9 h-9 ${badge.bg} rounded-xl flex items-center justify-center`}>
                    <badge.icon size={18} className={badge.color} />
                  </div>
                  <div>
                    <div className="text-white font-black text-base leading-tight">{badge.label}</div>
                    <div className="text-gray-400 text-xs mt-0.5">{badge.sub}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Hero person image placeholder — decorative glowing card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.6 }}
              className="relative w-full max-w-sm"
            >
              <div className="relative bg-gradient-to-b from-blue-900/60 to-blue-950/80 border border-blue-500/20 rounded-3xl overflow-hidden shadow-2xl" style={{ minHeight: 260 }}>
                {/* Decorative glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-2xl" />

                {/* Content inside card */}
                <div className="relative z-10 p-6 flex flex-col items-center text-center">
                  {/* Large "L" logo */}
                  <div className="w-20 h-20 bg-gradient-to-br from-yellow-400/20 to-yellow-600/10 border-2 border-yellow-500/30 rounded-2xl flex items-center justify-center mb-4">
                    {/* Lawctopus scales symbol */}
                    <svg width="40" height="40" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="5" y="10" width="36" height="7" rx="3.5" fill="#F59E0B" transform="rotate(-38 22 22)"/>
                      <circle cx="22" cy="22" r="3.5" fill="#F59E0B"/>
                      <rect x="9" y="28" width="5" height="11" rx="2.5" fill="#F59E0B"/>
                      <rect x="4" y="37" width="15" height="4" rx="2" fill="#F59E0B"/>
                    </svg>
                  </div>
                  <div className="text-white font-black text-lg mb-1">Lawctopus Law School</div>
                  <div className="text-blue-300 text-xs mb-4">Industry-Recognised Certificate Course</div>

                  {/* Mini stats row */}
                  <div className="flex gap-6">
                    {[['54', 'Live Classes'], ['24+', 'Contracts'], ['4.9★', 'Rating']].map(([val, lbl]) => (
                      <div key={lbl} className="text-center">
                        <div className="text-yellow-400 font-black text-lg">{val}</div>
                        <div className="text-gray-400 text-xs">{lbl}</div>
                      </div>
                    ))}
                  </div>

                  {/* Certificate badge */}
                  <div className="mt-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl px-4 py-2 flex items-center gap-2">
                    <Award size={16} className="text-yellow-400" />
                    <span className="text-yellow-400 text-xs font-bold">Certificate of Completion</span>
                  </div>
                </div>
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-yellow-500/5 rounded-3xl blur-2xl -z-10 scale-105" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
