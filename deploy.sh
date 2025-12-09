#!/bin/bash
set -e  # exit on error

PROJECT_DIR="/home/ubuntu/photoshop-ai"
BUILD_DIR="$PROJECT_DIR/dist"
WEB_DIR="/var/www/ps-ai.tech"

echo "🔧 Building project..."
cd "$PROJECT_DIR"

# Install dependencies only if needed
# npm ci     # uncomment if you want clean install
pnpm build

echo "🧹 Clearing old files in $WEB_DIR..."
sudo rm -rf "${WEB_DIR:?}/"*

echo "📁 Copying new build to $WEB_DIR..."
sudo cp -r "$BUILD_DIR/"* "$WEB_DIR/"

echo "🔒 Setting permissions..."
sudo chown -R www-data:www-data "$WEB_DIR"
sudo find "$WEB_DIR" -type d -exec chmod 755 {} \;
sudo find "$WEB_DIR" -type f -exec chmod 644 {} \;

echo "🚀 Deployment complete!"
