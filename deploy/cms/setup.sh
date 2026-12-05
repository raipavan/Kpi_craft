#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ENV_FILE="${SCRIPT_DIR}/.env"
BACKUP_DIR="/var/backups/kpikraft-cms"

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

echo "==> [2/5] Configuring UFW firewall (SSH 22, HTTP 80, HTTPS 443)..."
if command -v ufw >/dev/null 2>&1; then
  ufw allow OpenSSH
  ufw allow 80/tcp
  ufw allow 443/tcp
  ufw --force enable
fi

echo "==> [3/5] Generating Strapi & PostgreSQL secrets if .env is missing..."
if [ ! -f "${ENV_FILE}" ]; then
  gen_b64() { openssl rand -base64 32 | tr -d '\n'; }
  gen_hex() { openssl rand -hex 24 | tr -d '\n'; }

  cat > "${ENV_FILE}" <<EOF
CMS_DOMAIN=cms.kpikraft.com
PUBLIC_URL=https://cms.kpikraft.com
FRONTEND_URLS=https://kpikraft.com,https://www.kpikraft.com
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
docker compose up -d --build

echo "==> [5/5] Installing nightly Postgres + uploads backup cron (02:30 UTC, 14-day retention)..."
mkdir -p "${BACKUP_DIR}"
cat > /usr/local/bin/backup-kpikraft-cms.sh <<'BACKUP_EOF'
#!/usr/bin/env bash
set -euo pipefail
STAMP="$(date -u +%Y%m%d-%H%M%S)"
OUT_DIR="/var/backups/kpikraft-cms"
COMPOSE_DIR="/opt/kpikraft-cms/deploy/cms"
if [ ! -d "${COMPOSE_DIR}" ]; then
  exit 0
fi
mkdir -p "${OUT_DIR}"
set -a
source "${COMPOSE_DIR}/.env"
set +a
docker exec kpikraft-cms-postgres pg_dump -U "${POSTGRES_USER}" "${POSTGRES_DB}" | gzip > "${OUT_DIR}/postgres-${STAMP}.sql.gz"
docker run --rm -v kpikraft-cms_strapi_uploads:/uploads:ro -v "${OUT_DIR}:/backup" alpine tar -czf "/backup/uploads-${STAMP}.tar.gz" -C /uploads .
find "${OUT_DIR}" -type f -mtime +14 -delete
BACKUP_EOF
sed -i "s|/opt/kpikraft-cms|$(cd "${SCRIPT_DIR}/../.." && pwd)|g" /usr/local/bin/backup-kpikraft-cms.sh
chmod +x /usr/local/bin/backup-kpikraft-cms.sh

cat > /etc/cron.d/kpikraft-cms-backup <<'CRON_EOF'
30 2 * * * root /usr/local/bin/backup-kpikraft-cms.sh >/var/log/kpikraft-cms-backup.log 2>&1
CRON_EOF
chmod 644 /etc/cron.d/kpikraft-cms-backup

echo ""
echo "================================================================="
echo " KPI Kraft Strapi CMS is starting!"
echo " Check container status : cd ${SCRIPT_DIR} && docker compose ps"
echo " View Strapi logs       : cd ${SCRIPT_DIR} && docker compose logs -f strapi"
echo " Admin URL (HTTPS)      : https://cms.kpikraft.com/admin"
echo ""
echo " Next step after creating your Strapi Admin user:"
echo "  1. Settings -> API Tokens -> Create Read-Only Token"
echo "  2. In Hostinger Node.js env for kpikraft.com set:"
echo "     NEXT_PUBLIC_STRAPI_URL=https://cms.kpikraft.com"
echo "     STRAPI_API_TOKEN=<your-read-only-token>"
echo "================================================================="
