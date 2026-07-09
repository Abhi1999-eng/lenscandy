#!/bin/bash
set -euxo pipefail

export DEBIAN_FRONTEND=noninteractive
APP_DIR=/var/www/lenscandy
REPO_URL=https://github.com/Abhi1999-eng/lenscandy.git

apt-get update
apt-get install -y ca-certificates curl git gnupg nginx

curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs
npm install -g pm2

mkdir -p /var/www
rm -rf "$APP_DIR"
git clone "$REPO_URL" "$APP_DIR"

cd "$APP_DIR"
npm ci
bash scripts/configure-production.sh
npm run bootstrap
NEXT_PUBLIC_API_URL=/api NODE_OPTIONS=--max-old-space-size=1536 npm run build

PORT=3000 pm2 start npm --name lenscandy-web -- run start
pm2 start npm --name lenscandy-api -- run start:backend
pm2 save
pm2 startup systemd -u root --hp /root || true
