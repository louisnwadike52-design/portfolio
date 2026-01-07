'use client'

import { motion } from 'framer-motion'
import { experiences } from '@/lib/data'
import { Briefcase, MapPin, Calendar } from 'lucide-react'

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-slate-900 dark:text-white">
            Work Experience
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-12"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 pb-12 border-l-2 border-primary-600 dark:border-primary-400 last:pb-0"
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 top-0 w-4 h-4 bg-primary-600 dark:bg-primary-400 rounded-full transform -translate-x-[9px]"></div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                {/* Header */}
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    {exp.position}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-slate-600 dark:text-slate-400 mb-2">
                    <div className="flex items-center space-x-2">
                      <Briefcase className="w-4 h-4" />
                      <span className="font-semibold text-primary-600 dark:text-primary-400">
                        {exp.company}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <ul className="space-y-2 mb-4">
                  {exp.description.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start text-slate-700 dark:text-slate-300"
                    >
                      <span className="text-primary-600 dark:text-primary-400 mr-2 mt-1">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-primary-50 dark:bg-slate-700 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
