# University Admission Query AI Chatbot

A full-stack AI-powered admission assistant built for SRM Institute of Science and Technology. The application connects a Next.js frontend with an Express backend and MySQL database, and uses Ollama for conversational admission query support.

## Features

- AI chat support for admission-related questions
- Role-based access for admins, students, and general users
- JWT authentication with Google OAuth sign-in support
- Secure user registration and login
- Admin dashboard for managing users and queries
- Responsive UI built with Next.js, React, and Tailwind CSS

## Tech Stack

- Backend: Node.js, Express, MySQL, Passport.js, JWT
- Frontend: Next.js, React, TypeScript, Tailwind CSS
- AI: Ollama integration for natural language responses
- Authentication: bcrypt, cookie-session, Google OAuth 2.0

## Repository Structure

- `backend/` - Express server, API controllers, routes, middleware
- `frontend/` - Next.js application and UI components
- `schema.sql` - MySQL schema for user and chat data
- `README.md` - Project overview and setup instructions

## Prerequisites

- Node.js 18+ installed
- MySQL server installed and running
- npm available in your terminal
- Ollama installed/configured if using AI chat features

## Setup and Run

### 1. Database

1. Open MySQL and create a database for the project.
2. Import `schema.sql` into the new database.
3. Create a `.env` file in `backend/` with the following values:

```env
DB_HOST=localhost
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=your_database_name
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
SESSION_SECRET=your_session_secret
OLLAMA_API_KEY=your_ollama_api_key
```

> Replace values with your actual database credentials and secrets.

### 2. Backend

```bash
cd backend
npm install
npm start
```

Or run in development mode with auto-reload:

```bash
npm run dev
```

The backend should start on its configured port (default is usually `http://localhost:3001`).

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the app in your browser at `http://localhost:3000`.

## Notes

- The backend expects a working MySQL connection and a properly imported database schema.
- Google OAuth requires valid Google Developer credentials and callback URL settings.
- Ollama integration depends on the installed Ollama client and API key configuration.

## Useful Commands

- `cd backend && npm install` - install backend dependencies
- `cd backend && npm start` - start backend server
- `cd frontend && npm install` - install frontend dependencies
- `cd frontend && npm run dev` - start frontend development server

## Contacts

For issues or contribution, use the repository owner contact details..
