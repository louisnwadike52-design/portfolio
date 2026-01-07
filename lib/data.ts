import { Project, Experience, Education, Award, Skill } from './types'

export const personalInfo = {
  name: 'Engr. Louis Nwadike',
  title: 'Senior Full-Stack Software Engineer / Technical Lead',
  email: ['Louisnwadike560@gmail.com', 'Luisvelawrence@gmail.com', 'villetrex@gmail.com'],
  phone: ['+447454235934', '+447386756436'],
  location: '39 Hameway Street, London, United Kingdom. E6 6HP.',
  linkedin: 'https://www.linkedin.com/in/luislawrence/',
  github: ['https://github.com/Louis-lazersync', 'https://github.com/Louis-nwadike-dev'],
  summary: `I'm a results-driven Senior Full-stack Software Engineer/Technical Lead with over 8 years of hands-on experience designing, developing, and optimizing complex software solutions. Adept at leading cross-functional teams, I have a proven track record of delivering high-quality products on time and within budget. Expertise lies in Typescript and full-stack development, system architecture, and innovative problem-solving. Passionate about staying at the forefront of technology trends, I bring a blend of technical proficiency and strategic thinking to drive impactful outcomes.`,
}

export const projects: Project[] = [
  {
    id: 'steelo',
    title: 'Steez',
    description: 'Decentralized video content platform with livestreaming, messaging, and crypto tipping',
    longDescription: `Designed and developed an efficient low-latency Node.js backend based on Express.js and Next.js API routes, providing REST APIs and real-time services via Socket.IO. This powerful platform allows decentralized posting of videos, livestreaming, secure messaging, and crypto tipping with scalable, low-latency performance.

Key Features:
- Developed powerful video processing pipelines through FFmpeg
- Added support for Mux livestream and on-demand content delivery
- MinIO object storage and IPFS decentralized content distribution
- Used for feeds, livestreams, user postings, and live dynamic creator profiles
- PostgreSQL database API with Prisma ORM for optimal query performance
- Redis caching for hot feeds and real-time interactions
- Implemented Twilio for SMS/OTP authentication, live chat, and push notifications
- Infrastructure built with Next.js serverless functions and Docker containers
- GitHub Actions CI/CD for automated deployments
- Web3-enabled Node.js microservice backend with Solidity Smart Contracts
- ERC-721 Creative NFTs and Safe (Gnosis Safe) Multisig wallets
- Web3Auth crypto-onboarding
- Dockerized, running in Kubernetes with automated CI/CD pipelines`,
    image: '/images/steelo-placeholder.jpg',
    technologies: ['Next.js', 'Node.js', 'Express.js', 'Socket.IO', 'PostgreSQL', 'Redis', 'Prisma', 'FFmpeg', 'Mux', 'MinIO', 'IPFS', 'Twilio', 'Web3', 'Solidity', 'Docker', 'Kubernetes', 'GitHub Actions'],
    link: 'https://www.steelo.io/',
    featured: true,
    role: 'Senior Software Engineer',
    duration: 'Feb 2025 - Present',
    achievements: [
      'Built low-latency real-time video platform serving millions of users',
      'Implemented Web3 functionality with NFTs and multisig wallets',
      'Scaled infrastructure to handle high-throughput video processing',
      'Reduced video processing time by 60% through FFmpeg optimization',
    ],
  },
  {
    id: 'juicy-odds',
    title: 'Juicy Odds',
    description: 'Low-latency sports gaming platform with AI integration and real-time features',
    longDescription: `Designed, developed and scaled-out applications of backend services created in Node.js/Express and Next.js with a GraphQL API. Architected clean microservices and serverless functions to facilitate low-latency sports gaming experiences.

Key Features:
- Developed highly scalable RESTful and GraphQL APIs using Prisma ORM with PostgreSQL
- Implemented Firebase for complex game states and user interactions
- Real-time sync, authentication, and push notifications
- Containerized Node.js services on GCP Cloud Run
- Firebase Cloud Functions for serverless operations
- Bitbucket Pipelines automating build, test, and deployment
- Deployments to GKE, Cloud Run, and Firebase Hosting
- Modern React/Next.js client with Material UI and Tailwind CSS
- State management with Zustand, Redux, and React Query
- OpenAI integration for interactive AI functionality in real-time gaming`,
    image: '/images/juicyodds-placeholder.jpg',
    technologies: ['Next.js', 'Node.js', 'Express', 'GraphQL', 'PostgreSQL', 'Prisma', 'Firebase', 'GCP', 'Cloud Run', 'GKE', 'Material UI', 'Tailwind CSS', 'Zustand', 'Redux', 'React Query', 'OpenAI'],
    link: 'https://juicyodds.co.za/',
    featured: true,
    role: 'Technical Lead / Software Architect',
    duration: 'Mar 2023 - Jan 2025',
    achievements: [
      'Architected microservices infrastructure reducing deployment time by 40%',
      'Implemented real-time gaming features with sub-100ms latency',
      'Integrated AI features enhancing user engagement by 50%',
      'Scaled platform to handle 10x traffic during major sporting events',
    ],
  },
  {
    id: 'lazersync',
    title: 'Lazervault',
    description: 'AI-powered financial assistant with voice and chat interfaces',
    longDescription: `Led the design and implementation of real-time voice and chat-based agentic AI solutions for Lazervault (AI-powered financial assistant). Built full-scale web/mobile apps allowing users to manage their accounts, plots, get odds and perform safe financial transactions using natural language.

Key Features:
- Node.js (TypeScript) backend with LiveKit for real-time voice
- OpenAI STT/TTS integration for voice interactions
- Next.js with React for full-scale web/mobile applications
- Retrieval-Augmented Generation (RAG) pipelines with ChromaDB
- Fine-tuned LLaMA models for intelligent responses
- GraphQL APIs for high-volume FinTech consumers
- Azure Kubernetes Service (AKS) and Docker for orchestration
- Firebase, Cloud Functions, and cron jobs
- AWS SQS/SNS and API Gateway for event-based processing
- Internationalized frontend with Material UI and Tailwind CSS
- Strapi CMS for dynamic content and multi-language support
- GitHub Actions CI/CD for automated deployments`,
    image: '/images/lazersync-placeholder.jpg',
    technologies: ['Next.js', 'Node.js', 'TypeScript', 'LiveKit', 'OpenAI', 'ChromaDB', 'LLaMA', 'GraphQL', 'Azure', 'AKS', 'Docker', 'Firebase', 'AWS SQS', 'AWS SNS', 'Material UI', 'Tailwind CSS', 'Strapi'],
    link: 'https://lazersync.com',
    featured: true,
    role: 'Senior Software Engineer',
    duration: 'Dec 2022 - Mar 2023',
    achievements: [
      'Built RAG pipeline improving response accuracy by 45%',
      'Implemented real-time voice AI with 99.9% uptime',
      'Reduced transaction processing time by 70%',
      'Scaled to serve thousands of concurrent financial transactions',
    ],
  },
  {
    id: 'kingmakers',
    title: 'Kingmakers Supersports',
    description: 'Multi-region sports betting and gaming platform',
    longDescription: `Designed and developed high-performance Node.js backend microservice using TypeScript. Created a multi-region sports betting and gaming system with real-time game odds, safe betting, and user account control.

Key Features:
- TypeScript Node.js backend with RESTful and GraphQL APIs
- Terraform infrastructure as code for automated deployments
- Dockerized deployments with independent environments
- CI/CD pipelines running on GitHub Actions
- Express, Prisma ORM (PostgreSQL), and Firebase integration
- Firebase for authentication and real-time notifications
- Google Cloud Storage for media and betting assets
- Scaled on GKE (Google Kubernetes Engine)
- Cloud Run, Cloud SQL, App Engine deployment
- IAM for secure access control and identity management
- Cross-platform Flutter apps
- Next.js frontends with GraphQL communication
- Material UI/Tailwind CSS with rich UI
- React Query, Zustand, and Redux for state management`,
    image: '/images/kingmakers-placeholder.jpg',
    technologies: ['Next.js', 'Node.js', 'TypeScript', 'GraphQL', 'PostgreSQL', 'Prisma', 'Firebase', 'GCP', 'GKE', 'Cloud Run', 'Terraform', 'Docker', 'Flutter', 'Material UI', 'Tailwind CSS', 'React Query'],
    link: 'https://superpicks.com',
    featured: false,
    role: 'Senior Frontend Engineer',
    duration: 'Feb 2022 - Nov 2022',
    achievements: [
      'Built multi-region infrastructure reducing latency by 65%',
      'Implemented automated deployment pipeline cutting release time by 50%',
      'Scaled platform across multiple geographic regions',
    ],
  },
  {
    id: 'layer0',
    title: 'Layer0',
    description: 'Optimization frameworks and server/client-side applications',
    longDescription: `Developed optimization frameworks using NodeJS, Chrio, TypeScript, MongoDB, and ReactJS/React-Native. Created server/client-side applications using NextJS and Strapi CMS while monitoring entire software lifecycles to meet project specifications and deadlines.

Key Responsibilities:
- Developed performance optimization frameworks
- Built server-side rendered applications with Next.js
- Integrated Strapi CMS for content management
- Worked with cross-functional teams on project requirements`,
    image: '/images/layer0-placeholder.jpg',
    technologies: ['Next.js', 'Node.js', 'TypeScript', 'MongoDB', 'React', 'React Native', 'Strapi'],
    link: 'https://layer0.com',
    featured: false,
    role: 'Senior Solutions Engineer',
    duration: 'Aug 2020 - Jan 2022',
    achievements: [
      'Improved application performance by 60%',
      'Delivered projects on time and within budget',
    ],
  },
  {
    id: 'vuvaa',
    title: 'Vuvaa',
    description: 'Fintech payment gateway with comprehensive financial services',
    longDescription: `Built Vuvaa application, a comprehensive Fintech payment gateway. Developed full-stack application in Next.js, GraphQL, React Native, with microservices architecture.

Key Features:
- Next.js frontend with GraphQL API
- React Native mobile applications
- PusherJS for websockets real-time communication
- Twilio integration for messaging services
- Node.js and Laravel microservices
- Browser streams API for video/audio calls
- Pusher JS/Peer JS for peer-to-peer synchronization
- Twilio for real-time video/audio streams
- MailGun service for email communications
- Complete insurance service built from ground up`,
    image: '/images/vuvaa-placeholder.jpg',
    technologies: ['Next.js', 'GraphQL', 'React Native', 'Node.js', 'Laravel', 'PusherJS', 'Twilio', 'PeerJS', 'MailGun'],
    link: 'https://www.vuvaa.com/',
    featured: true,
    role: 'Senior Full-Stack Engineer',
    duration: 'Mar 2017 - Jul 2020',
    achievements: [
      'Built complete payment gateway processing millions in transactions',
      'Developed insurance module from scratch',
      'Implemented real-time video/audio calling platform',
      'Scaled platform to handle high-volume payment processing',
    ],
  },
]

