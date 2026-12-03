# Kpi_craft

## KPI Kraft — Digital Marketing Agency Platform + Strapi v5 Headless CMS

Decoupled architecture:
- **Frontend (`/`)**: Next.js 15 Static Export (`output: 'export'`, `distDir: 'build'`) with instant fallback data and live Strapi v5 browser sync (`src/lib/strapi.ts`).
- **Headless CMS (`/backend`)**: Strapi v5 owning the database (SQLite locally, PostgreSQL in production), Media Library, and `/admin` editorial UI.

---

### 1. Run Strapi v5 Headless CMS Locally (`http://localhost:1337`)

```bash
cd backend
cp .env.example .env   # (already created locally)
npm install
npm run develop
```

On first boot, `backend/src/index.js` automatically:
1. Configures `Public` role permissions (`find`/`findOne` on public content types, `create`-only on `contact-messages`).
2. Seeds initial published entries for **Global Settings**, **Services**, **Case Studies**, **Blog Posts**, **Pricing Plans**, **Testimonials**, and **FAQ Items**.

Open **`http://localhost:1337/admin`** to create your first Strapi administrator account and edit content.

---

### 2. Run Next.js Frontend Locally (`http://localhost:3000`)

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_STRAPI_URL=http://localhost:1337` (default) or point it at your hosted Strapi URL in `.env` / Render Environment Variables.

---

### 3. Production Deployment Checklist

- **Frontend (Render Static Site)**:
  - Build Command: `npm install && npm run build`
  - Publish Directory: `build`
  - Environment Variable: `NEXT_PUBLIC_STRAPI_URL=https://your-strapi-service.onrender.com`
- **Backend (`backend/` as Render / Railway Node Web Service)**:
  - Root Directory: `backend`
  - Build Command: `npm install && npm run build`
  - Start Command: `npm run start`
  - Database: Set `DATABASE_CLIENT=postgres` and `DATABASE_URL=<your-postgres-url>`
  - CORS: Set `FRONTEND_URLS=https://your-frontend.onrender.com,https://kpicraft.agency`
  - Generate fresh `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`, and `ENCRYPTION_KEY`.
