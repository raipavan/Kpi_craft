#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ENV_FILE="${SCRIPT_DIR}/.env"
CMS_DOMAIN="${CMS_DOMAIN:-cms.kpikraft.com}"

echo "==> [1/5] Checking Docker & Compose installation..."
if ! command -v docker >/dev/null 2>&1; then
  apt-get update -y
  apt-get install -y ca-certificates curl gnupg openssl
  install -m 0755 -d /etc/apt/keyrings
  curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
  chmod a+r /etc/apt/keyrings/docker.gpg
  . /etc/os-release
  echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu ${VERSION_CODENAME} stable" > /etc/apt/sources.list.d/docker.list
  apt-get update -y
  apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
  systemctl enable --now docker
fi

echo "==> [2/5] Checking UFW firewall status..."
if command -v ufw >/dev/null 2>&1 && ufw status 2>/dev/null | grep -q "Status: active"; then
  ufw allow 80/tcp
  ufw allow 443/tcp
else
  echo "UFW is inactive or not installed; leaving firewall unchanged to avoid disrupting existing services."
fi

echo "==> [3/5] Generating Strapi & PostgreSQL secrets if .env is missing..."
if [ ! -f "${ENV_FILE}" ]; then
  gen_b64() { openssl rand -base64 32 | tr -d '\n'; }
  gen_hex() { openssl rand -hex 24 | tr -d '\n'; }

  cat > "${ENV_FILE}" <<EOF
CMS_DOMAIN=${CMS_DOMAIN}
PUBLIC_URL=https://${CMS_DOMAIN}
FRONTEND_URLS=https://kpikraft.com,https://www.kpikraft.com
STRAPI_PORT=1337
POSTGRES_DB=kpikraft_cms
POSTGRES_USER=strapi
POSTGRES_PASSWORD=$(gen_hex)
APP_KEYS=$(gen_b64),$(gen_b64),$(gen_b64),$(gen_b64)
API_TOKEN_SALT=$(gen_b64)
ADMIN_JWT_SECRET=$(gen_b64)
TRANSFER_TOKEN_SALT=$(gen_b64)
JWT_SECRET=$(gen_b64)
ENCRYPTION_KEY=$(gen_b64)
EOF
  chmod 600 "${ENV_FILE}"
  echo "Created ${ENV_FILE} with fresh random secrets (chmod 600)."
else
  echo "Using existing ${ENV_FILE}."
fi

echo "==> [4/5] Building & starting kpikraft-cms containers..."
cd "${SCRIPT_DIR}"
if command -v systemctl >/dev/null 2>&1 && systemctl is-active --quiet nginx; then
  echo "Host Nginx detected on 80/443 — starting postgres + strapi containers only."
  docker compose up -d --build

  echo "==> [5/5] Configuring Host Nginx vhost & Certbot TLS for ${CMS_DOMAIN}..."
  sed "s|cms\.kpikraft\.com|${CMS_DOMAIN}|g" "${SCRIPT_DIR}/nginx-cms.kpikraft.com.conf" > /etc/nginx/sites-available/kpikraft-cms
  ln -sf /etc/nginx/sites-available/kpikraft-cms /etc/nginx/sites-enabled/kpikraft-cms
  if ! nginx -t; then
    echo "Nginx config test failed! Removing kpikraft-cms symlink cleanly..."
    rm -f /etc/nginx/sites-enabled/kpikraft-cms
    exit 1
  fi
  systemctl reload nginx

  if [ ! -f "/etc/letsencrypt/live/${CMS_DOMAIN}/fullchain.pem" ]; then
    certbot --nginx -d "${CMS_DOMAIN}" --non-interactive --agree-tos --email info@kpikraft.com --redirect
  else
    echo "TLS certificate for ${CMS_DOMAIN} already exists."
  fi
else
  echo "No active host Nginx detected — starting postgres + strapi + caddy containers."
  docker compose --profile caddy up -d --build
  echo "==> [5/5] Caddy reverse proxy will provision TLS automatically for ${CMS_DOMAIN}."
fi

echo ""
echo "================================================================="
echo " KPI Kraft Strapi CMS containers are running!"
echo " Check container status : cd ${SCRIPT_DIR} && docker compose ps"
echo " View Strapi logs       : cd ${SCRIPT_DIR} && docker compose logs -f strapi"
echo " Admin URL (HTTPS)      : https://${CMS_DOMAIN}/admin"
echo "================================================================="
