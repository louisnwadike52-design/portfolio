'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react'
import { personalInfo } from '@/lib/data'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <div className="space-y-3">
              <a
                href={`mailto:${personalInfo.email[0]}`}
                className="flex items-center space-x-2 hover:text-primary-400 transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span className="text-sm">{personalInfo.email[0]}</span>
              </a>
              <a
                href={`tel:${personalInfo.phone[0]}`}
                className="flex items-center space-x-2 hover:text-primary-400 transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span className="text-sm">{personalInfo.phone[0]}</span>
              </a>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span className="text-sm">{personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link href="#about" className="block hover:text-primary-400 transition-colors">
                About
              </Link>
              <Link href="#experience" className="block hover:text-primary-400 transition-colors">
                Experience
              </Link>
              <Link href="#projects" className="block hover:text-primary-400 transition-colors">
                Projects
              </Link>
              <Link href="/projects" className="block hover:text-primary-400 transition-colors">
                All Projects
              </Link>
              <Link href="#contact" className="block hover:text-primary-400 transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 rounded-lg hover:bg-primary-600 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              {personalInfo.github.map((githubUrl, index) => (
                <a
                  key={index}
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-slate-800 rounded-lg hover:bg-primary-600 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
          <p>&copy; {currentYear} {personalInfo.name}. All rights reserved.</p>
          <p className="mt-2">Built with Next.js, TypeScript, and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
