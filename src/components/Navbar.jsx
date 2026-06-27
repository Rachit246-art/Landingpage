import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import LawctopusLogo from './LawctopusLogo'

const navLinks = [
  { label: 'Home',           id: 'home' },
  { label: 'Curriculum',     id: 'curriculum' },
  { label: 'Why This Course',id: 'features' },
  { label: 'Reviews',        id: 'testimonials' },
  { label: 'Pricing',        id: 'pricing' },
  { label: 'FAQ',            id: 'faq' },
]

function smoothScroll(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive]       = useState('home')

  // ── scroll detection ──────────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)

      // highlight active section
      const ids = navLinks.map(l => l.id)
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(ids[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (id) => {
    setMobileOpen(false)
    smoothScroll(id)
  }

  return (
    <>
      {/* ── Desktop / Tablet Navbar ─────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0a0f2e]/95 backdrop-blur-xl border-b border-white/10 shadow-lg py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">

            {/* Logo */}
            <LawctopusLogo dark={false} size="md" />

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => handleClick(link.id)}
                  className={`text-sm font-medium relative group transition-colors duration-200 pb-0.5 ${
                    active === link.id ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-400'
                  }`}
                >
                  {link.label}
                  {/* underline indicator */}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-yellow-400 rounded-full transition-all duration-300 ${
                    active === link.id ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </button>
              ))}
            </div>

            {/* Right: phone + CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+918334961769"
                aria-label="Call us"
                className="w-9 h-9 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-yellow-400 hover:text-yellow-400 transition-all"
              >
                <Phone size={15} />
              </a>
              <motion.button
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleClick('pricing')}
                className="bg-yellow-500 text-black font-black px-6 py-2.5 rounded-xl text-sm hover:bg-yellow-400 transition-all duration-300"
              >
                Enroll Now →
              </motion.button>
            </div>

            {/* Mobile toggle */}
            <button
              className="lg:hidden p-2 rounded-xl text-white hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen(v => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile Drawer ───────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[64px] left-0 right-0 z-40 bg-[#0a0f2e]/98 backdrop-blur-2xl border-b border-white/10 shadow-2xl px-4 py-5"
          >
            <div className="flex flex-col gap-1 max-w-sm mx-auto">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => handleClick(link.id)}
                  className={`text-left text-base font-semibold px-4 py-3 rounded-xl transition-all duration-200 ${
                    active === link.id
                      ? 'bg-yellow-500/10 text-yellow-400'
                      : 'text-gray-300 hover:bg-white/5 hover:text-yellow-400'
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}

              {/* Mobile enroll CTA */}
              <motion.button
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.04 }}
                onClick={() => handleClick('pricing')}
                className="mt-3 w-full bg-yellow-500 text-black font-black py-3.5 rounded-xl text-base text-center hover:bg-yellow-400 transition-colors"
              >
                Enroll Now →
              </motion.button>

              {/* Phone link */}
              <a
                href="tel:+918334961769"
                className="mt-2 flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-white transition-colors py-2"
              >
                <Phone size={14} />
                +91 83349 61769
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
