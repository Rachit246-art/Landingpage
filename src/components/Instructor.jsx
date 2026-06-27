import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Linkedin, CheckCircle2, Users, Briefcase, Award, Star } from 'lucide-react'
import abhishekPhoto from '../assets/abhishek_bhati.png'

const achievements = [
  '9+ Years of Experience',
  'Expert in Contract Drafting & Corporate Law',
  'Trained 10,000+ Legal Professionals',
  'Worked with 500+ Startups & Businesses',
]

const credentialCards = [
  { icon: Award, text: "Founder of India's largest legal career platform — Lawctopus" },
  { icon: Briefcase, text: 'Expert in Contract Drafting, Corporate Law & Startup Advisory' },
  { icon: Users, text: 'Trained 10,000+ students across India with real-world contracts' },
  { icon: Star, text: 'Worked with 500+ startups & businesses on legal documentation' },
]

export default function Instructor() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section-padding bg-[#080d28]" ref={ref}>
      <div className="container-custom">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-section font-black text-white leading-tight mb-4">
            Learn From{' '}
            <span className="text-yellow-400">Industry Expert</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl mx-auto">
            India's leading contract drafting expert and the Founder of Lawctopus — the country's largest legal career platform.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-center max-w-5xl mx-auto">

          {/* LEFT — Photo Card (matches the reference image exactly) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col items-center"
          >
            {/* Circular photo with gold border — exactly as in image */}
            <div className="relative mb-6">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-yellow-500/20 blur-2xl scale-110" />

              {/* Gold gradient border ring */}
              <div className="relative w-52 h-52 rounded-full p-[3px]"
                style={{
                  background: 'linear-gradient(135deg, #B8860B 0%, #FFD700 40%, #B8860B 70%, #FFD700 100%)',
                }}
              >
                {/* Inner dark ring gap */}
                <div className="w-full h-full rounded-full p-[3px] bg-[#080d28]">
                  {/* Photo */}
                  <img
                    src={abhishekPhoto}
                    alt="Adv. Abhishek Bhati — Founder, Lawctopus"
                    className="w-full h-full rounded-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Verified badge */}
              <div className="absolute bottom-2 right-2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center border-2 border-[#080d28] shadow-lg">
                <CheckCircle2 size={16} className="text-black" />
              </div>
            </div>

            {/* Name & Title (exactly like the image) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <h3 className="text-3xl font-black text-white mb-2 tracking-tight">
                Adv. Abhishek Bhati
              </h3>
              <p className="text-yellow-400 font-bold text-sm uppercase tracking-[0.2em] mb-4">
                Founder, Lawctopus
              </p>
              <p className="text-gray-400 text-sm mb-6 max-w-xs mx-auto">
                Expert in Contract Drafting & Corporate Law
              </p>

              {/* Achievement pills */}
              <div className="flex flex-col gap-2 max-w-xs mx-auto mb-6">
                {achievements.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.08 }}
                    className="flex items-center gap-2 text-sm text-gray-300"
                  >
                    <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full flex-shrink-0" />
                    {item}
                  </motion.div>
                ))}
              </div>

              {/* LinkedIn button */}
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href="https://www.linkedin.com/in/abhishekbhati"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0A66C2] text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-blue-600 transition-colors shadow-lg"
              >
                <Linkedin size={16} />
                View LinkedIn Profile
              </motion.a>
            </motion.div>

            {/* Mini stats bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-3 gap-4 mt-8 w-full max-w-xs"
            >
              {[
                { icon: Users, value: '10,000+', label: 'Students' },
                { icon: Briefcase, value: '500+', label: 'Businesses' },
                { icon: Star, value: '4.9/5', label: 'Rating' },
              ].map(s => (
                <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                  <s.icon size={15} className="text-yellow-400 mx-auto mb-1" />
                  <div className="text-white font-black text-sm">{s.value}</div>
                  <div className="text-gray-500 text-xs">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — Quote & credentials */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Quote block */}
            <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-2xl p-6 mb-6">
              <div className="text-5xl text-yellow-500/20 font-black leading-none mb-3 select-none">"</div>
              <p className="text-gray-200 text-base leading-relaxed italic font-medium">
                I've trained over 10,000 legal professionals. My mission with this course is simple: when you're done, you should be able to open Upwork, pick a brief, draft a perfect contract, and get paid — all within 24 hours.
              </p>
              <div className="mt-5 flex items-center gap-3">
                {/* Tiny circular photo in quote */}
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2 border-yellow-500/40">
                  <img
                    src={abhishekPhoto}
                    alt="Abhishek Bhati"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="text-yellow-400 font-bold text-sm">Adv. Abhishek Bhati</div>
                  <div className="text-gray-500 text-xs">Founder, Lawctopus</div>
                </div>
              </div>
            </div>

            {/* Credential cards */}
            <div className="space-y-3">
              {credentialCards.map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-xl hover:border-yellow-500/20 hover:bg-yellow-500/5 transition-all duration-300"
                >
                  <div className="w-9 h-9 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={16} className="text-yellow-400" />
                  </div>
                  <span className="text-sm text-gray-300 leading-relaxed">{text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
