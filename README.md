# 💇‍♂️ Realdense — Hair Restoration Clinic Monorepo

<<<<<<< HEAD
Welcome to the **Realdense** repository. This is a full-stack monorepo powered by **Bun**, **Turborepo**, **Next.js 16**, and **Express 5 with Google Sheets integration**.

---

## 🎯 What This Product Does

**Realdense** is the web platform and lead-capture system for **Realdense Hair Restoration Clinic**:

- **Clinic Showcase & Procedure Pages (`apps/frentend`):** Presents hair restoration treatments (FUE, FUT, Ultra-Dense, Realdense, Crown Hair, Men's, Female, Custom Hairline, Hair Repair, and No-Shave transplants), patient results, treatment cost guidance, clinic information, and FAQs across mobile and desktop screens.
- **Patient Inquiry & Consultation Capture:** Collects consultation bookings and callback requests from the home page **Inquiry Form** (`#inquiry`), the floating **Realdense Assistant Chatbot** (quick clinic Q&A + callback requests), and consultation/hero forms across service pages.
- **Real-Time Google Sheets Lead Sync (`apps/backend`):** Validates every form submission and appends patient details (timestamp, lead ID, name, phone, email, city, preferred date, source page, and message) directly into a configured **Google Sheet** for clinic staff follow-up without requiring a separate database.
=======
Welcome to the **Realdense** repository. This is a full-stack monorepo powered by **Bun**, **Turborepo**, **Next.js 16**, and **Express.js with Prisma ORM**.
<img width="1917" height="923" alt="image" src="https://github.com/user-attachments/assets/8008f3fb-3e31-497b-b7d1-b0266cc99be0" />
>>>>>>> f0bb90f37a4d8911e3a2fcd5a8ac4b45d31b6949

---

## 🛠️ Tech Stack & Workspace Overview

- **Package Manager & Runtime**: [Bun](https://bun.sh) (`v1.3.4+`)
- **Monorepo Build System**: [Turborepo](https://turborepo.dev)
- **Frontend (`apps/frentend`)**: Next.js 16, React 19, TailwindCSS v4, Motion (`motion/react`), Lucide React
- **Backend (`apps/backend`)**: Express 5, TypeScript (`tsc` → `dist/index.js`), Zod validation, Google Sheets API (Service Account JWT)

---

## 🚀 Prerequisites

Ensure you have **Bun** installed globally:

```bash
# Verify Bun installation
bun --version
```

If you don't have Bun installed:
- **macOS / Linux**: `curl -fsSL https://bun.sh/install | bash`
- **Windows**: `powershell -c "irm bun.sh/install.ps1 | iex"`

---

## 📥 Installation & Environment Setup

Clone the repository and install all workspace dependencies from the root directory using **Bun**:

```bash
bun install
```

### Environment Variables

- **Backend (`apps/backend/.env`)** — see `apps/backend/.env.example`:
  - `PORT` (default `3001`)
  - `FRONTEND_URL` (optional comma-separated origins for CORS)
  - `GOOGLE_SHEET_ID`
  - `GOOGLE_CLIENT_EMAIL`
  - `GOOGLE_PRIVATE_KEY`
  - `GOOGLE_SHEET_NAME` (default `Sheet1`)
- **Frontend (`apps/frentend/.env.local`)** — see `apps/frentend/.env.example`:
  - `API_URL` (defaults to `http://localhost:3001`; `NEXT_PUBLIC_API_URL` is also supported as a fallback)

---

## 💻 Running the Application with Bun

### 1. Run Full Stack (Frontend + Backend Concurrently)

To start both the **Next.js Frontend** (Port `3000`) and **Express Backend** (Port `3001`) simultaneously from the monorepo root:

```bash
bun dev
```

### 2. Run Frontend Only (`apps/frentend`)

```bash
# Option A: From root using workspace filter
bun run --filter=frentend dev

# Option B: From the frontend directory
cd apps/frentend
bun dev
```
> Frontend will be running at **`http://localhost:3000`**

### 3. Run Backend Only (`apps/backend`)

```bash
# Option A: From root using workspace filter
bun run --filter=backend dev

# Option B: From the backend directory
cd apps/backend
bun dev
```
> Backend API will be running at **`http://localhost:3001`**

---

## 🔌 Backend API Endpoints (`apps/backend`)

- `GET /` — Service status message
- `GET /health` — Backend & Google Sheets configuration health check
- `POST /api/leads` — Validates lead / inquiry / consultation form payloads and appends a row to Google Sheets
- `GET /api/leads` — Fetches the latest 50 lead rows from Google Sheets

---

## 🧪 Testing & Type Checking

```bash
# Run backend unit tests
cd apps/backend
bun run test

# Check types across the monorepo
bun run check-types
```
---

## 🏗️ Production Build

To build all packages and applications for production:

```bash
# Build all workspaces
bun run build
```

To build a specific app:

```bash
# Build Frontend only
bun run --filter=frentend build

# Build Backend only (compiles TypeScript to apps/backend/dist)
bun run --filter=backend build
```

---

## 📁 Repository Structure

```text
Realdense/
├── apps/
│   ├── frentend/          # Next.js 16 Web Application (Home Inquiry Form, Chatbot, Services)
│   └── backend/           # Express 5 + Google Sheets API (Vercel-ready)
├── packages/
│   ├── eslint-config/     # Shared ESLint configuration
│   ├── typescript-config/ # Shared TypeScript configs
│   └── ui/                # Shared UI component library
├── Deployment.md          # Step-by-step deployment guide (Vercel & Render)
├── package.json           # Monorepo root script definitions
└── turbo.json             # Turborepo pipeline configuration
```

---

## 📜 Deployment Guide

For full instructions on how to deploy both the **Backend** and **Frontend** to **Vercel** (or the backend to **Render**), refer to [Deployment.md](./Deployment.md).
