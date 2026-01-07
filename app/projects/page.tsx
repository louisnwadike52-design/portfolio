import { Metadata } from 'next'
import { projects } from '@/lib/data'
import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowLeft, Calendar, Briefcase } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Projects - Louis Nwadike',
  description: 'Explore my portfolio of full-stack development projects, showcasing expertise in Next.js, Node.js, React, Web3, and modern web technologies.',
  keywords: ['projects', 'portfolio', 'web development', 'full-stack', 'Next.js', 'React'],
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4">
            All Projects
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl">
            A comprehensive collection of my work, demonstrating expertise in full-stack development,
            system architecture, and innovative problem-solving across various domains.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              {/* Project Image */}
              <Link
                href={`/projects/${project.id}`}
                className="block relative h-56 bg-gradient-to-br from-primary-400 to-primary-600 overflow-hidden"
              >
                <div className="absolute inset-0 flex items-center justify-center text-white text-7xl font-bold opacity-20">
                  {project.title[0]}
                </div>
                {project.featured && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-yellow-400 text-yellow-900 rounded-full text-sm font-bold">
                    Featured
                  </div>
                )}
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-white font-semibold">View Details</span>
                </div>
              </Link>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-700 dark:text-slate-300 mb-4 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400 mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
                  <div className="flex items-center space-x-1">
                    <Briefcase className="w-4 h-4" />
                    <span className="font-medium">{project.role}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{project.duration}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 6).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs font-medium">
                      +{project.technologies.length - 6}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <Link
                    href={`/projects/${project.id}`}
                    className="text-primary-600 dark:text-primary-400 hover:underline font-medium"
                  >
                    Learn More →
                  </Link>
                  <div className="flex space-x-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                        aria-label="GitHub repository"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                      aria-label="Visit website"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-primary-50 dark:bg-slate-800 p-8 rounded-xl text-center">
            <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              {projects.length}
            </div>
            <div className="text-slate-700 dark:text-slate-300">Total Projects</div>
          </div>
          <div className="bg-primary-50 dark:bg-slate-800 p-8 rounded-xl text-center">
            <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              {projects.filter(p => p.featured).length}
            </div>
            <div className="text-slate-700 dark:text-slate-300">Featured Projects</div>
          </div>
          <div className="bg-primary-50 dark:bg-slate-800 p-8 rounded-xl text-center">
            <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              {Array.from(new Set(projects.flatMap(p => p.technologies))).length}
            </div>
            <div className="text-slate-700 dark:text-slate-300">Technologies Used</div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
