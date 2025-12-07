# Trip Planner AI

A Cloudflare-based travel planning application with AI generation and 3D map review mode.

## Setup Instructions

Since `npm` was not available during the setup, you must install dependencies manually.

### 1. Install Dependencies

Ensure Node.js (v18+) is installed.

```bash
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory (copy from `.env.example`):

```bash
cp .env.example .env
```

Add your Mapbox Access Token to `.env`:
```
VITE_MAPBOX_TOKEN=pk.eyJ1...
```

### 3. Database Setup (Local)

Initialize the D1 database:

```bash
npx wrangler d1 create trip-planner-db
npx wrangler d1 execute trip-planner-db --local --file=./schema.sql
```

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### 5. Backend (Pages Functions)

To test the backend locally, you use `wrangler pages dev`:

```bash
npx wrangler pages dev . -- d1=DB --ai=AI
```

## Features Implemented

- **Frontend**: React, Vite, Tailwind CSS (Dark Mode), Mapbox GL JS (3D Buildings).
- **Backend**: Cloudflare Pages Functions (`/api/projects`, `/api/ai/parse`).
- **Database**: D1 Schema for Projects, Waypoints, Photos.
- **AI**: Integration with Cloudflare Workers AI (Llama 3).
