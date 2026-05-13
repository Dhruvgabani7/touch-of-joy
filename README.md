# Touch Of Joy - Luxury AI Beauty Parlor

A complete production-ready full-stack website for a luxury ladies' beauty parlor, featuring AI integrations, elegant animations, and a secure admin dashboard.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS v4, Framer Motion, React Hook Form, Zod
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT Auth
- **Features:** Dark/Light Mode, Custom Cursor, AI Chatbot (Mock), Full Responsive Design, Admin Dashboard

## Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas URI)

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory based on `.env.example`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/touchofjoy
JWT_SECRET=your_super_secret_key
OPENAI_API_KEY=your_openai_key # Optional for real AI
```

Start the backend server:
```bash
npm run dev # or node server.js
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```
Start the frontend development server:
```bash
npm run dev
```

## Features
- **AI Beauty Advisor:** Chatbot that provides personalized recommendations based on skin and hair types.
- **Admin Dashboard:** Secure portal to view appointment bookings and contact messages (Default Login: `admin` / `password123`).
- **Luxury UI:** Built with Framer motion, implementing glassmorphism, smooth scrolling, and custom cursors.

## Deployment
- **Frontend:** Ready to be deployed on Vercel. Ensure environment variables (`VITE_API_URL`) are set.
- **Backend:** Ready to be deployed on Render or Railway. Set `MONGO_URI` and `JWT_SECRET`.