export const experiences: Experience[] = [
  {
    id: 'steelo-exp',
    company: 'Steez',
    position: 'Senior Software Engineer',
    location: 'United Kingdom',
    duration: 'Feb 2025 - Present',
    description: [
      'Designed and developed low-latency Node.js backend with Express.js and Next.js API routes',
      'Implemented Socket.IO for real-time video posting, livestreaming, messaging, and crypto tipping',
      'Built video processing pipelines with FFmpeg, Mux, MinIO, and IPFS',
      'Designed PostgreSQL API with Prisma ORM and Redis caching for high throughput',
      'Integrated Twilio for authentication, chat, and notifications',
      'Developed Web3 microservice with Solidity, NFTs, and multisig wallets',
    ],
    technologies: ['Next.js', 'Node.js', 'Express', 'Socket.IO', 'PostgreSQL', 'Redis', 'Prisma', 'FFmpeg', 'Web3', 'Solidity', 'Docker', 'Kubernetes'],
  },
  {
    id: 'juicy-odds-exp',
    company: 'Juicy Odds',
    position: 'Technical Lead / Software Architect',
    location: 'Dubai',
    duration: 'Mar 2023 - Jan 2025',
    description: [
      'Designed and scaled backend services with Node.js/Express and Next.js',
      'Architected microservices and serverless functions for low-latency gaming',
      'Developed RESTful and GraphQL APIs with Prisma ORM and PostgreSQL',
      'Implemented Firebase for real-time sync, authentication, and notifications',
      'Containerized services on GCP Cloud Run and Cloud Functions',
      'Built CI/CD pipelines with Bitbucket for automated deployments',
      'Developed React/Next.js client with Material UI and integrated OpenAI',
    ],
    technologies: ['Next.js', 'Node.js', 'GraphQL', 'PostgreSQL', 'Prisma', 'Firebase', 'GCP', 'Material UI', 'OpenAI', 'Docker'],
  },
  {
    id: 'lazersync-exp',
    company: 'Lazersync',
    position: 'Senior Software Engineer',
    location: 'United Kingdom',
    duration: 'Dec 2022 - Mar 2023',
    description: [
      'Led design of real-time voice and chat AI solutions for Lazervault',
      'Developed RAG pipelines with ChromaDB and fine-tuned LLaMA models',
      'Built FinTech workflows on Azure Kubernetes Service with Docker',
      'Implemented event-based processing with AWS SQS/SNS',
      'Created Next.js frontend with Material UI and Tailwind CSS',
      'Integrated Strapi CMS for dynamic content and multi-language support',
    ],
    technologies: ['Next.js', 'Node.js', 'LiveKit', 'OpenAI', 'ChromaDB', 'LLaMA', 'GraphQL', 'Azure', 'Docker', 'Strapi'],
  },
  {
    id: 'kingmakers-exp',
    company: 'Kingmakers Supersports',
    position: 'Senior Frontend Engineer',
    location: 'Dubai',
    duration: 'Feb 2022 - Nov 2022',
    description: [
      'Developed high-performance Node.js backend with TypeScript',
      'Created multi-region sports betting system with real-time odds',
      'Built Terraform infrastructure for automated deployments',
      'Implemented CI/CD pipelines with GitHub Actions',
      'Scaled infrastructure on GKE, Cloud Run, and Cloud SQL',
      'Built cross-platform Flutter apps and Next.js frontends',
    ],
    technologies: ['Next.js', 'Node.js', 'TypeScript', 'GraphQL', 'GCP', 'GKE', 'Terraform', 'Flutter', 'Docker'],
  },
  {
    id: 'layer0-exp',
    company: 'Layer0',
    position: 'Senior Solutions Engineer',
    location: 'NY',
    duration: 'Aug 2020 - Jan 2022',
    description: [
      'Developed optimization frameworks using Node.js and TypeScript',
      'Created server/client-side applications with Next.js and Strapi CMS',
      'Monitored software lifecycles to meet specifications and deadlines',
    ],
    technologies: ['Next.js', 'Node.js', 'TypeScript', 'MongoDB', 'React', 'React Native'],
  },
  {
    id: 'vuvaa-exp',
    company: 'Access Solutions',
    position: 'Senior Full-Stack Engineer',
    location: 'Nigeria',
    duration: 'Mar 2017 - Jul 2020',
    description: [
      'Built Vuvaa Fintech payment gateway application',
      'Developed full-stack application with Next.js, GraphQL, and React Native',
      'Implemented real-time features with PusherJS websockets',
      'Integrated Twilio for messaging and video/audio calls',
      'Built insurance service from ground up',
    ],
    technologies: ['Next.js', 'GraphQL', 'React Native', 'Node.js', 'Laravel', 'PusherJS', 'Twilio'],
  },
]

