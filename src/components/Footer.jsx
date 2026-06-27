import React from 'react'
import { motion } from 'framer-motion'
import { Instagram, Linkedin, Facebook, Mail, Phone, MapPin } from 'lucide-react'
import LawctopusLogo from './LawctopusLogo'

// ─── smooth scroll helper ───────────────────────────────────────────────────
function scrollTo(id) {
  if (!id) return
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// ─── link definitions ───────────────────────────────────────────────────────
const footerLinks = {
  'Quick Links': [
    { label: 'Home',           action: () => scrollTo('home') },
    { label: 'Curriculum',     action: () => scrollTo('curriculum') },
    { label: 'Why This Course',action: () => scrollTo('features') },
    { label: 'Reviews',        action: () => scrollTo('testimonials') },
    { label: 'Pricing',        action: () => scrollTo('pricing') },
    { label: 'FAQ',            action: () => scrollTo('faq') },
  ],
  'Resources': [
    { label: 'Blog',           href: 'https://www.lawctopus.com/',       ext: true },
    { label: 'Pricing',        action: () => scrollTo('pricing') },
    { label: 'Talent Network', href: 'https://www.lawctopus.com/',       ext: true },
    { label: 'Find a Lawyer',  href: 'https://www.lawctopus.com/',       ext: true },
  ],
  'Legal': [
    { label: 'Privacy Policy', href: 'https://www.lawctopus.com/privacy-policy/', ext: true },
    { label: 'Terms & Conditions', href: 'https://www.lawctopus.com/terms-conditions/', ext: true },
    { label: 'Refund Policy',  action: () => scrollTo('faq') },
  ],
}

const socials = [
  { icon: Facebook,  href: 'https://www.facebook.com/lawctopus',                    label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/lawctopus.official',          label: 'Instagram' },
  { icon: Linkedin,  href: 'https://www.linkedin.com/company/lawctopus',            label: 'LinkedIn' },
]

// ─── single link item ────────────────────────────────────────────────────────
function FooterLink({ link }) {
  const cls = "text-xs text-gray-500 hover:text-yellow-400 transition-colors duration-200 text-left"

  if (link.href) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {link.label}
      </a>
    )
  }
  return (
    <button onClick={link.action} className={cls}>
      {link.label}
    </button>
  )
}

// ─── component ──────────────────────────────────────────────────────────────
export default function Footer() {
  return (
    <footer className="bg-[#050914] text-white border-t border-white/5">

      {/* ── Main grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <LawctopusLogo dark={false} size="md" />

            <p className="mt-4 text-sm text-gray-500 leading-relaxed max-w-xs">
              India's largest legal career platform. We help law students and lawyers build skills, find opportunities, and grow their careers through expert-led programs.
            </p>

            {/* Contact details */}
            <div className="mt-5 space-y-2.5">
              <a
                href="tel:+918334961769"
                className="flex items-center gap-2 text-xs text-gray-500 hover:text-yellow-400 transition-colors"
              >
                <Phone size={13} className="text-yellow-500 flex-shrink-0" />
                +91 83349 61769
              </a>
              <a
                href="mailto:dev.thakkar@lawctopus.com"
                className="flex items-center gap-2 text-xs text-gray-500 hover:text-yellow-400 transition-colors"
              >
                <Mail size={13} className="text-yellow-500 flex-shrink-0" />
                dev.thakkar@lawctopus.com
              </a>
              <div className="flex items-start gap-2 text-xs text-gray-500">
                <MapPin size={13} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                <span>2nd Floor, Seat No. 17, SCO 339-340,<br />Sector 35B, Chandigarh – 160022</span>
              </div>
            </div>

            {/* Social icons */}
            <div className="mt-5 flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 bg-white/5 hover:bg-yellow-500/20 border border-white/10 hover:border-yellow-500/40 rounded-xl flex items-center justify-center text-gray-400 hover:text-yellow-400 transition-all duration-200"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-black text-white uppercase tracking-widest mb-5">
                {section}
              </h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Enroll CTA strip ── */}
      <div className="border-t border-white/5 bg-yellow-500/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-bold text-sm">Ready to start your legal freelancing journey?</p>
            <p className="text-gray-500 text-xs">Join 5,000+ students already enrolled.</p>
          </div>
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href="https://www.lawctopus.com/expert-level-mastering-contract-drafting-freelancing/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 bg-yellow-500 text-black font-black px-6 py-3 rounded-xl text-sm hover:bg-yellow-400 transition-colors"
          >
            Enroll Now →
          </motion.a>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <span>© {new Date().getFullYear()} Lawctopus Law School. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <a
              href="https://www.lawctopus.com/terms-conditions/"
              target="_blank" rel="noopener noreferrer"
              className="hover:text-yellow-400 transition-colors"
            >
              Terms & Conditions
            </a>
            <a
              href="https://www.lawctopus.com/privacy-policy/"
              target="_blank" rel="noopener noreferrer"
              className="hover:text-yellow-400 transition-colors"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
