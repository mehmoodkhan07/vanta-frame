# VantaFrame Creative Studio

> **AI-Powered Advertising. Visual Content. Creative Growth.**

VantaFrame is an elite full-stack creative agency platform engineered with Next.js 16 App Router, TypeScript, Tailwind CSS, MongoDB Atlas, Mongoose, and Cloudinary. Built strictly according to the agency PRD, TRD, Schema, and UI/UX design specifications.

---

## 🚀 Key Features

### 1. Dynamic Public Studio Experience
- **Cinematic Homepage:** Hero showcase, real-time filtered portfolio teasers, service highlights, verified client testimonials, and interactive contact funnel.
- **Dynamic Services Architecture:** Deep-dive landing pages for AI Ads, Product Commercials, Creator & Consultant Editing, Real Estate Walkthroughs, and Social Ad Suites.
- **Multi-Category Portfolio:** Live MongoDB-backed work feed featuring category filtering, industry sorting, metric highlights (e.g. ROAS lift, conversion rate), and slug-based case study detail pages.
- **Responsive & Dark-First UI:** Tailored with VantaFrame's signature palette: Void Navy (`#0B1020`), Surface Dark (`#141C2E`), Electric Blue (`#5878FF`), and Cyan Glow (`#35C7D5`).
- **SEO & Social Optimization:** Dynamic OpenGraph metadata, XML sitemap (`/sitemap.xml`), and search crawler directives (`/robots.txt`).

### 2. Private Admin CMS Dashboard (`/admin`)
- **Dashboard Metrics:** Real-time summary cards for active leads, total published projects, live services, and storage assets.
- **Portfolio Management:** Full CRUD operations with draft/publish toggling, homepage featuring, category linking, and slug generation.
- **Project Editor:** Dedicated `/admin/work/[id]/edit` suite for updating deliverables, metrics, platform tags, and hero media.
- **Media Library:** Signed Cloudinary upload integration with automated thumbnail storage, mime-type tagging, and asset registry.
- **Lead Capture & Inquiries:** Status tracking (new, contacted, qualified, proposal, archived) with internal team notes.
- **Testimonials & FAQs:** Verified client quote management and global/service question-and-answer pairs.
- **Site Settings & Audit Trail:** Global company settings and immutable security audit logs tracking every admin mutation.

### 3. Enterprise Security
- **Strict Role-Based Access Control (RBAC):** `super_admin`, `admin`, `editor`, and `analyst` permission matrices.
- **Multi-Factor Authentication (TOTP):** Native time-based one-time password support compatible with Google Authenticator / 1Password.
- **Signed Cloudinary Uploads:** Server-signed upload parameters preventing exposed secrets or unauthorized storage usage.
- **Server-Side Authorization:** Defense-in-depth security with middleware pre-routing checks and server action permission verification.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Server Actions, Dynamic Routes)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS 4
- **Database:** MongoDB Atlas via [Mongoose 9](https://mongoosejs.com/)
- **Media Engine:** [Cloudinary](https://cloudinary.com/) (Signed API uploads)
- **Authentication:** Custom Session System with Bcrypt + TOTP MFA (`otplib`)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## 📦 Getting Started

### 1. Environment Setup

Copy `.env.example` to `.env.local` and configure your credentials:

```bash
cp .env.example .env.local
```

Fill in your connection details:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/vantaframe?retryWrites=true&w=majority

# App Base URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Session Secret (generate using: openssl rand -base64 32)
BETTER_AUTH_SECRET=your_long_random_session_secret_at_least_32_characters

# Cloudinary Storage
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Seed Database Content

Populate the database with foundational agency services, portfolio case studies, sample testimonials, FAQs, and create the initial Super Admin user using credentials configured in your `.env.local`:

```bash
npm run seed
```

*(Note: Admin email & password are read exclusively from your `.env.local` file `INITIAL_ADMIN_EMAIL` and `INITIAL_ADMIN_PASSWORD`).*

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) for the public website, and [http://localhost:3000/admin](http://localhost:3000/admin) for the CMS dashboard.

### 5. Production Build

```bash
npm run build
npm start
```
