import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const testimonials = [
  {
    name: 'Ritika Sharma',
    role: 'Legal Associate',
    review: 'The course is exceptional! I now draft contracts confidently and earn through freelancing.',
    rating: 5,
    initials: 'RS',
    color: 'from-blue-500 to-blue-700',
  },
  {
    name: 'Rahul Verma',
    role: 'Freelance Legal Consultant',
    review: 'Excellent practical training. The feedback on assignments is very helpful.',
    rating: 5,
    initials: 'RV',
    color: 'from-purple-500 to-purple-700',
  },
  {
    name: 'Sneha Iyer',
    role: 'Legal Freelancer',
    review: 'This course changed my career. I got my first client within 2 weeks!',
    rating: 5,
    initials: 'SI',
    color: 'from-pink-500 to-rose-600',
  },
  {
    name: 'Arjun Malhotra',
    role: 'Law Graduate, Delhi',
    review: 'The curriculum is brilliantly structured. I drafted 24 contracts that are now in my portfolio.',
    rating: 5,
    initials: 'AM',
    color: 'from-green-500 to-emerald-700',
  },
  {
    name: 'Priya Nair',
    role: 'Junior Associate, Mumbai',
    review: 'Best investment of my legal career. The personalized feedback sessions are truly gold.',
    rating: 5,
    initials: 'PN',
    color: 'from-amber-500 to-orange-600',
  },
  {
    name: 'Vikram Joshi',
    role: 'Corporate Lawyer, Bangalore',
    review: 'Even as a practicing lawyer I learned so much. The SaaS and tech contracts module was outstanding.',
    rating: 5,
    initials: 'VJ',
    color: 'from-cyan-500 to-teal-700',
  },
]

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={14} className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600 fill-gray-600'} />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const prevRef = useRef(null)
  const nextRef = useRef(null)

  return (
    <section id="testimonials" className="section-padding bg-[#0a0f2e] overflow-hidden" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-section font-black text-white leading-tight mb-4">
            What Our{' '}
            <span className="text-yellow-400">Students Say</span>
          </h2>

          {/* Aggregate rating */}
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-2xl mt-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />)}
            </div>
            <span className="text-2xl font-black text-white">4.9</span>
            <span className="text-gray-400 text-sm font-medium">from 5,000+ students</span>
          </div>
        </motion.div>

        {/* Swiper */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative"
        >
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true, el: '.swiper-pagination-custom' }}
            navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current
              swiper.params.navigation.nextEl = nextRef.current
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={t.name}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.08 }}
                  className="h-full bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col hover:border-yellow-500/30 hover:bg-white/8 transition-all duration-300"
                >
                  {/* Stars */}
                  <div className="mb-3">
                    <StarRating rating={t.rating} />
                  </div>

                  {/* Quote icon */}
                  <Quote size={24} className="text-yellow-400/30 fill-yellow-400/10 mb-3" />

                  {/* Review */}
                  <p className="text-sm text-gray-300 leading-relaxed flex-1 mb-5">
                    "{t.review}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <div className={`w-10 h-10 bg-gradient-to-br ${t.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <span className="text-sm font-black text-white">{t.initials}</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{t.name}</div>
                      <div className="text-xs text-gray-400">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Pagination */}
          <div className="swiper-pagination-custom flex justify-center gap-2 mt-2" />

          {/* Navigation */}
          <div className="flex justify-center gap-3 mt-6">
            <button
              ref={prevRef}
              className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-yellow-400 hover:text-yellow-400 hover:bg-yellow-400/10 transition-all duration-200"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              ref={nextRef}
              className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-yellow-400 hover:text-yellow-400 hover:bg-yellow-400/10 transition-all duration-200"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
