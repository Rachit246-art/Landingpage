import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import TrustSection from '../components/TrustSection'
import Features from '../components/Features'
import Curriculum from '../components/Curriculum'
import Instructor from '../components/Instructor'
import Testimonials from '../components/Testimonials'
import Pricing from '../components/Pricing'
import FAQ from '../components/FAQ'
import FinalCTA from '../components/FinalCTA'
import Footer from '../components/Footer'
import BackToTop from '../components/BackToTop'
import WhatsAppButton from '../components/WhatsAppButton'
import StickyEnroll from '../components/StickyEnroll'
import ScrollProgress from '../components/ScrollProgress'

export default function LandingPage() {
  return (
    <div className="min-h-screen font-inter" style={{ background: '#080d28' }}>
      <ScrollProgress />
      <Navbar />
      <main>
        {/* id="home" is set inside Hero */}
        <Hero />
        <TrustSection />
        {/* id="features" is set inside Features */}
        <Features />
        {/* id="curriculum" is set inside Curriculum */}
        <Curriculum />
        <Instructor />
        {/* id="testimonials" is set inside Testimonials */}
        <Testimonials />
        {/* id="pricing" is set inside Pricing */}
        <Pricing />
        {/* id="faq" is set inside FAQ */}
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
      <StickyEnroll />
    </div>
  )
}
