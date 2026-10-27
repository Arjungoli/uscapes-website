#!/bin/bash

# Script to fix 502 Bad Gateway error
# This script provides solutions for common causes

echo "=== Fixing 502 Bad Gateway Error ==="
echo ""

# Option 1: Build and serve static files with nginx directly
echo "Option 1: Building static files for nginx to serve directly..."
cd /home/ec2-user/uscapes-website || exit 1

if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

echo "Building production files..."
npm run build

if [ -d "dist" ]; then
    echo "✅ Build successful!"
    echo ""
    echo "Now configure nginx to serve from: /home/ec2-user/uscapes-website/dist"
    echo ""
    echo "Example nginx config (add to /etc/nginx/sites-available/default):"
    echo "---"
    echo "server {"
    echo "    listen 80;"
    echo "    server_name uscapes.ai www.uscapes.ai;"
    echo "    root /home/ec2-user/uscapes-website/dist;"
    echo "    index index.html;"
    echo "    location / {"
    echo "        try_files \$uri \$uri/ /index.html;"
    echo "    }"
    echo "}"
    echo "---"
else
    echo "❌ Build failed!"
fi

echo ""
echo "Option 2: Run Vite dev server with PM2 (if you prefer dev mode)..."
echo "Install PM2: npm install -g pm2"
echo "Then run: pm2 start 'npm run dev' --name uscapes"
echo "And configure nginx to proxy to http://localhost:5173"

