'use client'

import { motion } from 'framer-motion'
import { personalInfo, skills } from '@/lib/data'
import { Code2, Database, Cloud, Brain, Wrench, Monitor } from 'lucide-react'

const skillIcons: { [key: string]: React.ReactNode } = {
  'Frontend Development': <Code2 className="w-8 h-8" />,
  'Backend Development': <Database className="w-8 h-8" />,
  'Cloud & DevOps': <Cloud className="w-8 h-8" />,
  'AI & ML': <Brain className="w-8 h-8" />,
  'Tools & Platforms': <Wrench className="w-8 h-8" />,
}

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-800/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-slate-900 dark:text-white">
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-12"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                Professional Summary
              </h3>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                {personalInfo.summary}
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                Contact Information
              </h3>
              <div className="space-y-2 text-slate-700 dark:text-slate-300">
                <p>
                  <span className="font-semibold">Email:</span>{' '}
                  <a href={`mailto:${personalInfo.email[0]}`} className="text-primary-600 dark:text-primary-400 hover:underline">
                    {personalInfo.email[0]}
                  </a>
                </p>
                <p>
                  <span className="font-semibold">Phone:</span>{' '}
                  <a href={`tel:${personalInfo.phone[0]}`} className="text-primary-600 dark:text-primary-400 hover:underline">
                    {personalInfo.phone[0]}
                  </a>
                </p>
                <p>
                  <span className="font-semibold">Location:</span> {personalInfo.location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">8+</div>
              <div className="text-slate-700 dark:text-slate-300">Years Experience</div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">15+</div>
              <div className="text-slate-700 dark:text-slate-300">Projects Completed</div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">6</div>
              <div className="text-slate-700 dark:text-slate-300">Companies</div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">MSc</div>
              <div className="text-slate-700 dark:text-slate-300">AI Degree</div>
            </div>
          </motion.div>
        </div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-3xl font-bold text-center mb-8 text-slate-900 dark:text-white">
            Technical Skills
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skillGroup, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="text-primary-600 dark:text-primary-400">
                    {skillIcons[skillGroup.category] || <Wrench className="w-8 h-8" />}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                    {skillGroup.category}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
