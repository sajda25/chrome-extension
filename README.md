**Company:** Codetech IT Solutions  
**Name:** Sajda Sabnam  
**Intern ID:** CTIS6245  
**Domain:** MERN Stack Web Development  
**Duration:** 8 Weeks  
**Mentor:** Neela Santosh

# Productivity Tracker Chrome Extension

Productivity Tracker is a Chrome extension plus Node.js backend that helps you measure browsing time, block distracting websites, and sync productivity data securely.

## What This Project Includes

- `extension/`: Chrome extension (Manifest V3)
- `backend/`: REST API with Express + MongoDB

### Core Features

- Automatic website time tracking
- Productive vs distracting categorization
- Website blocking with custom blocked page
- Daily/weekly/monthly reporting
- Account-based cloud sync
- Work-hours-only tracking option

## Tech Stack

- Extension: Vanilla JavaScript, Chrome APIs (Storage, Alarms, Declarative Net Request)
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs

## Prerequisites

- Node.js 14+
- MongoDB (local or Atlas)
- Google Chrome

## Quick Start

1. Install backend dependencies:

```bash
cd backend
npm install
```

2. Create/update `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/productivity-tracker
JWT_SECRET=replace-with-a-strong-random-secret
```

3. Start backend:

```bash
npm start
```

4. Verify API health:

- `http://localhost:5000/api/health`

5. Load extension:

- Open `chrome://extensions`
- Enable Developer mode
- Click **Load unpacked**
- Select the `extension` folder

## How To Use

1. Click the extension icon in Chrome.
2. Open Settings and register/login.
3. Add blocked sites and site categories.
4. Browse normally; tracking runs automatically.
5. Open popup/report page to review productivity stats.
6. Use **Sync Data** to upload local data to backend.

## Screenshots

### Popup View

![Popup View](screenshots/Screenshot/popup.png)

### Report View

![Report View](screenshots/Screenshot/report.png)

## API Overview

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Tracking

- `POST /api/tracking/sync`
- `GET /api/tracking/data`
- `GET /api/tracking/today`

### Reports

- `GET /api/reports/daily`
- `GET /api/reports/weekly`
- `GET /api/reports/monthly`

### User

- `GET /api/user/profile`
- `PUT /api/user/preferences`
- `GET /api/user/stats`

## Troubleshooting

- `Route not found` on `localhost:5000`: expected. Use `/api/*` endpoints.
- Extension not tracking: ensure tracking is enabled and reload extension.
- Blocking not working: verify blocked list + blocking toggle, then refresh extension.
- Backend connection errors: check MongoDB status and `MONGODB_URI`.

## Security Notes

- Passwords are hashed with bcryptjs.
- Auth uses JWT tokens.
- Keep `JWT_SECRET` private and strong.
- Never commit real secrets to source control.
