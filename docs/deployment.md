# NexusERP Deployment Guide

This guide covers deploying NexusERP to various platforms.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Variables](#environment-variables)
3. [Vercel Deployment](#vercel-deployment)
4. [Railway Deployment](#railway-deployment)
5. [Docker Deployment](#docker-deployment)
6. [Manual VPS Deployment](#manual-vps-deployment)
7. [Database Setup](#database-setup)
8. [Post-Deployment](#post-deployment)

---

## Prerequisites

- Node.js 20+ (for local builds)
- PostgreSQL 14+ database
- Git

---

## Environment Variables

### Required

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret key for JWT (min 32 chars) |

### Optional

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `production` |
| `PORT` | Server port | `3000` |
| `SMTP_*` | Email configuration | — |
| `STRIPE_*` | Payment integration | — |

See `.env.example` for full list.

---

## Vercel Deployment

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/nexuserp)

### Option 2: Manual Deploy

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel --prod
   ```

4. **Configure Environment Variables**
   - Go to Vercel Dashboard > Project Settings > Environment Variables
   - Add `DATABASE_URL` and `JWT_SECRET`

5. **Add PostgreSQL**
   - Use Vercel Postgres or external provider (Neon, Supabase, Railway)
   - Update `DATABASE_URL` accordingly

---

## Railway Deployment

1. **Create Railway Account**
   - Go to [railway.app](https://railway.app)

2. **Create New Project**
   - Click "New Project" > "Deploy from GitHub"
   - Select your NexusERP repository

3. **Add PostgreSQL**
   - Click "Add Service" > "PostgreSQL"
   - Railway will auto-set `DATABASE_URL`

4. **Configure Environment**
   - Add `JWT_SECRET` in Variables tab

5. **Deploy**
   - Railway auto-deploys on git push

---

## Docker Deployment

### Using Docker Compose

```bash
# Clone repository
git clone https://github.com/yourusername/nexuserp.git
cd nexuserp

# Create environment file
cp .env.example .env
# Edit .env with your values

# Start services
docker-compose up -d

# Push database schema
docker-compose exec app npx drizzle-kit push
```

### Manual Docker Build

```bash
# Build image
docker build -t nexuserp .

# Run with PostgreSQL
docker network create nexuserp-net

docker run -d --name nexuserp-db \
  --network nexuserp-net \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=nexuserp \
  postgres:16-alpine

docker run -d --name nexuserp-app \
  --network nexuserp-net \
  -p 3000:3000 \
  -e DATABASE_URL=postgresql://postgres:postgres@nexuserp-db:5432/nexuserp \
  -e JWT_SECRET=your-secret-key \
  nexuserp
```

---

## Manual VPS Deployment

### Using Ubuntu 22.04

1. **Update System**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

2. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt install -y nodejs
   ```

3. **Install PostgreSQL**
   ```bash
   sudo apt install -y postgresql postgresql-contrib
   sudo -u postgres createdb nexuserp
   sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'yourpassword';"
   ```

4. **Clone & Build**
   ```bash
   git clone https://github.com/yourusername/nexuserp.git
   cd nexuserp
   npm install
   cp .env.example .env
   # Edit .env
   npm run build
   ```

5. **Setup PM2**
   ```bash
   sudo npm install -g pm2
   pm2 start npm --name nexuserp -- start
   pm2 save
   pm2 startup
   ```

6. **Setup Nginx** (optional, for reverse proxy)
   ```bash
   sudo apt install -y nginx
   sudo nano /etc/nginx/sites-available/nexuserp
   ```

   Add:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   Enable:
   ```bash
   sudo ln -s /etc/nginx/sites-available/nexuserp /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

7. **Setup SSL** (with Certbot)
   ```bash
   sudo apt install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

---

## Database Setup

### Push Schema

```bash
npx drizzle-kit push
```

### Seed Demo Data (Optional)

```bash
npx tsx scripts/seed.ts
```

### Backup Database

```bash
pg_dump -U postgres nexuserp > backup.sql
```

### Restore Database

```bash
psql -U postgres nexuserp < backup.sql
```

---

## Post-Deployment

### Verify Health

```bash
curl https://yourdomain.com/api/health
```

### Create Admin User

1. Go to `/register`
2. Create first user (automatically becomes company_admin)

### Configure Settings

1. Login to dashboard
2. Go to Settings > Company
3. Configure company details

---

## Troubleshooting

### Build Fails

- Check Node.js version (20+)
- Clear `.next` folder: `rm -rf .next`
- Clear node_modules: `rm -rf node_modules && npm install`

### Database Connection Error

- Verify `DATABASE_URL` format
- Check PostgreSQL is running
- Verify network access (firewall, security groups)

### 500 Errors

- Check logs: `pm2 logs nexuserp`
- Verify environment variables
- Check database connectivity

---

## Support

- [GitHub Issues](https://github.com/yourusername/nexuserp/issues)
- [Documentation](https://docs.nexuserp.com)
