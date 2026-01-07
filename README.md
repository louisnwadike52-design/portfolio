# Louis Nwadike - Portfolio Website

A modern, SEO-optimized portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🌓 **Dark Mode Support** - Light theme by default with dark mode toggle
- 📱 **Fully Responsive** - Optimized for all device sizes
- 🎨 **Modern UI** - Beautiful animations and transitions using Framer Motion
- 🔍 **SEO Optimized** - Meta tags, structured data, and performance optimizations
- ⚡ **Fast Performance** - Static generation, image optimization, and lazy loading
- 🎯 **Type Safe** - Built with TypeScript for better development experience
- 📄 **Project Pages** - Detailed project pages with achievements and technologies
- 🌐 **Clean URL Structure** - SEO-friendly URLs for all pages

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Theme**: next-themes
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 14+ (Node 18+ recommended)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles
│   └── projects/
│       ├── page.tsx        # Projects list page
│       └── [id]/
│           └── page.tsx    # Individual project pages
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Footer with links
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About section
│   ├── Experience.tsx      # Work experience timeline
│   ├── Projects.tsx        # Featured projects section
│   ├── Education.tsx       # Education & awards
│   ├── Contact.tsx         # Contact section
│   └── ThemeProvider.tsx   # Dark mode provider
├── lib/
│   ├── types.ts            # TypeScript types
│   └── data.ts             # Portfolio data
├── public/
│   └── images/             # Your project screenshots
└── package.json
```

## Customization

### Updating Personal Information

Edit `lib/data.ts` to update your personal information, projects, experience, etc.

```typescript
export const personalInfo = {
  name: 'Your Name',
  title: 'Your Title',
  email: ['your@email.com'],
  // ... other fields
}
```

### Adding Project Screenshots

1. Place your project screenshots in `public/images/`
2. Update the `image` field in the project data in `lib/data.ts`:

```typescript
{
  id: 'project-id',
  image: '/images/your-project-image.jpg',
  // ... other fields
}
```

### Modifying Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      }
    }
  }
}
```

## SEO Features

- Meta tags for all pages
- Open Graph tags for social sharing
- Twitter Card support
- Structured data (JSON-LD ready)
- Semantic HTML structure
- Optimized images with alt text
- Fast loading times

## Performance Optimizations

- Static generation where possible
- Image optimization with Next.js Image component
- Lazy loading for images
- Code splitting
- Minimal JavaScript
- CSS-in-JS with Tailwind CSS

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

Build the project and deploy the `.next` folder:

```bash
npm run build
```

## Adding New Projects

1. Add project data to `lib/data.ts`:

```typescript
export const projects: Project[] = [
  // ... existing projects
  {
    id: 'new-project',
    title: 'Project Title',
    description: 'Short description',
    longDescription: 'Detailed description...',
    image: '/images/project-image.jpg',
    technologies: ['Tech1', 'Tech2'],
    link: 'https://project-url.com',
    featured: true,
    role: 'Your Role',
    duration: '2024',
    achievements: ['Achievement 1', 'Achievement 2'],
  }
]
```

2. Add project screenshot to `public/images/`

3. The new page will be automatically generated at `/projects/new-project`

## License

This project is open source and available under the [MIT License](LICENSE).

## Credits

Built with ❤️ using Next.js and modern web technologies.

---

**Note**: Don't forget to replace the placeholder images with your actual project screenshots for the best presentation!
