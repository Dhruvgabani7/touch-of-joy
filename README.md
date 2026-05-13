# Touch Of Joy - Luxury AI Beauty Parlor

A complete production-ready full-stack website for a luxury ladies' beauty parlor, featuring AI integrations, elegant animations, and a secure admin dashboard.

## Live Links
- **Frontend:** https://touch-of-n8l4i4yf2-dhruvgabani7s-projects.vercel.app
- **Backend API:** https://touch-of-joy-backend.onrender.com

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS v4, Framer Motion, React Hook Form, Zod
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT Auth
- **Features:** Dark/Light Mode, Custom Cursor, AI Chatbot (Mock), Full Responsive Design, Admin Dashboard

## Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB Atlas account (for cloud DB)

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file based on `.env.example`:
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key
CLIENT_URL=https://your-vercel-frontend.vercel.app
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```
Create a `.env` file based on `.env.example`:
```env
VITE_API_URL=https://your-render-backend.onrender.com
```
For local development, use:
```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:
```bash
npm run dev
```

## Architecture
```
Frontend (Vercel) ↔ Backend (Render) ↔ MongoDB Atlas
```

## Features
- **AI Beauty Advisor:** Chatbot with personalized recommendations
- **Admin Dashboard:** Secure portal (Default: `admin` / `password123`)
- **Luxury UI:** Glassmorphism, smooth scrolling, custom cursors
- **Production CORS:** Secure origin whitelisting

## Environment Variables

### Backend (set on Render)
| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for JWT tokens |
| `CLIENT_URL` | Vercel frontend URL |
| `PORT` | Server port (default: 5000) |

### Frontend (set on Vercel)
| Variable | Description |
|---|---|
| `VITE_API_URL` | Render backend URL |