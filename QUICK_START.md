# Quick Start Guide

## Prerequisites Check

First, verify your Node.js version:
```bash
node --version
```

✅ **Good**: v18.x.x, v20.x.x, or higher
❌ **Problem**: v14.x.x, v16.x.x, or v17.x.x

## If You Have Node 18+

Great! You're all set. Run:

```bash
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000

## If You Have Node 14 (Current)

You need to upgrade. The fastest way is using **nvm**:

```bash
# Install nvm (one-time setup)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart your terminal, then:
nvm install 20
nvm use 20

# Now install and run
cd portfolio
npm install
npm run dev
```

## Alternative: Use Vercel (No Installation Required)

1. Push this code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel builds and hosts it for free!

## Project Structure

```
portfolio/
├── app/              # Next.js pages
├── components/       # React components
├── lib/             # Data and types
├── public/          # Static files (add your images here)
└── package.json     # Dependencies
```

## Customization

1. **Edit your info**: Modify `lib/data.ts`
2. **Add screenshots**: Place images in `public/images/`
3. **Change colors**: Edit `tailwind.config.ts`

## Next Steps

- [ ] Upgrade Node.js to v18+ (or use Vercel)
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Open http://localhost:3000
- [ ] Customize your data in `lib/data.ts`
- [ ] Add your project screenshots to `public/images/`
- [ ] Deploy to Vercel or Netlify

## Deploy to Production

```bash
npm run build
npm start
```

Or deploy to Vercel (recommended):
```bash
npm install -g vercel
vercel
```

---

**Need help?** Check `SETUP.md` for detailed instructions.
