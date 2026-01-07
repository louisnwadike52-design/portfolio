# ✅ Node.js 20 Setup Complete!

## Current Status
✅ **Node.js 20.19.6** installed and ready
✅ **npm 10.8.2** ready
✅ Portfolio dependencies installed
✅ Development server tested and working

## 🚀 How to Run Your Portfolio

### Option 1: Quick Start (Recommended)
```bash
cd /Users/louislawrence/Music/apps/stack/portfolio/portfolio
./run-dev.sh
```

### Option 2: Full Start (with dependency check)
```bash
cd /Users/louislawrence/Music/apps/stack/portfolio/portfolio
./start.sh
```

### Option 3: Manual Start
```bash
cd /Users/louislawrence/Music/apps/stack/portfolio/portfolio
source ~/.nvm/nvm.sh && nvm use 20
npm run dev
```

## 🌐 Access Your Portfolio

Once the server starts, open in your browser:
**http://localhost:3000**

You should see:
- Your profile photo
- Professional summary
- Work experience timeline
- 6 featured projects
- Education & awards
- Contact information
- Dark mode toggle in the header

## 📸 Next Steps: Add Your Screenshots

1. Take screenshots of your projects (steelo.io, juicyodds.co.za, etc.)
2. Save them to: `public/images/`
   ```
   public/images/
   ├── steelo.jpg
   ├── juicyodds.jpg
   ├── lazersync.jpg
   ├── vuvaa.jpg
   ├── kingmakers.jpg
   └── layer0.jpg
   ```

3. Update `lib/data.ts` - remove `-placeholder` from image paths:
   ```typescript
   image: '/images/steelo.jpg',  // was steelo-placeholder.jpg
   ```

## 🎨 Pages Available

1. **Homepage** - http://localhost:3000
2. **Projects List** - http://localhost:3000/projects
3. **Project Details** - http://localhost:3000/projects/steelo (and others)

## 🛠️ Available Scripts

```bash
./start.sh      # Full startup with dependency check
./run-dev.sh    # Quick start (assumes dependencies installed)
npm run build   # Build for production
npm run start   # Run production build
npm run lint    # Lint code
```

## 🌍 Deploy to Production

### Vercel (Recommended - Free)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel automatically detects Next.js and deploys!

### Manual Deployment
```bash
source ~/.nvm/nvm.sh && nvm use 20
npm run build
npm start
```

## 💡 Tips

### Keep Node 20 Active for This Project

To make Node 20 the default for this directory:
```bash
# In the portfolio directory
nvm use 20
nvm alias default 20
```

### Update Your Content

All your data is in `lib/data.ts`. Edit to:
- Update contact information
- Add new projects
- Modify experience
- Change skills
- Update education

### Customize Design

- **Colors**: Edit `tailwind.config.ts`
- **Layout**: Edit components in `components/`
- **SEO**: Edit `app/layout.tsx`

## 📊 What's Included

✅ Modern, responsive design
✅ Dark mode support
✅ SEO optimized (meta tags, Open Graph)
✅ All your 6 projects with detail pages
✅ Work experience timeline
✅ Education & awards
✅ Contact information
✅ Social links (LinkedIn, GitHub)
✅ Smooth animations
✅ TypeScript for type safety

## 🆘 Troubleshooting

### Server won't start?
```bash
# Kill existing process
lsof -ti :3000 | xargs kill

# Try again
./run-dev.sh
```

### Dependencies issues?
```bash
source ~/.nvm/nvm.sh && nvm use 20
rm -rf node_modules package-lock.json
npm install --ignore-scripts
```

### Wrong Node version?
```bash
source ~/.nvm/nvm.sh
nvm use 20
node --version  # Should show v20.19.6
```

## 🎉 Success!

Your portfolio is ready! Start it with:
```bash
cd /Users/louislawrence/Music/apps/stack/portfolio/portfolio
./run-dev.sh
```

Then open http://localhost:3000 and enjoy your professional portfolio!

---

**Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion**
