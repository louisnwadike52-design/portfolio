# ⚠️ Node.js Version Requirement

**Your current Node.js version (14.17.6) is not compatible with this project.**

This portfolio requires **Node.js 18.17.0 or higher**.

## Solutions

### Option 1: Upgrade Node.js (Recommended)

#### Using nvm (Node Version Manager) - Best Option

1. **Install nvm** if you haven't already:
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

2. **Restart your terminal** or run:
```bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
```

3. **Install and use Node.js 20 LTS**:
```bash
nvm install 20
nvm use 20
```

4. **Verify your Node version**:
```bash
node --version
# Should output: v20.x.x
```

5. **Navigate to the portfolio and install dependencies**:
```bash
cd portfolio
npm install
```

6. **Run the development server**:
```bash
npm run dev
```

#### Using Homebrew (macOS)

```bash
brew install node@20
brew link node@20
```

#### Download from Node.js Website

Visit [nodejs.org](https://nodejs.org/) and download the LTS version (20.x or higher).

### Option 2: Use the Online Version (No Installation)

You can view and edit this project online without installing anything:

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
# Create a new repository on GitHub first, then:
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically build and deploy your portfolio
   - No Node.js installation needed!

### Option 3: Use Docker

Create a `Dockerfile` in the portfolio directory:

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
```

Then run with Docker:
```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

## Quick Start with nvm (Recommended)

```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart terminal, then:
nvm install 20
nvm use 20

# Navigate and install
cd portfolio
npm install

# Run the portfolio
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your portfolio!

## Setting Node.js as Default

After installing a newer Node version with nvm, set it as default:

```bash
nvm alias default 20
```

This ensures you always use the correct Node version in new terminal sessions.

## Why Node 18+ is Required

- **Next.js 14** requires Node 18.17.0+
- **Native ESM support** (ES Modules)
- **Fetch API** built-in
- **Better performance**
- **Security updates**

## Verify Everything Works

After installation:

```bash
# Check Node version (should be 18+, 20, or higher)
node --version

# Check npm version
npm --version

# Install dependencies
npm install

# Run development server
npm run dev
```

Your portfolio should now be running at http://localhost:3000!

## Need Help?

If you encounter any issues:
1. Make sure you're using Node.js 18+
2. Delete `node_modules` and `package-lock.json`, then run `npm install` again
3. Check that you're in the correct directory (`/Users/louislawrence/Music/apps/stack/portfolio/portfolio`)
4. Try with a clean terminal session
