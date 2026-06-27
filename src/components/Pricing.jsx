import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  CheckCircle2, Shield, Clock, ArrowRight, Zap,
  CreditCard, Award, Users, BookOpen, Headphones, Star
} from 'lucide-react'

const course1Features = [
  '54 Live Interactive Sessions',
  '24+ Real Contract Drafts with Expert Review',
  '8 Assignments with Personalised Feedback',
  'Freelancing Business Kit (Upwork + LinkedIn)',
  'Lifetime Access to All Recordings & Resources',
  '100+ Pages of Curated Notes',
  'Industry-Recognised Completion Certificate',
  'Access to Exclusive Alumni Network',
  'Monthly Live Q&A Sessions (Post-Course)',
  'Upwork & LinkedIn Profile Review',
  'Contract Templates Library',
  'Priority Email Support',
]

const course2Features = [
  '24 Live Interactive Sessions',
  '10 Expert-Level Contract Drafts',
  'Personalised Feedback on Assignments',
  'Certificate of Completion',
  'Lifetime Access to Recordings',
  '50+ Pages Study Material',
  'Contract Templates Library',
  'Email Support',
]

const badges = [
  { icon: Clock, label: 'Lifetime Access', sub: 'One-time payment' },
  { icon: Award, label: 'Certificate', sub: 'Industry recognised' },
  { icon: BookOpen, label: 'Assignments', sub: 'With feedback' },
  { icon: Users, label: 'Community', sub: 'Alumni network' },
  { icon: Headphones, label: 'Support', sub: 'Dedicated support' },
]

