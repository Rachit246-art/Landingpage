import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronDown, CheckCircle2, ExternalLink } from 'lucide-react'

const modules = [
  {
    num: '01',
    title: 'Foundations of Contract Law',
    lessons: 6,
    items: [
      'What is a Contract? Essential elements',
      'Types of contracts — executed, executory, express, implied',
      'Contract anatomy: Recitals, Operative Clauses, Schedules',
      'Grammar and precision in legal drafting',
      'Understanding representations, warranties, covenants',
      'Common boilerplate clauses explained',
    ]
  },
  {
    num: '02',
    title: 'Essentials of Contract Drafting',
    lessons: 8,
    items: [
      'Drafting definitions & interpretation clauses',
      'Drafting conditions, conditions precedent & subsequent',
      'Payment terms, milestones & invoicing clauses',
      'Termination, expiry and survival clauses',
      'Indemnification — scope, carve-outs, caps',
      'Limitation of liability provisions',
      'Dispute resolution: arbitration, mediation, litigation',
      'Workshop: NDA from scratch',
    ]
  },
  {
    num: '03',
    title: 'Commercial Contracts',
    lessons: 6,
    items: [
      'Service Agreement — drafting best practices',
      'Vendor / Supplier Agreement',
      'Distribution Agreement — exclusivity, territory, pricing',
      'Advertising & Marketing Agreement',
      'Escrow Agreement — release conditions',
      'Workshop: Service + Vendor Agreement',
    ]
  },
  {
    num: '04',
    title: 'Corporate & Business Contracts',
    lessons: 7,
    items: [
      'Founders Agreement — equity, vesting, exit',
      'Shareholders Agreement — tag-along, drag-along, pre-emption',
      'Employment Agreement — NCA, PIIA, IP assignment',
      'MOU / Letter of Intent — binding vs. non-binding',
      'Joint Venture Agreement',
      'Settlement Agreement',
      'Workshop: Founders + SHA drafting',
    ]
  },
  {
    num: '05',
    title: 'Real Estate Contracts',
    lessons: 6,
    items: [
      'Sale Agreement vs. Agreement to Sell',
      'Lease Agreement — commercial & residential',
      'Leave & License Agreement',
      'Development Agreement',
      'RERA Allotment Letter',
      'Workshop: Lease + License Agreement',
    ]
  },
  {
    num: '06',
    title: 'International Contracts',
    lessons: 6,
    items: [
      'International supply contracts — Incoterms',
      'SaaS Subscription Agreement (cross-border)',
      'Data Processing Agreement (GDPR / DPDP Act)',
      'Choice of law & jurisdiction clauses',
      'Force majeure in international context',
      'Workshop: International supply + DPA',
    ]
  },
  {
    num: '07',
    title: 'Freelancing & Client Acquisition',
    lessons: 6,
    items: [
      'Setting up your Upwork & LinkedIn profile',
      'Writing proposals that win clients',
      'Pricing your legal drafting services',
      'Client onboarding & retainer agreements',
      'Building a portfolio from course drafts',
      'Mock simulation: end-to-end client project',
    ]
  },
]

const whatYouWillLearn = [
  'NDA (Non-Disclosure Agreement)',
  'Employment Agreement',
  'SaaS Agreement',
  'Service Agreement',
  'Vendor Agreement',
  'Shareholders Agreement',
  'Privacy Policy',
  'Terms & Conditions',
  'Freelancing on Upwork & Beyond',
  'And Many More...',
]

export default function Curriculum() {
  const [openIndex, setOpenIndex] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="curriculum" className="section-padding bg-[#080d28]" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-section font-black text-white leading-tight mb-4">
            Course <span className="text-yellow-400">Curriculum</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Accordion */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {/* View All Modules link */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-black text-white">Course Curriculum</h3>
              <a href="#curriculum" className="text-yellow-400 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                View All Modules <ExternalLink size={13} />
              </a>
            </div>
            <p className="text-gray-400 text-sm mb-6">Learn to draft 24+ industry-grade contracts through a structured, expert-led curriculum.</p>

            <div className="space-y-2">
              {modules.map((mod, i) => (
                <motion.div
                  key={mod.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.07 }}
                  className={`rounded-xl border overflow-hidden transition-all duration-300 ${
                    openIndex === i ? 'border-yellow-500/40 bg-yellow-500/5' : 'border-white/10 bg-white/5'
                  }`}
                >
                  <button
                    className="w-full text-left px-4 py-3.5 flex items-center gap-3"
                    onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                  >
                    <span className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black transition-colors ${
                      openIndex === i ? 'bg-yellow-500 text-black' : 'bg-white/10 text-gray-400'
                    }`}>
                      {mod.num}
                    </span>
                    <span className={`flex-1 text-sm font-semibold ${openIndex === i ? 'text-yellow-400' : 'text-white'}`}>
                      {mod.title}
                    </span>
                    <span className="text-xs text-gray-500 mr-2 flex-shrink-0">{mod.lessons} Lessons</span>
                    <motion.div
                      animate={{ rotate: openIndex === i ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown size={16} className={openIndex === i ? 'text-yellow-400' : 'text-gray-500'} />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {openIndex === i && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pt-2 border-t border-white/5">
                          {mod.items.map((item, li) => (
                            <div key={li} className="flex items-start gap-2 py-1.5">
                              <CheckCircle2 size={13} className="text-yellow-400 flex-shrink-0 mt-0.5" />
                              <span className="text-xs text-gray-400">{item}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* What You Will Learn */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:sticky lg:top-28"
          >
            <h3 className="text-xl font-black text-white mb-6">What You Will Learn</h3>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
              <div className="space-y-3">
                {whatYouWillLearn.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 16 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.06 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 size={16} className="text-yellow-400 flex-shrink-0" />
                    <span className="text-sm text-gray-300">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certificate card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
              className="bg-gradient-to-br from-yellow-900/30 to-yellow-800/10 border border-yellow-500/30 rounded-2xl p-6 text-center"
            >
              <div className="w-16 h-16 bg-yellow-500/20 border-2 border-yellow-500/40 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl font-black text-yellow-400">L</span>
              </div>
              <div className="text-yellow-400 font-black text-sm uppercase tracking-widest mb-1">CERTIFICATE</div>
              <div className="text-white font-bold text-xs">OF COMPLETION</div>
              <div className="text-gray-400 text-xs mt-2">Industry-Recognised by Law Firms & Clients</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
