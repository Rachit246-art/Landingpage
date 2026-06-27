import React from 'react'
import logoImage from '../assets/logo.png'

/**
 * Lawctopus Logo
 *
 * Props:
 *  dark  — false (default) = white text on dark bg
 *          true             = dark text on light bg
 *  size  — 'sm' | 'md' (default) | 'lg'
 */
export default function LawctopusLogo({ dark = false, size = 'md', className = '' }) {
  const cfg = {
    sm: 'h-12',
    md: 'h-16',
    lg: 'h-24',
  }[size] || 'h-16'

  function handleClick(e) {
    e.preventDefault()
    const el = document.getElementById('home')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <a
      href="#home"
      onClick={handleClick}
      className={`flex items-center group select-none focus:outline-none ${className}`}
      aria-label="Lawctopus — The Home of Legal Careers"
    >
      <img
        src={logoImage}
        alt="Lawctopus Logo"
        className={`${cfg} w-auto transition-transform duration-300 group-hover:scale-105 object-contain`}
      />
    </a>
  )
}
