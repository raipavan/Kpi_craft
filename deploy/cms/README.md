# KPI Kraft — Dedicated CMS VPS Setup (Strapi v5 + PostgreSQL 16 + Caddy 2)

This directory contains an isolated Docker Compose stack (`kpikraft-cms`) that runs the **Strapi v5 Headless CMS**, **PostgreSQL 16**, and **Caddy 2 (automatic Let's Encrypt HTTPS)** on a dedicated Hostinger VPS, completely separate from the Next.js frontend hosting on `kpikraft.com`.

---

## Target CMS VPS Details

| Property | Value |
|---|---|
| **Server Location** | India - Mumbai 2 |
| **Operating System** | Ubuntu 24.04 LTS |
| **Hostname** | `srv1901621.hstgr.cloud` |
| **IPv4 Address** | `200.234.36.9` |
| **SSH Username** | `root` |
| **VPS Snapshot Schedule** | Weekly |
| **Public CMS Domain** | `https://cms.kpikraft.com` |
| **Strapi Admin URL** | `https://cms.kpikraft.com/admin` |

> **Security Note:** Never store SSH passwords, private keys, or production `.env` secrets inside Git. All production secrets (`POSTGRES_PASSWORD`, `APP_KEYS`, JWT salts, and `ENCRYPTION_KEY`) are generated directly on the VPS when `setup.sh` runs.

---

## Architecture

```text
Internet (HTTPS :443 / :80)
   └─► Host Nginx + Certbot (or optional Caddy 2 profile) [TLS for cms.kpikraft.com]
         └─► Strapi v5 Container (kpikraft-cms-strapi, bound to 127.0.0.1:1337)
               ├─► PostgreSQL 16 Container (kpikraft-cms-postgres, internal network only)
               └─► Persistent Volume: strapi_uploads (/opt/app/public/uploads)
```

---

## Quick Deploy on the VPS (3 Commands)

1. Confirm DNS record `cms` (`A`) points to `200.234.36.9`.
2. Connect via SSH and run:

```bash
ssh root@200.234.36.9
git clone https://github.com/raipavan/Kpi_craft.git /opt/kpikraft-cms && cd /opt/kpikraft-cms
bash deploy/cms/setup.sh
```

The `setup.sh` script is idempotent and automatically handles:
- Installing Docker Engine & Docker Compose plugin on Ubuntu 24.04 LTS
- Enabling UFW firewall (`22/tcp`, `80/tcp`, `443/tcp`)
- Generating fresh cryptographic secrets into `deploy/cms/.env` (`chmod 600`)
- Building & launching `postgres` + `strapi` containers (and `nginx` + Certbot TLS on shared hosts like `srv1901621`, or Caddy `--profile caddy` on clean hosts) with `restart: unless-stopped`
- Scheduling a daily 02:30 UTC backup of PostgreSQL + `strapi_uploads` to `/var/backups/kpikraft-cms` (14-day retention) alongside Hostinger's Weekly VPS snapshot

---

## Post-Setup: Connect the Next.js Frontend (`kpikraft.com`)

1. Open `https://cms.kpikraft.com/admin` and create your first Super Admin user.
   - `bootstrap()` automatically seeds **Page SEO** (`11` core/practice pages), **Services**, **Case Studies**, **Blog Posts**, **Pricing Plans**, **Testimonials**, **FAQs**, and **Global Settings**, and configures Public API read permissions + Lead `create` permissions.
2. In Strapi Admin, go to **Settings → API Tokens → Create new API Token** (Type: `Read-only`).
3. Set the following environment variables on the **Next.js Node.js hosting for `kpikraft.com`**:
   - `NEXT_PUBLIC_APP_URL=https://kpikraft.com`
   - `NEXT_PUBLIC_STRAPI_URL=https://cms.kpikraft.com`
   - `STRAPI_API_TOKEN=<your-read-only-token>`
4. Trigger a fresh build on `kpikraft.com` so the frontend connects to the live CMS.

---

## Common Operations

```bash
# View container status
cd /opt/kpikraft-cms/deploy/cms && docker compose ps

# Follow Strapi logs (including SEO Audit warnings)
cd /opt/kpikraft-cms/deploy/cms && docker compose logs -f strapi

# Pull latest CMS updates & rebuild
cd /opt/kpikraft-cms && git pull origin main && cd deploy/cms && docker compose up -d --build

# Run a manual DB + media backup
/usr/local/bin/backup-kpikraft-cms.sh
```
