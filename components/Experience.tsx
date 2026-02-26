'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

/**
 * Experience Section Component
 * 
 * Features:
 * - Vertical timeline layout
 * - Animated entrance on scroll
 * - Responsive design for mobile/desktop
 * 
 * Customization:
 * - Update experiences array to add/modify job entries
 * - Adjust timeline styling and colors
 * - Add more fields like achievements, technologies used, etc.
 */

const experiences = [
  {
    company: 'Tata Electronics',
    position: 'Data Engineer',
    location: 'India',
    period: 'Jan 2024 - Present',
    description: [
      'Architecting scalable data pipelines to process and analyze large-scale datasets',
      'Leading development of 3D AI Room modeling solutions coordinating AV and passive vendors',
      'Implementing advanced analytics solutions using Hadoop and Spark ecosystems',
      'Collaborating with cross-functional teams to deliver data-driven insights',
    ],
    technologies: ['Hadoop', 'Spark', 'Python', 'AWS', 'NVIDIA Omniverse', 'SQL'],
  },
  // Add more experiences here by duplicating the object above
  // Example:
  // {
  //   company: 'Previous Company',
  //   position: 'Junior Data Analyst',
  //   location: 'City, Country',
  //   period: 'Jan 2022 - Dec 2023',
  //   description: ['Achievement 1', 'Achievement 2'],
  //   technologies: ['Tech1', 'Tech2'],
  // },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line - Hidden on mobile, visible on larger screens */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary via-accent to-primary opacity-30" />

            {/* Experience Items */}
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative mb-12 last:mb-0"
              >
                <div className="flex flex-col md:flex-row items-center">
                  {/* Timeline Dot */}
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-slate-900 z-10" />

                  {/* Content Card */}
                  <div className={`w-full md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8 md:ml-auto'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="glass rounded-lg p-6 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
                    >
                      {/* Company & Position */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-primary mb-1">
                            {exp.position}
                          </h3>
                          <div className="flex items-center text-gray-300 mb-2">
                            <Briefcase size={16} className="mr-2" />
                            <span className="font-semibold">{exp.company}</span>
                          </div>
                        </div>
                      </div>

                      {/* Location & Period */}
                      <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-400">
                        <div className="flex items-center">
                          <MapPin size={16} className="mr-1" />
                          <span>{exp.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar size={16} className="mr-1" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <ul className="space-y-2 mb-4">
                        {exp.description.map((item, i) => (
                          <li key={i} className="text-gray-300 flex items-start">
                            <span className="text-primary mr-2">▹</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full border border-primary/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
