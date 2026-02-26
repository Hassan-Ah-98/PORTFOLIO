'use client'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'

/**
 * Main Portfolio Page Component
 * 
 * This is the single-page scrollable portfolio layout.
 * All sections are rendered in sequence with smooth scroll navigation.
 * 
 * The page uses:
 * - Framer Motion for scroll-based animations
 * - React Three Fiber for 3D elements in the Hero section
 * - Tailwind CSS for responsive, mobile-first styling
 */
export default function Home() {
  return (
    <main className="relative">
      {/* Sticky Navigation Bar - Always visible at top */}
      <Navbar />
      
      {/* Main Content Sections - Each section is full viewport height or auto */}
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </main>
  )
}
