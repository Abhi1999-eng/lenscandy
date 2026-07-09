#!/bin/bash
set -euxo pipefail

export DEBIAN_FRONTEND=noninteractive
APP_DIR=/var/www/lenscandy

if ! command -v mongod >/dev/null 2>&1; then
  apt-get update
  apt-get install -y ca-certificates curl gnupg
  curl -fsSL https://www.mongodb.org/static/pgp/server-8.0.asc |
    gpg --dearmor --yes -o /usr/share/keyrings/mongodb-server-8.0.gpg
  . /etc/os-release
  echo "deb [arch=amd64 signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg] https://repo.mongodb.org/apt/ubuntu ${VERSION_CODENAME}/mongodb-org/8.0 multiverse" \
    >/etc/apt/sources.list.d/mongodb-org-8.0.list
  apt-get update
  apt-get install -y mongodb-org
fi
systemctl enable --now mongod

if [ ! -f /swapfile ]; then
  fallocate -l 1G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  echo '/swapfile none swap sw 0 0' >>/etc/fstab
fi

cd "$APP_DIR"
if [ ! -f .env ]; then
  JWT_SECRET="$(openssl rand -hex 32)"
  cat >.env <<ENV
MONGODB_URI=mongodb://127.0.0.1:27017/lenscandy
BACKEND_PORT=3001
FRONTEND_URL=http://localhost:3000
JWT_SECRET=$JWT_SECRET
ADMIN_EMAIL=admin@lenscandy.com
ADMIN_PASSWORD=Admin@123
ENV
  chmod 600 .env
fi

cat >/etc/nginx/sites-available/lenscandy <<'NGINX'
server {
    listen 80 default_server;
    server_name _;

    location /api/ {
        proxy_pass http://127.0.0.1:3001/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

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
systemctl reload nginx
