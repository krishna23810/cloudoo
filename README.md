# Oddsteal — Cloud Storage Gateway (Cloudflare R2)

> **Thoughtful software. Made without complexity.**  
> Centralized, multi-tenant developer cloud storage platform built for **oddsteal.tech**.

---

## 💡 Why This Exists

Setting up AWS S3 buckets, complex CORS policies, IAM users, and SDKs for every new app or software project is tedious.

With **Oddsteal Cloud Storage**:
1. Open the dashboard at `http://localhost:3000`.
2. Generate an API Key in 1 click (`pk_live_...`).
3. Call one single endpoint from any app, bot, or script:
   ```bash
   curl -X POST "http://localhost:5000/v1/files/upload" \
     -H "x-api-key: pk_live_your_key" \
     -F "file=@photo.png"
   ```
4. Get an instant, permanent public CDN URL:
   ```json
   {
     "success": true,
     "file": {
       "url": "https://pub-xxxxxx.r2.dev/default-project/photo.png",
       "size": 1048576,
       "mimeType": "image/png"
     }
   }
   ```

---

## 📁 Project Structure

```text
cloud/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # Database connection (Prisma / PostgreSQL)
│   │   ├── controllers/
│   │   │   ├── authController.js     # User registration, login, JWT
│   │   │   ├── projectController.js  # Workspace isolation
│   │   │   ├── apiKeyController.js   # Public key generation & revocation
│   │   │   └── fileController.js     # Upload, list, delete, storage stats
│   │   ├── middleware/
│   │   │   └── auth.js               # JWT auth & 'x-api-key' public gateway auth
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── projectRoutes.js
│   │   │   ├── apiKeyRoutes.js
│   │   │   ├── fileRoutes.js
│   │   │   └── publicApiRoutes.js    # Public /v1/files/upload for secondary apps
│   │   ├── services/
│   │   │   └── storage/
│   │   │       ├── CloudflareR2Provider.js # AWS S3 SDK connecting to Cloudflare R2
│   │   │       ├── LocalStorageProvider.js # Zero-config fallback
│   │   │       └── index.js
│   │   └── server.js                 # Main entrypoint (Nodemon-ready)
│   ├── prisma/
│   │   └── schema.prisma             # PostgreSQL schema (User, Project, ApiKey, FileRecord)
│   ├── package.json
│   └── .env
│
└── frontend/                         # React 19 + Vite 8 + Tailwind CSS
    ├── src/
    │   ├── api.js                    # API client with token & auth handlers
    │   ├── App.jsx                   # Oddsteal design system & developer portal
    │   └── index.css                 # Tailwind CSS v4 styling
    ├── package.json
    └── vite.config.js
```

---

## 🚀 Quickstart

### 1. Backend Server
```bash
cd backend
npm run dev
```
- Server starts on `http://localhost:5000` with **Nodemon** watching files.
- Health check: `http://localhost:5000/health`.

### 2. Frontend Developer Portal
```bash
cd frontend
npm run dev
```
- Dashboard runs on `http://localhost:3000`.
- Built to match the exact design language of `https://oddsteal.tech` with Tailwind CSS.

---

## 🔌 Secondary App Integration Guide

### 1. From Frontend (React / JavaScript Fetch)
```javascript
async function uploadToCloud(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("http://localhost:5000/v1/files/upload", {
    method: "POST",
    headers: {
      "x-api-key": "pk_live_your_public_key",
    },
    body: formData,
  });

  const data = await res.json();
  return data.file.url; // Instant CDN link
}
```

### 2. From Backend (Node.js Axios)
```javascript
import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';

const form = new FormData();
form.append('file', fs.createReadStream('./document.pdf'));

const response = await axios.post('http://localhost:5000/v1/files/upload', form, {
  headers: {
    ...form.getHeaders(),
    'x-api-key': 'pk_live_your_public_key',
  },
});

console.log('Stored URL:', response.data.file.url);
```