function CourseCard({ course, featured, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: course.delay }}
      whileHover={{ y: -4 }}
      className={`relative rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col ${
        featured
          ? 'border-yellow-500/50 bg-gradient-to-b from-yellow-500/10 to-white/5 shadow-2xl shadow-yellow-500/10'
          : 'border-white/10 bg-white/5'
      }`}
    >
      {/* Featured badge */}
      {featured && (
        <div className="bg-yellow-500 text-black text-xs font-black text-center py-2 uppercase tracking-widest">
          ⭐ Most Popular — Best Value
        </div>
      )}

      {/* Limited time banner */}
      {featured && (
        <div className="flex items-center justify-center gap-2 bg-yellow-500/10 border-b border-yellow-500/20 py-2.5">
          <Zap size={12} className="text-yellow-400" />
          <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider">Limited Time Offer</span>
        </div>
      )}

      <div className="p-7 flex flex-col flex-1">
        {/* Duration badge */}
        <span className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 w-fit ${
          featured ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' : 'bg-white/10 text-gray-400 border border-white/10'
        }`}>
          {course.duration}
        </span>

        {/* Course name */}
        <h3 className="text-lg font-black text-white mb-1 leading-snug">{course.name}</h3>
        <p className="text-gray-400 text-xs mb-5 leading-relaxed">{course.desc}</p>

        {/* Price */}
        <div className="flex items-end gap-3 mb-2">
          <span className={`text-4xl font-black ${featured ? 'text-yellow-400' : 'text-white'}`}>
            {course.price}
          </span>
          {course.oldPrice && (
            <div className="mb-1.5">
              <span className="text-lg text-gray-500 line-through font-medium">{course.oldPrice}</span>
            </div>
          )}
          {course.discount && (
            <span className="mb-1.5 bg-green-500/20 text-green-400 text-xs font-black px-2 py-0.5 rounded-full">
              {course.discount}
            </span>
          )}
        </div>

        {/* EMI note for featured */}
        {featured && (
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-gray-400 mb-5">
            <CreditCard size={13} className="text-yellow-400 flex-shrink-0" />
            EMI Available &nbsp;·&nbsp; No Cost EMI &nbsp;·&nbsp; Secure Payments
          </div>
        )}

        {/* CTA */}
        <motion.a
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          href="https://www.lawctopus.com/expert-level-mastering-contract-drafting-freelancing/"
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full flex items-center justify-center gap-2 font-black text-base py-4 rounded-2xl transition-all duration-300 mb-4 ${
            featured
              ? 'bg-yellow-500 text-black hover:bg-yellow-400 shadow-lg shadow-yellow-500/20'
              : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
          }`}
        >
          Enroll Now <ArrowRight size={18} />
        </motion.a>

        {/* Guarantee */}
        {featured && (
          <div className="flex items-center justify-center gap-1.5 text-gray-500 text-xs mb-5">
            <Shield size={12} className="text-green-400" />
            30-Day Money Back Guarantee
          </div>
        )}

        {/* Features list */}
        <div className="border-t border-white/10 pt-5 space-y-2.5 flex-1">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">What's included</p>
          {course.features.map((item, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <CheckCircle2 size={14} className={`flex-shrink-0 mt-0.5 ${featured ? 'text-yellow-400' : 'text-gray-500'}`} />
              <span className="text-xs text-gray-400 leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Pricing() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  const courses = [
    {
      duration: '2-Month Course',
      name: 'Online Certificate Course on Contract Drafting & Negotiation',
      desc: 'Master the fundamentals of contract drafting with live sessions, expert drafts, and a recognised certificate.',
      price: '₹7,999',
      oldPrice: null,
      discount: null,
      features: course2Features,
      delay: 0.2,
    },
    {
      duration: '6-Month Course',
      name: 'Mastering Contract Drafting & Freelancing',
      desc: 'The complete expert-level program. Draft 24+ real contracts, build a freelancing business, and earn on your own terms.',
      price: '₹24,999',
      oldPrice: '₹60,000',
      discount: '58% OFF',
      features: course1Features,
      delay: 0.1,
    },
  ]

  return (
    <section id="pricing" className="section-padding bg-[#080d28]" ref={ref}>
      <div className="container-custom">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-6 max-w-2xl mx-auto"
        >
          <h2 className="text-section font-black text-white leading-tight mb-4">
            Choose Your{' '}
            <span className="text-yellow-400">Learning Path</span>
          </h2>
          <p className="text-gray-400 text-base">
            Lawctopus Law School offers 2 courses in Contract Drafting & Negotiation. Pick the one that fits your goals.
          </p>
        </motion.div>

        {/* Course source note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.15 }}
          className="flex items-center justify-center gap-2 mb-10"
        >
          <div className="h-px flex-1 max-w-xs bg-white/10" />
          <span className="text-xs text-gray-600 font-medium px-3">Lawctopus Law School</span>
          <div className="h-px flex-1 max-w-xs bg-white/10" />
        </motion.div>

        {/* Cards grid — featured (6-month) on right */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* 2-Month card first (smaller) */}
          <CourseCard course={courses[0]} featured={false} inView={inView} />
          {/* 6-Month featured card */}
          <CourseCard course={courses[1]} featured={true} inView={inView} />
        </div>

        {/* Feature badges row — for 6-month */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-10 max-w-2xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-5"
        >
          <p className="text-center text-xs font-bold text-gray-500 uppercase tracking-widest mb-5">
            Everything in the 6-Month Course
          </p>
          <div className="grid grid-cols-5 gap-3">
            {badges.map((badge) => (
              <div key={badge.label} className="flex flex-col items-center text-center gap-1.5">
                <div className="w-9 h-9 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-center justify-center">
                  <badge.icon size={16} className="text-yellow-400" />
                </div>
                <div className="text-white font-bold text-xs">{badge.label}</div>
                <div className="text-gray-600 text-[10px] leading-tight">{badge.sub}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-600"
        >
          <div className="flex items-center gap-1.5">
            <Shield size={13} className="text-green-400" />
            Secure 256-bit SSL Payment
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={13} className="text-yellow-400" />
            Instant Enrollment
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={13} className="text-blue-400" />
            Lifetime Access After Enrollment
          </div>
          <div className="flex items-center gap-1.5">
            <Star size={13} className="text-yellow-400 fill-yellow-400" />
            4.9/5 Average Rating
          </div>
        </motion.div>

        {/* Urgency nudge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-5 flex items-center justify-center gap-2 text-sm text-gray-500"
        >
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span>
            <strong className="text-white">47 students</strong> enrolled in the last 48 hours — next batch filling fast.
          </span>
        </motion.div>
      </div>
    </section>
  )
}
