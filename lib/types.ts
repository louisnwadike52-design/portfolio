export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  image: string
  technologies: string[]
  link: string
  github?: string
  featured: boolean
  role: string
  duration: string
  achievements: string[]
}

export interface Experience {
  id: string
  company: string
  position: string
  location: string
  duration: string
  description: string[]
  technologies: string[]
}

export interface Education {
  id: string
  degree: string
  institution: string
  duration: string
}

export interface Award {
  id: string
  title: string
  year: string
  issuer: string
}

export interface Skill {
  category: string
  skills: string[]
}
