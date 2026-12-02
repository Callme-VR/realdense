# Realdense Monorepo — Deployment Guide

This guide provides step-by-step instructions on how to publish the **Realdense** codebase to **GitHub**, deploy the Express + Google Sheets backend to **Vercel** (or **Render**), and deploy the Next.js 16 frontend to **Vercel**.

---

## 📋 Architecture Overview

- **Repository**: Monorepo (Turbo + Bun Workspaces)
- **Frontend (`apps/frentend`)**: Next.js 16 (React 19, TailwindCSS v4) ➔ Deployed on **Vercel**
- **Backend (`apps/backend`)**: Express.js + Google Sheets API ➔ Deployed on **Vercel Serverless** (or **Render**)
- **Lead Storage**: Google Sheets (via Google Service Account OAuth2 JWT)

---

## 1. 🐙 Push Codebase to GitHub

### Step 1: Initialize Git & Commit Changes
Open your terminal in the root directory (`Realdense`) and run:

```bash
# Check status of modified files
git status

# Stage all files
git add .

# Commit changes
git commit -m "feat: configure Google Sheets backend and Vercel deployment"
```

### Step 2: Push to GitHub
1. Go to [GitHub.com](https://github.com) and create a **New Repository** named `Realdense` (or your preferred name).
2. Do **NOT** initialize with a README, `.gitignore`, or license.
3. Link your local repo and push:

```bash
# Add remote URL (replace with your actual GitHub repo URL)
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/Realdense.git

# Rename main branch (if needed) and push
git branch -M main
git push -u origin main
```

---

## 2A. ▲ Backend Deployment on Vercel (Recommended)

`apps/backend` uses Vercel's **Zero-Config Express** support (`src/index.ts` exports `default app`, compiled via `tsc` to `dist/index.js` without needing `vercel.json` rewrites).

### Step-by-Step Vercel Backend Setup:

1. **Log in to Vercel**: Go to [vercel.com](https://vercel.com/) and log in with GitHub.
2. **Add New Project**: Click **Add New...** ➔ Select **Project** and import your `Realdense` repository.
3. **Configure Project Settings**:
   - **Project Name**: `realdense-backend`
   - **Framework Preset**: `Express` *(auto-detected; or `Other`)*
   - **Root Directory**: Click **Edit** and select `apps/backend` *(⚠️ Crucial)*
   - **Build Command**: `bun run build` *(runs `tsc` -> `dist/index.js`)*
   - **Install Command**: `bun install`
4. **Set Environment Variables**:
   In the Vercel project **Settings ➔ Environment Variables**, add:
   | Key | Value / Example | Description |
   | :--- | :--- | :--- |
   | `GOOGLE_SHEET_ID` | `1AbC...` | Your Google Spreadsheet ID |
   | `GOOGLE_CLIENT_EMAIL` | `...@...iam.gserviceaccount.com` | Google Service Account client email |
   | `GOOGLE_PRIVATE_KEY` | `"-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"` | Google Service Account private key |
   | `GOOGLE_SHEET_NAME` | `Sheet1` | Target sheet tab name |
   | `FRONTEND_URL` | `https://realdense-frontend.vercel.app` | Your deployed frontend URL for CORS *(comma-separated if multiple)* |
5. **Deploy & Verify**:
   - Click **Deploy**.
   - Visit `https://<your-backend>.vercel.app/health` to confirm `backend: "running"` and `googleSheets: "configured"`.

---

## 2B. 🚀 Alternative: Backend Deployment on Render

If you prefer a dedicated persistent server instead of Vercel serverless, deploy `apps/backend` as a **Web Service** on [Render.com](https://render.com).

1. **Create New Web Service**: Click **New +** ➔ Select **Web Service** and connect your `Realdense` repo.
2. **Configure Web Service Settings**:
   - **Name**: `realdense-backend`
   - **Region**: Choose closest to your clinic / Google region (e.g., *Singapore*)
   - **Branch**: `main`
   - **Root Directory**: `apps/backend`
   - **Build Command**: `bun install`
   - **Start Command**: `bun src/index.ts`
3. **Environment Variables**: Add `GOOGLE_SHEET_ID`, `GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEET_NAME`, and `FRONTEND_URL` (plus `NODE_ENV=production`).
4. **Health Check Path**: Set **Health Check Path** to `/health`.

---

## 3. 🌐 Frontend Deployment on Vercel

Deploy `apps/frentend` as a second project on [Vercel.com](https://vercel.com).

### Step-by-Step Vercel Frontend Setup:

1. **Add New Project**: Click **Add New...** ➔ Select **Project** and import the same `Realdense` repository.
2. **Configure Project Settings**:
   - **Project Name**: `realdense-frontend`
   - **Framework Preset**: `Next.js`
   - **Root Directory**: Click **Edit** and select `apps/frentend` *(⚠️ Crucial)*
3. **Build & Output Settings**:
   - **Build Command**: `next build` (or leave default)
   - **Output Directory**: `.next` (default)
   - **Install Command**: `bun install`
4. **Set Environment Variables**:
   | Key | Value | Description |
   | :--- | :--- | :--- |
   | `API_URL` | `https://realdense-backend.vercel.app` | Your deployed backend URL (Vercel or Render, without a trailing `/`; `NEXT_PUBLIC_API_URL` also works as fallback) |
5. **Deploy**: Click **Deploy**.
   - Once deployed, copy your frontend URL (e.g., `https://realdense-frontend.vercel.app`) and update `FRONTEND_URL` in your backend Vercel/Render project settings, then redeploy the backend if you added `FRONTEND_URL`.

---

## 4. 🔄 CORS Configuration

`apps/backend/src/index.ts` reads `FRONTEND_URL` automatically:
- When `FRONTEND_URL` is set (comma-separated URLs supported), CORS allows `http://localhost:3000` plus those origins.
- When `FRONTEND_URL` is omitted, CORS allows all origins (useful for preview URLs before setting a custom domain).

---

## 🛠️ Summary & Quick Reference

| Service | Component | Source Location | Host Provider | Build Command | Start / Entry |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Frontend** | Next.js 16 Web App | `apps/frentend` | **Vercel** | `next build` | `next start` |
| **Backend** | Express + Google Sheets API | `apps/backend` | **Vercel** (or **Render**) | `bun run build` (`tsc`) | `dist/index.js` (Vercel Express) / `bun src/index.ts` (Render) |
| **Storage** | Lead Records | Google Sheets | **Google Workspace** | N/A | N/A |
| **Repository**| Monorepo | Entire Folder | **GitHub** | N/A | N/A |

---

## ⚡ Deployment Troubleshooting

1. **`googleSheets: "not_configured"` on `/health`**:
   - Confirm `GOOGLE_SHEET_ID`, `GOOGLE_CLIENT_EMAIL`, and `GOOGLE_PRIVATE_KEY` are all set in your backend environment variables, and that the spreadsheet is shared as **Editor** with `GOOGLE_CLIENT_EMAIL`.
2. **Root Directory Not Selected**:
   - Always specify `apps/backend` for the backend Vercel/Render project and `apps/frentend` for the frontend Vercel project.
3. **Mixed Content / CORS error**:
   - Ensure `API_URL` on Vercel uses `https://` without a trailing slash, and include your frontend domain in `FRONTEND_URL` on the backend.
