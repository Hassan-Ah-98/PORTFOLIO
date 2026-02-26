'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code, Database, Cpu } from 'lucide-react'

/**
 * About Me Section Component
 * 
 * Features:
 * - Scroll-triggered fade-in animation
 * - Icon-based feature highlights
 * - Responsive grid layout
 * 
 * Customization:
 * - Update the bio text in the main paragraph
 * - Modify the features array to change highlight cards
 * - Adjust colors and spacing for different layouts
 */

const features = [
  {
    icon: <Database size={32} />,
    title: 'Data Architecture',
    description: 'Building scalable data pipelines and analytics solutions with Hadoop and Spark',
  },
  {
    icon: <Code size={32} />,
    title: 'Full-Stack Development',
    description: 'Creating modern web applications with Python, Next.js, and cloud technologies',
  },
  {
    icon: <Cpu size={32} />,
    title: '3D Simulation',
    description: 'Developing immersive 3D experiences and AI-powered simulations',
  },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </motion.div>

          {/* Main Bio Content */}
          <motion.div variants={itemVariants} className="max-w-3xl mx-auto mb-16">
            <p className="text-lg text-gray-300 leading-relaxed text-center">
              I'm a passionate <span className="text-primary font-semibold">Data Engineer</span> at{' '}
              <span className="text-accent font-semibold">Tata Electronics</span>, where I focus on
              designing robust data architectures and building analytics solutions that drive business
              insights. With expertise spanning from big data technologies like Hadoop and Spark to
              modern full-stack development with Next.js and AWS, I bridge the gap between data
              engineering and application development.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed text-center mt-6">
              Beyond traditional data engineering, I'm exploring the intersection of AI and 3D
              simulation, creating innovative solutions that leverage NVIDIA Omniverse for realistic
              modeling and visualization. I'm driven by the challenge of transforming complex data
              into actionable insights and immersive experiences.
            </p>
          </motion.div>

          {/* Feature Cards Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass rounded-lg p-6 text-center hover:shadow-xl hover:shadow-primary/20 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
