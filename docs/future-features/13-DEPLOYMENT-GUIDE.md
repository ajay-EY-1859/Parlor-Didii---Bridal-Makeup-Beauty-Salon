# 🚀 Deployment Guide

## Overview
Deploy frontend to Vercel, backend to Render, database on MongoDB Atlas.

## Architecture
```
┌─────────────┐     ┌──────────────┐     ┌──────────────┐
│   Vercel     │────▶│   Render     │────▶│ MongoDB Atlas│
│  (Frontend)  │     │  (Backend)   │     │  (Database)  │
│  React SPA   │     │  Express API │     │  parlor-didii│
└─────────────┘     └──────────────┘     └──────────────┘
```

## Step 1: MongoDB Atlas (Already Done ✅)
- Cluster: `puls-fit-gym.ewhsijt.mongodb.net`
- Database: `parlor-didii`

## Step 2: Backend on Render

### render.yaml
```yaml
services:
  - type: web
    name: parlor-didii-api
    runtime: node
    buildCommand: cd backend && npm install
    startCommand: cd backend && npm start
    envVars:
      - key: MONGO_URI
        value: mongodb+srv://bacd:abcd1234abcd@puls-fit-gym.ewhsijt.mongodb.net/parlor-didii
      - key: JWT_SECRET
        value: parlor_didii_super_secret_jwt_key_2026_fairline
      - key: NODE_ENV
        value: production
```

### Steps
1. Push code to GitHub
2. Connect Render to GitHub repo
3. Create Web Service → select backend directory
4. Set environment variables
5. Deploy → get URL like `https://parlor-didii-api.onrender.com`

## Step 3: Frontend on Vercel

### vercel.json
```json
{
  "rewrites": [
    { "source": "/api/(.*)", "destination": "https://parlor-didii-api.onrender.com/api/$1" },
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

### Steps
1. Connect Vercel to GitHub repo
2. Set `VITE_API_URL` env variable to Render backend URL
3. Deploy → get URL like `https://parlor-didii.vercel.app`

## Step 4: Custom Domain
1. Buy domain (e.g., parlordidii.com) from GoDaddy/Namecheap
2. Point DNS to Vercel
3. Enable SSL (automatic on Vercel)

## Step 5: Post-Deployment
- [ ] Run seed script on deployed backend
- [ ] Test all API endpoints
- [ ] Test login/register/booking flow
- [ ] Check mobile responsiveness
- [ ] Set up monitoring (UptimeRobot — free)

## Estimated Time: 1 day
