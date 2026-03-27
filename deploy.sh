#!/bin/bash

# When you want to deploy, run this script in a git bash terminal.
# ./deploy.sh

# --- CONFIGURATION ---
USER="root"
IP="212.227.202.171"
REMOTE_PATH="/root"

echo "🚀 Starting Deployment..."

# 1. Build the SvelteKit app locally
echo "📦 Building project..."
npm run build

# 2. Upload the build folder and package files to the VPS
# We use -r for recursive and -C for compression to make it fast
echo "📤 Uploading files to server..."
scp -r build package.json package-lock.json $USER@$IP:$REMOTE_PATH

# 3. Connect via SSH to install dependencies and restart PM2
echo "🔄 Refreshing server..."
ssh $USER@$IP << 'EOF'
  cd /root
  npm install --production
  pm2 restart portfolio
  echo "✅ Server successfully restarted!"
EOF

echo "🎉 Deployment Complete! Your site is live at https://vbystroem.com"