export const education: Education[] = [
  {
    id: 'msc-ai',
    degree: 'Master of Science in Artificial Intelligence',
    institution: 'University of Greater Manchester, United Kingdom',
    duration: '2025',
  },
  {
    id: 'bsc-cs',
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Abia State University Uturu',
    duration: '2014 - 2018',
  },
  {
    id: 'nysc',
    degree: 'National Youth Service Corps',
    institution: 'Nigeria',
    duration: '2018 - 2019',
  },
  {
    id: 'ssce',
    degree: 'Senior Secondary School Certificate (O Level)',
    institution: 'St. Mary\'s Seminary Umuowa',
    duration: '2006 - 2012',
  },
  {
    id: 'fslc',
    degree: 'First School Leaving Certificate',
    institution: 'St. John\'s Primary and Secondary International Schools, Maiduguri',
    duration: '2001 - 2006',
  },
]

export const awards: Award[] = [
  {
    id: 'best-ai',
    title: 'Award of Best AI Projects',
    year: '2025',
    issuer: 'University of Greater Manchester, MSc AI',
  },
  {
    id: 'nse-member',
    title: 'Member, Nigerian Association of Engineers',
    year: '2018 - Present',
    issuer: 'Nigerian Association of Engineers',
  },
  {
    id: 'programming-contest',
    title: 'Participated in National Computer Programming Contest',
    year: '2018',
    issuer: 'National Computer Programming Contest Cup',
  },
  {
    id: 'math-competition',
    title: 'Participated in Cowbell National Mathematics Competition',
    year: '2008',
    issuer: 'Cowbell National Mathematics Competition',
  },
]

export const skills: Skill[] = [
  {
    category: 'Frontend Development',
    skills: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Material UI', 'Flutter', 'React Native'],
  },
  {
    category: 'Backend Development',
    skills: ['Node.js', 'Express.js', 'GraphQL', 'REST APIs', 'PHP', 'Laravel', 'Socket.IO', 'Web3', 'Solidity'],
  },
  {
    category: 'Database & Caching',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma ORM', 'Firebase', 'ChromaDB'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS', 'GCP', 'Azure', 'Kubernetes', 'Docker', 'Terraform', 'CI/CD', 'GitHub Actions', 'Bitbucket Pipelines', 'Helm'],
  },
  {
    category: 'AI & ML',
    skills: ['OpenAI', 'LLaMA', 'RAG', 'ChromaDB', 'LiveKit', 'STT/TTS'],
  },
  {
    category: 'Tools & Platforms',
    skills: ['Git', 'Jenkins', 'Prometheus', 'Grafana', 'Ansible', 'Strapi CMS', 'Twilio', 'Pusher', 'FFmpeg', 'Mux', 'MinIO', 'IPFS'],
  },
]
