'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ExternalLink, Github } from 'lucide-react'

/**
 * Projects Section Component
 * 
 * Features:
 * - Interactive project cards with 3D tilt/hover effects
 * - Scroll-triggered stagger animations
 * - Responsive grid layout
 * - Technology tags for each project
 * 
 * Customization:
 * - Update projects array to add/modify project entries
 * - Change card hover effects in motion.div props
 * - Add project images by including image URLs
 * - Add demo/live links in the links object
 */

const projects = [
  {
    title: 'PDF Facts Analyzer',
    description:
      'A comprehensive full-stack application that extracts, analyzes, and visualizes data from PDF documents. Features intelligent text parsing, machine learning-based classification, and interactive data dashboards.',
    technologies: ['Python', 'Next.js', 'AWS Lambda', 'PostgreSQL', 'TailwindCSS', 'FastAPI'],
    features: [
      'AI-powered PDF text extraction and analysis',
      'Real-time data visualization dashboards',
      'Serverless architecture for scalability',
      'RESTful API with comprehensive documentation',
    ],
    links: {
      github: '#', // Replace with actual GitHub URL
      demo: '#', // Replace with actual demo URL
    },
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'AI Room 3D Simulation',
    description:
      'An immersive 3D room modeling and simulation platform built with NVIDIA Omniverse. Coordinates AV (Audio-Visual) and passive vendors to create realistic room environments for planning and visualization.',
    technologies: ['NVIDIA Omniverse', 'Python', 'USD', 'Machine Learning', 'Computer Vision'],
    features: [
      'Photorealistic 3D room rendering',
      'AI-driven vendor coordination system',
      'Real-time collaboration features',
      'Physics-based simulation engine',
    ],
    links: {
      github: '#', // Replace with actual GitHub URL
      demo: '#', // Replace with actual demo URL
    },
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Data Pipeline Orchestrator',
    description:
      'A robust ETL pipeline orchestration system for processing large-scale datasets. Built with Apache Spark and Hadoop, featuring automated data quality checks and monitoring dashboards.',
    technologies: ['Apache Spark', 'Hadoop', 'Python', 'Airflow', 'Kafka', 'Elasticsearch'],
    features: [
      'Distributed data processing at scale',
      'Automated data quality validation',
      'Real-time monitoring and alerts',
      'Configurable workflow scheduling',
    ],
    links: {
      github: '#', // Replace with actual GitHub URL
      demo: '#', // Replace with actual demo URL
    },
    gradient: 'from-green-500 to-emerald-500',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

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
      id="projects"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30"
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
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
            <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
              A showcase of my work spanning data engineering, full-stack development, and 3D simulation technologies
            </p>
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  rotateX: 5,
                  rotateY: 5,
                }}
                className="glass rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 perspective-1000"
              >
                {/* Project Card Header with Gradient */}
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />

                <div className="p-6">
                  {/* Project Title */}
                  <h3 className="text-2xl font-bold mb-3 text-white">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <p className="text-gray-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-300 mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, i) => (
                        <li key={i} className="text-sm text-gray-400 flex items-start">
                          <span className="text-primary mr-2 mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 text-xs bg-slate-700 text-gray-300 rounded hover:bg-primary hover:text-white transition-colors duration-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Links */}
                  <div className="flex gap-4">
                    <motion.a
                      href={project.links.github}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors text-sm font-medium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={16} />
                      Code
                    </motion.a>
                    <motion.a
                      href={project.links.demo}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${project.gradient} text-white rounded-lg transition-all text-sm font-medium`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} />
                      Demo
                    </motion.a>
                  </div>
                </div>

                {/* Animated Bottom Border on Hover */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`h-1 bg-gradient-to-r ${project.gradient} origin-left`}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
