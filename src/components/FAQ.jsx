import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Who is this course for?',
    a: 'This course is ideal for law students (2nd year onwards), law graduates, junior associates, and practising lawyers who want to master contract drafting and build a legal freelancing income. You don\'t need prior drafting experience — just a strong interest in contracts and a desire to earn independently.',
  },
  {
    q: 'Will I get a certificate?',
    a: 'Yes! You will receive an industry-recognised certificate from Lawctopus upon successful completion of the course. This certificate is recognised by law firms, corporate clients, and hiring managers across India.',
  },
  {
    q: 'Do I need prior legal knowledge?',
    a: 'No prior drafting experience is required. We start from the basics of contract law and build up to complex commercial and international contracts. A basic understanding of law (2nd year onwards) is helpful but not mandatory.',
  },
  {
    q: 'What if I miss a live session?',
    a: 'All live sessions are recorded and uploaded within 24 hours to your course dashboard. With lifetime access, you can watch, rewatch, and revisit any session or resource at any time, even years after completing the course.',
  },
  {
    q: 'How will this course help in freelancing?',
    a: 'The last module is dedicated entirely to freelancing — building your Upwork/LinkedIn profile, writing winning proposals, pricing your services, client onboarding, and building a portfolio. Many students land their first client within 2–4 weeks of completing the course.',
  },
  {
    q: 'Is there a refund policy?',
    a: 'Yes. We offer a 30-day money-back guarantee. If you are not satisfied with the course content for any reason within 30 days of enrollment, you can request a full refund — no questions asked.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="faq" className="section-padding bg-[#080d28]" ref={ref}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">

          {/* Left column — first 3 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-section font-black text-white mb-2 leading-tight">
              Frequently Asked{' '}
              <span className="text-yellow-400">Questions</span>
            </h2>
            <p className="text-gray-400 text-sm mb-8">Can't find your answer? Chat with us on WhatsApp.</p>

            <div className="space-y-3">
              {faqs.slice(0, 3).map((faq, i) => (
                <FaqItem key={faq.q} faq={faq} index={i} openIndex={openIndex} setOpenIndex={setOpenIndex} inView={inView} />
              ))}
            </div>
          </motion.div>

          {/* Right column — last 3 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:mt-[88px]"
          >
            <div className="space-y-3">
              {faqs.slice(3).map((faq, i) => (
                <FaqItem key={faq.q} faq={faq} index={i + 3} openIndex={openIndex} setOpenIndex={setOpenIndex} inView={inView} />
              ))}
            </div>

            {/* WhatsApp CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="mt-8"
            >
              <a
                href="https://wa.me/918334961769?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20the%20Contract%20Drafting%20%26%20Freelancing%20course"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white font-semibold px-6 py-3 rounded-xl hover:bg-green-500 transition-colors text-sm"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function FaqItem({ faq, index, openIndex, setOpenIndex, inView }) {
  const isOpen = openIndex === index
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.07 }}
      className={`rounded-xl border overflow-hidden transition-all duration-300 ${
        isOpen ? 'border-yellow-500/40 bg-yellow-500/5' : 'border-white/10 bg-white/5'
      }`}
    >
      <button
        className="w-full text-left px-5 py-4 flex items-start gap-3"
        onClick={() => setOpenIndex(isOpen ? null : index)}
      >
        <span className={`flex-1 text-sm font-semibold leading-snug ${isOpen ? 'text-yellow-400' : 'text-white'}`}>
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0 mt-0.5"
        >
          <ChevronDown size={16} className={isOpen ? 'text-yellow-400' : 'text-gray-500'} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-4 pt-1 border-t border-white/5">
              <p className="text-sm text-gray-400 leading-relaxed">{faq.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
