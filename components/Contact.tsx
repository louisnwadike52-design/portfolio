'use client'

import { motion } from 'framer-motion'
import { personalInfo } from '@/lib/data'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-800/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-slate-900 dark:text-white">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p className="text-center text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Contact Info Cards */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <a
                href={`mailto:${personalInfo.email[0]}`}
                className="flex items-start space-x-4 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="p-3 bg-primary-100 dark:bg-slate-700 rounded-lg group-hover:bg-primary-600 dark:group-hover:bg-primary-600 transition-colors">
                  <Mail className="w-6 h-6 text-primary-600 dark:text-primary-400 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">Email</h3>
                  <p className="text-slate-600 dark:text-slate-400">{personalInfo.email[0]}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">{personalInfo.email[1]}</p>
                </div>
              </a>

              <a
                href={`tel:${personalInfo.phone[0]}`}
                className="flex items-start space-x-4 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="p-3 bg-primary-100 dark:bg-slate-700 rounded-lg group-hover:bg-primary-600 dark:group-hover:bg-primary-600 transition-colors">
                  <Phone className="w-6 h-6 text-primary-600 dark:text-primary-400 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">Phone</h3>
                  <p className="text-slate-600 dark:text-slate-400">{personalInfo.phone[0]}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">{personalInfo.phone[1]}</p>
                </div>
              </a>

              <div className="flex items-start space-x-4 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
                <div className="p-3 bg-primary-100 dark:bg-slate-700 rounded-lg">
                  <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">Location</h3>
                  <p className="text-slate-600 dark:text-slate-400">{personalInfo.location}</p>
                </div>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg h-full flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
                  Let's Connect
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  Feel free to reach out through any of these platforms. I'm always excited to meet new people and discuss opportunities.
                </p>
                <div className="space-y-4">
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <span className="text-white font-bold">in</span>
                    </div>
                    <span className="font-medium">LinkedIn Profile</span>
                  </a>
                  {personalInfo.github.map((githubUrl, index) => (
                    <a
                      key={index}
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-slate-900 dark:bg-slate-700 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <GithubIcon />
                      </div>
                      <span className="font-medium">GitHub {index === 0 ? 'Primary' : 'Dev'}</span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <a
              href={`mailto:${personalInfo.email[0]}?subject=Portfolio Contact`}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
            >
              <Send className="w-5 h-5" />
              <span>Send Me a Message</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function GithubIcon() {
  return (
    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  )
}
