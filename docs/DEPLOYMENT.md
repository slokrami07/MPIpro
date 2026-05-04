# Deployment Guide

## Prerequisites
- MongoDB Atlas (or local)
- Node.js 18+

## Frontend (Vercel)
1. Push to GitHub.
2. Connect to Vercel.
3. Root Directory: `frontend`.
4. Env Var: `VITE_API_URL` = your backend URL.

## Backend (Render)
1. Connect GitHub repo.
2. Root Directory: `backend`.
3. Env Vars:
   - `MONGO_URI`: Atlas URI.
   - `FRONTEND_URL`: Your Vercel URL.
   - `BASE_URL`: Your Vercel URL (for QR links).
   - `PORT`: 10000.

## MongoDB Atlas
- Whitelist `0.0.0.0/0`.
- Create a DB user with `readWrite`.
