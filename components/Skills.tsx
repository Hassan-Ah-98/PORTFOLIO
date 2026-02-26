'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

/**
 * Skills Section Component
 * 
 * Features:
 * - Categorized skill display with animated badges
 * - Scroll-triggered stagger animations
 * - Responsive grid layout
 * - Progress bar visual representation
 * 
 * Customization:
 * - Update skillCategories array to add/modify skills
 * - Change colors, sizes, or layout of skill items
 * - Add proficiency levels by uncommenting the progress bar code
 */

const skillCategories = [
  {
    category: 'Data & ML',
    color: 'from-primary to-primary-dark',
    skills: [
      { name: 'Hadoop', level: 90 },
      { name: 'Apache Spark', level: 85 },
      { name: 'Random Forest', level: 80 },
      { name: 'XGBoost', level: 80 },
      { name: 'Data Analytics', level: 90 },
      { name: 'ETL Pipelines', level: 85 },
    ],
  },
  {
    category: 'Full-Stack Development',
    color: 'from-accent to-accent-dark',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'Next.js', level: 85 },
      { name: 'React', level: 85 },
      { name: 'TypeScript', level: 80 },
      { name: 'AWS', level: 75 },
      { name: 'Node.js', level: 80 },
    ],
  },
  {
    category: 'Simulation & 3D',
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'NVIDIA Omniverse', level: 75 },
      { name: 'Three.js', level: 70 },
      { name: '3D Modeling', level: 70 },
      { name: 'AI Integration', level: 80 },
    ],
  },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const categoryVariants = {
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

  const skillVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section
      id="skills"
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
          <motion.div variants={categoryVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              My <span className="gradient-text">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
            <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
              A diverse toolkit spanning data engineering, full-stack development, and cutting-edge 3D simulation technologies
            </p>
          </motion.div>

          {/* Skills Categories Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                variants={categoryVariants}
                className="glass rounded-xl p-6 hover:shadow-xl transition-shadow duration-300"
              >
                {/* Category Header */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{category.category}</h3>
                  <div className={`w-16 h-1 bg-gradient-to-r ${category.color} rounded-full`} />
                </div>

                {/* Skills List */}
                <motion.div
                  variants={containerVariants}
                  className="space-y-4"
                >
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      variants={skillVariants}
                      whileHover={{ x: 5 }}
                      className="group"
                    >
                      {/* Skill Name and Level */}
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-medium group-hover:text-primary transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-sm text-gray-500">{skill.level}%</span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ duration: 1, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Alternative Badge-Style Display (Optional) */}
          <motion.div
            variants={categoryVariants}
            className="mt-16 text-center"
          >
            <h3 className="text-2xl font-semibold mb-8 text-gray-300">Additional Technologies</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {['PostgreSQL', 'MongoDB', 'Docker', 'Git', 'REST APIs', 'GraphQL', 'TensorFlow', 'Pandas'].map(
                (tech, index) => (
                  <motion.span
                    key={index}
                    variants={skillVariants}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="px-4 py-2 bg-slate-700 text-gray-300 rounded-full text-sm font-medium hover:bg-primary hover:text-white transition-all duration-300 cursor-default"
                  >
                    {tech}
                  </motion.span>
                )
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
