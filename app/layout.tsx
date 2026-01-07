import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Louis Nwadike - Senior Full-Stack Software Engineer',
  description: 'Results-driven Senior Full-stack Software Engineer/Technical Lead with 8+ years of experience in Typescript, Next.js, Node.js, and modern web technologies. Expert in system architecture, microservices, and delivering scalable solutions.',
  keywords: ['Louis Nwadike', 'Full-Stack Developer', 'Software Engineer', 'Technical Lead', 'Next.js', 'TypeScript', 'Node.js', 'React', 'Web3', 'FinTech'],
  authors: [{ name: 'Louis Nwadike' }],
  creator: 'Louis Nwadike',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://louisnwadike.com',
    title: 'Louis Nwadike - Senior Full-Stack Software Engineer',
    description: 'Senior Full-stack Software Engineer with 8+ years of experience in building scalable web applications and microservices',
    siteName: 'Louis Nwadike Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Louis Nwadike - Senior Full-Stack Software Engineer',
    description: 'Results-driven Senior Full-stack Software Engineer with 8+ years of experience',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-token',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
