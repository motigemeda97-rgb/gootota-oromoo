# Gootota Oromoo — Backend API (`server/`)

Express.js and MongoDB Atlas (Mongoose) backend foundation for the **Gootota Oromoo** bilingual digital archive.

## Current Milestone

Backend foundation only:
- Clean ES-module Express server structure
- Environment configuration via `dotenv`
- MongoDB Atlas connection helper via `mongoose`
- CORS configured for the local Vite frontend (`http://localhost:5173`)
- Health-check endpoint at `GET /api/health`
- Centralized 404 and error-handling middleware

*Authentication endpoints and Mongoose database models are intentionally deferred to upcoming phases.*

## Folder Structure

```text
server/
├── src/
│   ├── config/
│   │   ├── database.js       # Mongoose connect/disconnect & status helper
│   │   └── env.js            # dotenv loader & validated env configuration
│   ├── middleware/
│   │   ├── errorHandler.js   # Centralized JSON error handler
│   │   └── notFound.js       # 404 handler for unknown routes
│   ├── routes/
│   │   ├── healthRoutes.js   # GET /api/health
│   │   └── index.js          # API router mounted at /api
│   ├── utils/
│   │   └── AppError.js       # Operational HTTP error class
│   ├── app.js                # Express app setup
│   └── server.js             # Entry point & graceful shutdown
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Setup Instructions

1. **Install dependencies** (from inside `gootota-oromoo/server/`):
   ```bash
   cd server
   npm install
   ```

2. **Create your local environment file**:
   ```bash
   cp .env.example .env
   ```
   *(On Windows PowerShell: `Copy-Item .env.example .env`)*

3. **Configure environment variables in `.env`**:
   - `PORT` — API server port (default: `5000`)
   - `NODE_ENV` — `development` or `production`
   - `CLIENT_ORIGIN` — Comma-separated allowed origins for CORS (default: `http://localhost:5173,http://127.0.0.1:5173`)
   - `MONGODB_URI` — Your MongoDB Atlas connection string (from Atlas **Database → Connect → Drivers**)
   - `JWT_SECRET` — A long, random string used in upcoming auth phases (e.g., generated with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`)

   > **Security Reminder:** Never commit `.env`, never hardcode credentials, and never copy `MONGODB_URI` or `JWT_SECRET` into the React frontend (`VITE_*` variables).

4. **Start the development server**:
   ```bash
   npm run dev
   ```
   Or for a standard run:
   ```bash
   npm start
   ```

5. **Run syntax checks**:
   ```bash
   npm run check
   ```

## MongoDB Atlas Checklist

- Create a MongoDB Atlas cluster (e.g., M0 free tier for development).
- Create a dedicated database user with least-privilege access.
- Add your development IP address (or temporary access) under **Network Access**.
- Copy the Node.js driver URI into `MONGODB_URI` inside `server/.env`.

## Available Endpoints

- `GET /api/health` — Returns server status, environment, uptime, MongoDB connection status, and whether `JWT_SECRET` is configured (boolean only, never the value).

Example response when `.env` is not configured yet:

```json
{
  "status": "ok",
  "service": "gootota-oromoo-api",
  "environment": "development",
  "timestamp": "2026-12-29T09:40:00.000Z",
  "uptimeSeconds": 4,
  "database": {
    "configured": false,
    "status": "not_configured"
  },
  "authConfigured": false
}
```
