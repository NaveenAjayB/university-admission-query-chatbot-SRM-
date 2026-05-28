# SRM Admission Query AI Chatbot

An AI-powered admission assistant for SRM Institute of Science and Technology, Kattankulathur. Built with Next.js, Express, MySQL, and Ollama (llama3), it answers queries about courses, fees, hostel, placements, scholarships, and the SRMJEEE process.

## Features

- Conversational AI with embedded SRM KTR knowledge base (fees, placements, hostel rates, SRMJEEE dates, scholarships)
- Per-user conversation memory — AI recalls context across messages in a session
- Role-based access: Admin, Student, General Enquiry
- Real Google OAuth 2.0 sign-in (server-side ID token verification)
- JWT authentication with bcrypt-hashed admin credentials
- Rate limiting: auth (10/15 min), guest (5/15 min), chat (30/min)
- Input sanitization — HTML stripping before DB storage
- DB performance indexes on all hot query paths
- Auto-purge of guest conversation memory after 7 days (MySQL event)
- Next.js App Router error boundaries (page-level + root-level)
- Responsive UI — Tailwind CSS v4, React 19

## Tech Stack

| Layer | Stack |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS v4 |
| Backend | Node.js, Express, MySQL (mysql2), JWT, bcrypt |
| AI | Ollama (llama3) with graceful DB-only fallback |
| Auth | Google OAuth 2.0 (`google-auth-library`), JWT |
| Rate Limiting | `express-rate-limit` |

## Repository Structure

```
.
├── backend/
│   ├── controllers/        ← authController, chatController (SRM knowledge base)
│   ├── middleware/         ← rateLimiter.js, sanitize.js
│   ├── routes/             ← authRoutes, chatRoutes
│   ├── config/             ← db.js (MySQL pool)
│   └── server.js
├── frontend/
│   ├── src/app/            ← Next.js App Router pages
│   │   ├── chat/page.tsx   ← Main chat UI
│   │   ├── login/page.tsx  ← Login (Student + General + Admin tabs)
│   │   ├── error.tsx       ← Page-level error boundary
│   │   └── global-error.tsx← Root-level fatal error boundary
│   └── src/context/        ← AuthContext with GoogleOAuthProvider
├── migrations/
│   ├── 001_add_indexes_and_memory.sql  ← DB indexes + conversation_memory table
│   └── 002_set_admin_password.js       ← Bcrypt admin password migration
├── schema.sql
└── .gitignore
```

## Prerequisites

- Node.js 18+
- MySQL 5.7+ or 8.x (event scheduler enabled)
- Ollama with llama3 model pulled (`ollama pull llama3`)
- Google Cloud OAuth 2.0 Web Client credentials

## Setup

### 1. Database

```sql
-- Create DB and import schema
mysql -u root -p -e "CREATE DATABASE university_admission_db;"
mysql -u root -p university_admission_db < schema.sql

-- Run performance migration (indexes + memory table)
mysql -u root -p university_admission_db < migrations/001_add_indexes_and_memory.sql

-- Enable MySQL event scheduler (required for guest memory auto-purge)
mysql -u root -p -e "SET GLOBAL event_scheduler = ON;"
```

### 2. Backend environment

Create `backend/.env`:

```env
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=university_admission_db
PORT=5000
FRONTEND_URL=http://localhost:3000
SESSION_SECRET=your_session_secret
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=llama3
```

Set the admin password (run once from `backend/`):

```bash
node ../migrations/002_set_admin_password.js YourAdminPassword
```

### 3. Frontend environment

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
```

### 4. Google OAuth setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/) → APIs & Services → Credentials
2. Create an **OAuth 2.0 Web Client**
3. Add `http://localhost:3000` to Authorized JavaScript origins
4. Copy the Client ID into both `.env` files above

### 5. Run

```bash
# Backend
cd backend && npm install && npm start

# Frontend (separate terminal)
cd frontend && npm install && npm run dev
```

Open `http://localhost:3000`.

## Default Admin Login

| Field | Value |
|---|---|
| Username | `naveen` (or the `name` column value of admin in DB) |
| Password | Set via `002_set_admin_password.js` |

## Rate Limits

| Endpoint | Limit |
|---|---|
| `POST /api/auth/*` | 10 requests / 15 min per IP |
| `POST /api/auth/general-access` | 5 requests / 15 min per IP |
| `POST /api/chat` | 30 requests / min per IP |

## SRM Knowledge Base (Built-in)

The chatbot has embedded, up-to-date data for:
- **SRMJEEE 2026** — Phase 1 (Apr 23–28), Phase 2 (Jun 10–15), Phase 3 (Jul 4–5)
- **Tuition fees 2025-26** — CSE ₹4.5L/yr, AI/ML ₹4.75L/yr, ECE ₹3.75L/yr, and more
- **Hostel fees** — AC attached 2-sharing ~₹3.15L/yr to Non-AC non-attached ~₹1.23L/yr
- **Placements** — ₹65 LPA highest, ₹6.68 LPA avg, 14,030+ cumulative offers
- **Scholarships** — Rank-based tiers from 100% to 25% tuition waiver
- **Rankings** — NIRF #14 Engineering, NAAC A++

## Contact

Repository owner: [NaveenAjayB](https://github.com/NaveenAjayB)
