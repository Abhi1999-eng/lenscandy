#!/bin/bash
set -euxo pipefail

export DEBIAN_FRONTEND=noninteractive
APP_DIR=/var/www/lenscandy
REPO_URL=https://github.com/Abhi1999-eng/lenscandy.git

apt-get update
apt-get install -y ca-certificates curl git nginx

curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs
npm install -g pm2

mkdir -p /var/www
rm -rf "$APP_DIR"
git clone "$REPO_URL" "$APP_DIR"

cd "$APP_DIR"
npm ci
npm run build

PORT=3000 pm2 start npm --name lenscandy -- run start
pm2 save
pm2 startup systemd -u root --hp /root || true

cat >/etc/nginx/sites-available/lenscandy <<'NGINX'
server {
    listen 80 default_server;
    server_name _;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
NGINX

rm -f /etc/nginx/sites-enabled/default
ln -sf /etc/nginx/sites-available/lenscandy /etc/nginx/sites-enabled/lenscandy
nginx -t
systemctl restart nginx
