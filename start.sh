#!/bin/bash
# Portfolio Startup Script
# This script activates Node.js 20 and starts the development server

echo "🚀 Starting Portfolio Website..."
echo ""

# Load nvm and use Node 20
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
nvm use 20

echo "✅ Using Node.js $(node --version)"
echo "✅ Using npm $(npm --version)"
echo ""
echo "📦 Installing dependencies..."
npm install --ignore-scripts

echo ""
echo "🌐 Starting development server..."
echo "📍 Open http://localhost:3000 in your browser"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
