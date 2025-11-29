# Questify Backend (Mock/Dev Server)

This folder contains a complete Node.js + Express + MongoDB backend scaffold for Questify. It includes auth (JWT), basic models for users, quests, battle-pass and pods, controllers, routes and a seed script.

Quick start

1. Copy `.env.example` to `.env` and set `MONGODB_URI` (defaults to local mongodb)

2. Install dependencies:

```bash
cd backend
npm install
```

3. Seed data (optional):

```bash
npm run seed
```

4. Start server:

```bash
npm run dev
# or
npm start
```

API overview

- `POST /api/auth/signup` { name, email, password }
- `POST /api/auth/login` { email, password }
- `GET /api/quests` - list quests
- `POST /api/quests/:id/accept` - accept a quest (auth required)
- `PATCH /api/quests/:id/complete` - complete a quest (auth required)
- `GET /api/battle-pass` - get current battle pass
- `POST /api/battle-pass/add-xp` - add xp (auth required)
- `GET /api/pods` - list pods
- `POST /api/pods` - create pod (auth required)

Notes

- This scaffold is intended for local development and prototyping. Use feature flags or MSW for client-side testing when you prefer not to run the server.
- Extend controllers to emit events, call external services (Agora, Twilio, Stripe) as needed.
