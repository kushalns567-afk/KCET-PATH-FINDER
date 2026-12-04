# KCET Pathfinder

A full-stack web application for **Karnataka Common Entrance Test (KCET)** engineering aspirants to explore historical cutoffs, predict admission chances, compare colleges side by side, and organize KEA option entry lists.

## Features

- **College Predictor** — Estimate admission chances based on KCET rank, category, and branch preferences.
- **Cutoff Explorer** — Search and filter historical KEA cutoff ranks, inspect detailed college profiles, and add new college/cutoff entries.
- **College Compare** — Compare up to 3 engineering colleges side by side.
- **Option Entry Builder** — Build, reorder, and manage prioritized college-branch choices, with automatic cloud sync when signed in.
- **Authentication & Guest Mode** — Sign in with email/password or Google Sign-In (`VITE_GOOGLE_CLIENT_ID`), or continue in Guest Mode.
- **Offline Fallback** — Automatically falls back to bundled static dataset (`src/data/kcetData.js`) if the backend server is not running.
- **User Feedback** — Submit ratings and comments stored in SQLite.

## Tech Stack

- **Frontend:** React 19, Vite 8, Tailwind CSS v4, Lucide React, Recharts
- **Backend:** Node.js, Express, SQLite (`better-sqlite3`), JWT (`jsonwebtoken`), `bcryptjs`, `google-auth-library`

## Project Structure

```text
.
├── index.html
├── package.json
├── vite.config.js
├── public/
├── src/
│   ├── App.jsx
│   ├── api/client.js              # Centralized API client (http://localhost:5000/api)
│   ├── data/kcetData.js           # Static fallback college & cutoff dataset
│   └── components/
│       ├── AddCutoffModal.jsx
│       ├── AuthModal.jsx
│       ├── CollegeCompare.jsx
│       ├── CollegeDetailModal.jsx
│       ├── CollegePredictor.jsx
│       ├── CutoffExplorer.jsx
│       ├── FeedbackSection.jsx
│       ├── OptionEntryBuilder.jsx
│       └── SignInLanding.jsx
└── server/
    ├── index.js                   # Express app & API route registration
    ├── db.js                      # SQLite schema initialization (WAL mode)
    ├── seed.js                    # Database seeding script
    ├── middleware/auth.js         # JWT verification middleware
    └── routes/
        ├── auth.js
        ├── googleAuth.js
        ├── colleges.js
        ├── feedback.js
        ├── options.js
        └── predictions.js
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/kushalns567-afk/KCET-PATH-FINDER.git
cd KCET-PATH-FINDER
```

### 2. Configure Environment Variables

Create a `.env` file in the project root (optional, required only for Google Sign-In):

```env
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

Create a `server/.env` file for the backend:

```env
PORT=5000
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

### 3. Install Dependencies & Seed the Backend

```bash
# Install frontend dependencies
npm install

# Install backend dependencies and seed SQLite database
cd server
npm install
npm run seed
```

### 4. Run the Application

Start the backend server (from `server/`):

```bash
npm run dev
```

In a separate terminal, start the frontend dev server (from the project root):

```bash
npm run dev
```

- Frontend: `http://localhost:5173` (default Vite port)
- Backend API: `http://localhost:5000/api`
- Health Check: `http://localhost:5000/api/health`

## Available Scripts

### Frontend (project root)

- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle
- `npm run lint` — Run Oxlint
- `npm run preview` — Preview production build

### Backend (`server/`)

- `npm start` — Run server (`node index.js`)
- `npm run dev` — Run server with watch mode (`node --watch index.js`)
- `npm run seed` — Seed the SQLite database (`kcet.db`)

## API Overview

| Prefix | Purpose |
| :--- | :--- |
| `GET /api/health` | Backend & SQLite health status |
| `/api/auth` | Register, login, Google OAuth (`POST /google`), profile (`GET /me`, `PUT /profile`) |
| `/api/colleges` | List, filter, inspect, and add colleges and cutoffs |
| `/api/predict` | Rank-based college & branch predictions |
| `/api/options` | Fetch, sync (`POST /sync`), and clear saved option entries |
| `/api/feedback` | Submit and retrieve feedback statistics |

## Disclaimer

Cutoff ranks and predictor outputs are provided for reference based on historical KEA counseling rounds. Official seat allotment depends on the real-time KEA seat matrix and official option entry submissions.
