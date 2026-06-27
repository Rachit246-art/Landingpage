import React from 'react'

/**
 * Lawctopus Logo — exact recreation of the official mark.
 *
 * Props:
 *  dark  — false (default) = white text on dark bg
 *          true             = dark text on light bg
 *  size  — 'sm' | 'md' (default) | 'lg'
 */
export default function LawctopusLogo({ dark = false, size = 'md', className = '' }) {
  const cfg = {
    sm: { w: 26, h: 26, text: 'text-xl',   sub: 'text-[8px]',  ml: 'ml-6' },
    md: { w: 34, h: 34, text: 'text-2xl',  sub: 'text-[9px]',  ml: 'ml-8' },
    lg: { w: 44, h: 44, text: 'text-3xl',  sub: 'text-[11px]', ml: 'ml-10' },
  }[size] || { w: 34, h: 34, text: 'text-2xl', sub: 'text-[9px]', ml: 'ml-8' }

  const textColor = dark ? '#2d2d2d'              : '#ffffff'
  const subColor  = dark ? 'rgba(107,114,128,1)'  : 'rgba(255,255,255,0.45)'

  function handleClick(e) {
    e.preventDefault()
    const el = document.getElementById('home')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <a
      href="#home"
      onClick={handleClick}
      className={`flex flex-col items-start group select-none focus:outline-none ${className}`}
      aria-label="Lawctopus — The Home of Legal Careers"
    >
      {/* Row 1: icon + "awctopus" */}
      <div className="flex items-center leading-none gap-[3px]">

        {/* ─── SVG symbol ────────────────────────────────────────────────
            Recreation of the Lawctopus "L" mark:
            • Thick diagonal beam (~38° tilt) — the balance scale arm
            • Center pivot circle
            • Short vertical post + horizontal base at lower-left
            All in amber #F59E0B
        ─────────────────────────────────────────────────────────────── */}
        <svg
          width={cfg.w}
          height={cfg.h}
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{ marginTop: '-2px' }}
          aria-hidden="true"
        >
          {/* Diagonal beam */}
          <rect
            x="5" y="10"
            width="36" height="7"
            rx="3.5"
            fill="#F59E0B"
            transform="rotate(-38 22 22)"
          />
          {/* Pivot knob */}
          <circle cx="22" cy="22" r="3.5" fill="#F59E0B" />
          {/* Vertical post */}
          <rect x="9"  y="28" width="5"  height="11" rx="2.5" fill="#F59E0B" />
          {/* Base bar */}
          <rect x="4"  y="37" width="15" height="4"  rx="2"   fill="#F59E0B" />
        </svg>

        {/* "awctopus" — the SVG IS the "L" */}
        <span
          style={{ color: textColor }}
          className={`${cfg.text} font-black tracking-tight leading-none`}
        >
          awctopus
        </span>
      </div>

      {/* Row 2: tagline */}
      <span
        style={{ color: subColor }}
        className={`${cfg.sub} font-semibold tracking-widest uppercase ${cfg.ml} mt-0.5 leading-none`}
      >
        The Home of Legal Careers
      </span>
    </a>
  )
}
