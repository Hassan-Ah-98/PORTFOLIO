'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'

/**
 * Hero Section Component
 * 
 * Features:
 * - Full-screen hero section with animated text
 * - Interactive 3D sphere (CSS-based for compatibility)
 * - Fade-in and slide-up animations
 * - Scroll indicator at bottom
 * 
 * Customization:
 * - Update text content in the main heading and subheading
 * - Modify 3D element styling in the AnimatedGradientSphere component
 * - Adjust animation timings in motion.div variants
 * 
 * Note: Using CSS-based 3D animation for better compatibility and performance
 */

// CSS-based Animated Sphere Component (lightweight alternative to Three.js)
function AnimatedGradientSphere() {
  return (
    <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center">
      {/* Animated Gradient Sphere */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96"
      >
        {/* Main Sphere */}
        <div className="absolute  inset-0 rounded-full bg-gradient-to-br from-primary via-accent to-primary opacity-80 blur-xl animate-pulse" />
        
        {/* Inner Sphere with stronger glow */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-accent via-primary to-accent opacity-60 blur-2xl" />
        
        {/* Core Sphere */}
        <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary to-accent shadow-2xl shadow-primary/50" />
      </motion.div>

      {/* Orbiting particles */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0"
      >
        <div className="absolute top-1/4 left-1/2 w-3 h-3 bg-primary rounded-full blur-sm" />
        <div className="absolute bottom-1/4 right-1/2 w-2 h-2 bg-accent rounded-full blur-sm" />
      </motion.div>

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0"
      >
        <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-primary rounded-full blur-sm" />
        <div className="absolute bottom-1/2 left-1/4 w-3 h-3 bg-accent rounded-full blur-sm" />
      </motion.div>

      {/* Background glow effect */}
      <div className="absolute inset-0 -z-10 blur-3xl opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" />
      </div>
    </div>
  )
}

export default function Hero() {
  // Animation variants for staggered text appearance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 opacity-80" />
      
      {/* Animated background particles/grid effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            {/* Greeting */}
            <motion.p
              variants={itemVariants}
              className="text-primary text-lg sm:text-xl font-medium mb-4"
            >
              Hi, I'm
            </motion.p>

            {/* Main Heading - Name */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
            >
              <span className="gradient-text">Md Aunullah Hassan</span>
            </motion.h1>

            {/* Subheading - Title/Role */}
            <motion.h2
              variants={itemVariants}
              className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-300 mb-6"
            >
              Data Engineer
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-gray-400 mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Specializing in data architecture, analytics, and full-stack development.
              Building scalable data solutions and immersive 3D experiences.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-dark transition-colors shadow-lg hover:shadow-primary/50"
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-white transition-colors"
              >
                Get In Touch
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column: 3D Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* CSS-based Animated Sphere */}
            <AnimatedGradientSphere />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center text-gray-400 hover:text-primary transition-colors"
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <ChevronDown size={24} />
        </motion.a>
      </motion.div>
    </section>
  )
}
