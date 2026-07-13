# NexusERP — Enterprise Resource Planning Platform

<div align="center">

![NexusERP Logo](https://img.shields.io/badge/Nexus-ERP-6366f1?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiPjxyZWN0IHg9IjMiIHk9IjMiIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgcng9IjIiLz48cGF0aCBkPSJNMyA5aDE4Ii8+PHBhdGggZD0iTTkgMjFWOSIvPjwvc3ZnPg==)

**Complete ERP solution for modern businesses**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql)](https://www.postgresql.org/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-C5F74F?logo=drizzle)](https://orm.drizzle.team/)

[Demo](https://nexuserp.example.com) · [Documentation](docs/) · [Report Bug](issues) · [Request Feature](issues)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Database Setup](#-database-setup)
- [Deployment](#-deployment)
- [API Documentation](#-api-documentation)
- [Architecture](#-architecture)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

NexusERP is a comprehensive, enterprise-grade ERP (Enterprise Resource Planning) platform built with modern technologies. It provides a complete solution for managing all aspects of business operations including finance, sales, inventory, CRM, HR, and project management.

### Why NexusERP?

- **All-in-One Platform** — Manage your entire business from a single dashboard
- **Modern Architecture** — Built with Next.js 15, TypeScript, and PostgreSQL
- **Scalable** — Designed to grow with your business
- **Secure** — Enterprise-grade security with JWT, RBAC, and audit logging
- **Customizable** — Modular design allows for easy customization
- **Open Source** — MIT licensed, free to use and modify

---

## ✨ Features

### Core Modules

| Module | Description |
|--------|-------------|
| 📊 **Dashboard** | Real-time KPIs, charts, and business overview |
| 📒 **Accounting** | Chart of accounts, journal entries, financial statements |
| 💰 **Sales** | Quotations, sales orders, invoices, payment collection |
| 🛍️ **Purchases** | Purchase orders, bills, vendor management |
| 📦 **Inventory** | Products, warehouses, stock tracking, barcode support |
| 🎯 **CRM** | Leads, contacts, opportunities, sales pipeline |
| 👥 **HR & Payroll** | Employees, attendance, leave, payroll processing |
| 📋 **Projects** | Projects, tasks, milestones, time tracking |
| 💳 **Expenses** | Expense claims, approval workflows |
| 🏢 **Assets** | Asset tracking, depreciation management |
| 📈 **Reports** | Comprehensive reporting across all modules |

### Security & Access Control

- 🔐 JWT Authentication with secure token management
- 👤 Role-Based Access Control (RBAC) with 10+ predefined roles
- 🛡️ Two-Factor Authentication (2FA) support
- 📜 Audit logging for all critical operations
- 🔒 Input validation and SQL injection protection
- 🌐 CORS and security headers configured

### Enterprise Features

- 🏢 Multi-company support
- 💱 Multi-currency transactions
- 📱 Fully responsive design
- 🌙 Dark mode support (coming soon)
- 📄 PDF/Excel export
- 📧 Email notifications
- 🔗 API integrations (Stripe, PayPal, etc.)
- 🤖 AI-powered insights

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | Next.js 15, React 19, TypeScript 5 |
| **Styling** | Tailwind CSS 4, CSS Variables |
| **State** | React Hooks, Server Components |
| **Backend** | Next.js API Routes, Node.js |
| **Database** | PostgreSQL 16 |
| **ORM** | Drizzle ORM |
| **Auth** | JWT, bcrypt |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Deployment** | Docker, Vercel, Railway |

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/nexuserp.git
cd nexuserp

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env

# Push database schema
npx drizzle-kit push

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Installation

### Prerequisites

- **Node.js** >= 20.0.0
- **PostgreSQL** >= 14.0
- **npm** >= 10.0.0

### Step-by-Step Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/nexuserp.git
   cd nexuserp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration (see [Configuration](#-configuration))

4. **Setup database**
   ```bash
   # Create PostgreSQL database
   createdb nexuserp
   
   # Push schema to database
   npx drizzle-kit push
   ```

5. **Run the application**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm run build
   npm start
   ```

---

## ⚙️ Configuration

### Required Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/nexuserp` |
| `JWT_SECRET` | Secret key for JWT tokens | `your-secret-key-min-32-chars` |

### Optional Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `3000` |
| `LOG_LEVEL` | Logging level | `debug` |
| `SMTP_HOST` | Email server host | — |
| `STRIPE_SECRET_KEY` | Stripe API key | — |

See `.env.example` for complete list.

---

## 🗄️ Database Setup

### Using Docker (Recommended)

```bash
# Start PostgreSQL container
docker-compose up -d postgres

# Push schema
npx drizzle-kit push
```

### Manual Setup

```bash
# Create database
psql -U postgres -c "CREATE DATABASE nexuserp;"

# Push schema
npx drizzle-kit push
```

### Database Schema

The application uses the following main tables:

- `companies` — Multi-tenant company data
- `users` — User accounts and authentication
- `customers` — Customer records
- `vendors` — Vendor/supplier records
- `products` — Product catalog
- `invoices` — Sales invoices
- `expenses` — Expense tracking
- `employees` — Employee records
- `projects` — Project management
- `leads` — CRM leads
- And more...

---

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/nexuserp)

### Docker

```bash
# Build and run with Docker Compose
docker-compose up -d

# Or build manually
docker build -t nexuserp .
docker run -p 3000:3000 nexuserp
```

### Railway

1. Create new project in Railway
2. Add PostgreSQL database
3. Deploy from GitHub
4. Configure environment variables

### Manual VPS Deployment

```bash
# On your server
git clone https://github.com/yourusername/nexuserp.git
cd nexuserp
npm install
npm run build
npm start
```

Use PM2 or systemd for process management.

---

## 📚 API Documentation

### Authentication

```bash
# Register
POST /api/auth/register
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "companyName": "Acme Inc"
}

# Login
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "SecurePass123"
}

# Get current user
GET /api/auth/me
Authorization: Bearer <token>
```

### Resources

All CRUD endpoints follow RESTful conventions:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/{resource}` | List all |
| POST | `/api/{resource}` | Create new |
| GET | `/api/{resource}/:id` | Get by ID |
| PUT | `/api/{resource}/:id` | Update |
| DELETE | `/api/{resource}/:id` | Delete |

Available resources:
- `/api/customers`
- `/api/vendors`
- `/api/products`
- `/api/invoices`
- `/api/expenses`
- `/api/leads`
- `/api/projects`
- `/api/employees`
- `/api/sales-orders`
- `/api/purchase-orders`
- `/api/accounting`

See [API Documentation](docs/api.md) for complete reference.

---

## 🏗 Architecture

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth pages (login, register)
│   ├── (dashboard)/       # Dashboard pages
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/            # Reusable UI components
├── db/                    # Database configuration
│   ├── index.ts          # Drizzle client
│   └── schema.ts         # Database schema
└── lib/                   # Utility functions
    ├── auth.ts           # Authentication helpers
    ├── utils.ts          # General utilities
    ├── validation.ts     # Input validation
    └── api-response.ts   # API response helpers
```

---

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) first.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) — The React Framework
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS
- [Drizzle ORM](https://orm.drizzle.team/) — TypeScript ORM
- [PostgreSQL](https://www.postgresql.org/) — Database
- [Vercel](https://vercel.com/) — Deployment Platform

---

<div align="center">

**Built with ❤️ by the NexusERP Team**

[Website](https://nexuserp.example.com) · [Documentation](docs/) · [Twitter](https://twitter.com/nexuserp)

</div>
