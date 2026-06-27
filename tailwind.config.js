/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E3A8A',
        accent: '#F59E0B',
        background: '#F8FAFC',
        dark: '#111827',
        success: '#10B981',
        secondary: '#6B7280',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'hero': ['64px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'hero-tablet': ['40px', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'hero-mobile': ['32px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'section': ['40px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #EFF6FF 0%, #F8FAFC 50%, #FFFBEB 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.6))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0,0,0,0.06)',
        'card-hover': '0 12px 40px rgba(0,0,0,0.12)',
        'glow': '0 0 40px rgba(30,58,138,0.15)',
        'glow-accent': '0 0 40px rgba(245,158,11,0.25)',
      },
    },
  },
  plugins: [],
}
