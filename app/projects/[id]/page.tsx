import { Metadata } from 'next'
import { projects } from '@/lib/data'
import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowLeft, Calendar, Briefcase, Award, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

interface PageProps {
  params: { id: string }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = projects.find(p => p.id === params.id)

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: `${project.title} - Louis Nwadike`,
    description: project.description,
    keywords: project.technologies,
    openGraph: {
      title: project.title,
      description: project.description,
      type: 'website',
    },
  }
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }))
}

export default function ProjectPage({ params }: PageProps) {
  const project = projects.find(p => p.id === params.id)

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            href="/projects"
            className="inline-flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Projects</span>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex items-start justify-between mb-4">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4">
              {project.title}
            </h1>
            <div className="flex space-x-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-slate-900 dark:bg-slate-700 text-white rounded-lg hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors"
                  aria-label="GitHub repository"
                >
                  <Github className="w-6 h-6" />
                </a>
              )}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                aria-label="Visit website"
              >
                <ExternalLink className="w-6 h-6" />
              </a>
            </div>
          </div>

          <p className="text-2xl text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-4 text-slate-600 dark:text-slate-400">
            <div className="flex items-center space-x-2">
              <Briefcase className="w-5 h-5" />
              <span className="font-medium">{project.role}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>{project.duration}</span>
            </div>
          </div>
        </motion.div>

        {/* Project Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <div className="relative h-96 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 flex items-center justify-center text-white text-9xl font-bold opacity-20">
              {project.title[0]}
            </div>
            {/* Placeholder for actual project screenshot */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-white text-sm">
                💡 Replace this placeholder with actual project screenshot: <code className="bg-black/30 px-2 py-1 rounded">{project.image}</code>
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Project */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg"
            >
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                About the Project
              </h2>
              <div className="prose prose-lg dark:prose-invert max-w-none">
                {project.longDescription.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-slate-700 dark:text-slate-300 mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>

            {/* Key Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg"
            >
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Key Achievements
              </h2>
              <ul className="space-y-4">
                {project.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-1" />
                    <span className="text-slate-700 dark:text-slate-300 text-lg">
                      {achievement}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Technologies */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-2 bg-primary-50 dark:bg-slate-700 text-primary-700 dark:text-primary-300 rounded-lg text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Project Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-slate-700 dark:to-slate-800 p-6 rounded-xl shadow-lg"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Project Details
              </h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Briefcase className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Role</div>
                    <div className="font-medium text-slate-900 dark:text-white">{project.role}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Calendar className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Duration</div>
                    <div className="font-medium text-slate-900 dark:text-white">{project.duration}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Award className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Status</div>
                    <div className="font-medium text-slate-900 dark:text-white">
                      {project.duration.includes('Present') ? 'Ongoing' : 'Completed'}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Quick Links
              </h3>
              <div className="space-y-3">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-primary-50 dark:hover:bg-slate-600 transition-colors group"
                >
                  <ExternalLink className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                  <span className="font-medium text-slate-900 dark:text-white">Live Site</span>
                </a>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-3 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-primary-50 dark:hover:bg-slate-600 transition-colors group"
                  >
                    <Github className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                    <span className="font-medium text-slate-900 dark:text-white">Source Code</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
