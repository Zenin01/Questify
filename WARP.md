# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project overview

Questify is a premium community Q&A and mentoring platform. This repo contains:

- A **React + TypeScript SPA** (primary entrypoint) under `src/` with Tailwind CSS, Framer Motion, React Router v6, and Redux Toolkit.
- A **Node.js + Express + MongoDB backend scaffold** under `backend/` for real APIs.
- A **pure HTML/CSS/JS frontend** under `html/` that mirrors the SPA flows and is designed to talk to any REST backend.

Unless explicitly asked otherwise, assume the React SPA in `src/` is the main target for feature work.

## Common commands

All commands assume the repo root as the working directory unless noted.

### Frontend (React SPA)

- Install dependencies (root):
  ```bash
  npm install --legacy-peer-deps
  ```
- Start development server (SPA):
  ```bash
  npm start
  ```
  The app is typically available at `http://localhost:3001` in this setup.
- Build production bundle:
  ```bash
  npm run build
  ```

### Backend API (Node + Express)

From the `backend/` folder:

- Install dependencies:
  ```bash
  cd backend
  npm install
  ```
- Seed initial data (optional):
  ```bash
  npm run seed
  ```
- Run the API server in watch mode (recommended for development):
  ```bash
  npm run dev
  ```
- Run the API server in normal mode:
  ```bash
  npm start
  ```

The frontend `package.json` is configured with `"proxy": "http://localhost:4001"`, so when the backend is running on that port the SPA can call it without manual CORS handling in development.

### Static HTML frontend (optional)

The `html/` directory contains a self-contained HTML/CSS/JS implementation of the app. To serve it locally you can use any static file server, for example:

```bash
python -m http.server 8000
# then open http://localhost:8000/html/index.html
```

Only work in `html/` if the user explicitly references the pure HTML build.

### Testing

Tests are driven by Create React App’s Jest setup:

- Run the full test suite (watch mode):
  ```bash
  npm test
  ```
- Run tests with coverage:
  ```bash
  npm test -- --coverage
  ```
- Run a single test file:
  ```bash
  npm test -- FileName.test.tsx
  ```

### Linting, formatting, and type checks

Some commands are documented in `SETUP.md` and may require the corresponding tools to be installed (locally or globally):

- Type-check without building:
  ```bash
  npx tsc --noEmit
  ```
- Lint source files (auto-fix where possible):
  ```bash
  npx eslint src --fix
  ```
- Format code with Prettier:
  ```bash
  npx prettier --write .
  ```

## High-level architecture

### Frontend SPA (`src/`)

**Entry and app shell**

- `src/index.tsx` bootstraps React, wraps the app with Redux `Provider` and `BrowserRouter`, wires in global styles from `src/styles/index.css`, and conditionally starts **MSW** (Mock Service Worker) via `src/mocks/browser.ts` when `NODE_ENV === 'development'` and the `useMocks()` feature flag is true.
- `src/App.tsx` defines the main application shell:
  - Uses React Router v6 with `Routes`/`Route` and `Navigate` for routing and redirects.
  - Wraps routes with `AnimatePresence` and a `PageContainer` (Framer Motion) for consistent page transitions.
  - Uses `ProtectedRoute` to gate authenticated routes; unauthenticated users are redirected to `/login`.
  - Shows or hides the global chrome (header, footer, dock, journey pulse, focus mode toggle) based on auth state and current route.
  - Implements a command-palette-style **Quick Navigator** (⌘/Ctrl+K) via `QuickNavigator` and `QuickNavItem` definitions.
  - Tracks per-route progress/velocity via `useRouteVelocity` and renders `PageProgressBar` plus a subtle `PageTransitionOverlay` during navigation.

**Routing and pages**

Core routes (all under `src/pages/`) include:

- `/login`, `/signup`, `/forgot-password` – auth flows, not wrapped in the main chrome.
- `/home`, `/chat`, `/communities`, `/questions`, `/profile` – the original community and Q&A experiences.
- `/mentors` (**Mentor Mesh**), `/safe-voice` (**SafeVoice**), `/quests` (**QuestBoard**), `/battle-pass`, `/voice` (**VoiceLounge**), `/wallet` – additional verticals (mentoring, mental health support, gamified quests & battle pass, real-time voice rooms, monetization).

All of these use shared layout chrome from `components/` and share visual language (glassmorphism, gradient backgrounds) defined in global styles.

**Global layout and chrome (`src/components/`)**

- `Header` and `Footer` provide the primary navigation and site footer when the user is authenticated and not on an auth-only route.
- `ProtectedRoute` centralizes auth gating logic so that route-level components can assume an authenticated user.
- `ExperienceDock`, `JourneyPulse`, and `FocusModeToggle` create an always-on engagement layer around the main content (dock-style shortcuts, progress/insight visualizations, and a focus mode that hides chrome).
- `QuickNavigator` and `PageProgressBar` implement global navigation/search and lightweight progress feedback across pages.

When extending the UI, prefer to plug new pages into this existing chrome and routing system instead of inventing new top-level entrypoints.

**State management (`src/store/` and slices)**

Redux Toolkit is used for app-wide state, with a **domain-oriented slice per feature** wired together in `src/store/index.ts`:

- `authSlice` – authentication, signup/login flows, in-memory user profile with rich metadata (role, institution, mentor availability, profile completion, verification state, etc.). Exposes async thunks like `loginUser` and `signupUser`, simulating latency and validation.
- `chatSlice` – chat rooms, messages, reactions, online status, and unread counts for the Discord-style messaging experience.
- `mentorSlice` – data for Mentor Mesh (mentors, relationships, availability, recommendations).
- `safeVoiceSlice` – anonymous story and support flows for SafeVoice.
- `postsSlice` – main feed and question/answer style content.
- `questSlice` and `battlePassSlice` – gamified quests, XP, and progression for the battle pass.
- `podSlice` – pod/cohort-style groupings.
- `monetizationSlice` – wallet, pricing, and monetization-related state.

All slices are combined via `configureStore` in `src/store/index.ts`, which also exports the `RootState` and `AppDispatch` types. When adding new global state, follow the existing pattern: create a slice file, register it in `store/index.ts`, and use typed hooks (`useAppSelector`, `useAppDispatch`) from `src/hooks`.

**API layer, mocks, and feature flags**

- `src/utils/features.ts` defines simple runtime feature flags (currently just `useMocks`) via a global `window.__FEATURES__` object. This is used in `index.tsx` to decide whether to start MSW.
- `src/mocks/` contains MSW handlers (see `mocks/browser.ts` and associated handler definitions). In development, when mocks are enabled, all network traffic for configured endpoints is intercepted and served from these handlers.
- There is also a traditional mock API helper under `src/utils/api.ts` documented in the README/SETUP guides; in practice you should **prefer MSW handlers** for new mocked endpoints, or call the real backend if `backend/` is in use.

When wiring new data flows:

1. Decide whether the feature should use MSW mocks, the Express backend, or both.
2. Add or update handlers in `src/mocks` for the MSW path.
3. Optionally mirror the same routes in `backend/` to keep the contract aligned.

**Styling and animations**

- `src/styles/index.css` is the tailwind entry and also defines the core design tokens (CSS custom properties for `--primary-color`, `--secondary-color`, `--accent-color`, backgrounds, glassmorphism surfaces, and animation primitives).
- Components and pages rely on Tailwind utility classes plus these CSS variables; animations and transitions are composed with Framer Motion at the component/page level.

When adjusting visual design, prefer updating design tokens and shared utility classes instead of hardcoding colors or layout in individual components.

### Backend (`backend/`)

The backend is a **Node.js + Express + MongoDB** scaffold intended for local development and future productionization:

- Entry point: `backend/src/server.js`.
- Configuration via `.env` (copy from `.env.example`), most importantly `MONGODB_URI`.
- Core domains mapped to REST endpoints:
  - `/api/auth` – signup/login with JWT-based auth.
  - `/api/quests` – quest listing and state transitions (accept, complete).
  - `/api/battle-pass` – battle pass progression and XP.
  - `/api/pods` – pod management (listing and creation).
- Logging, security, and validation via `morgan`, `helmet`, `cors`, and `express-validator`.

This server is **not required** for the mocked SPA to function but is the right place to implement real APIs once you connect to a database.

### Pure HTML frontend (`html/`)

The `html/` directory is a fully converted static frontend that mirrors the React SPA features using plain HTML/CSS/JS:

- `html/index.html` – main multi-section app (home, login, communities, chat, profile, questions, SafeVoice, Mentor Mesh, etc.).
- `html/assets/styles.css` – all styling, responsive layout, glassmorphism, and theme.
- `html/assets/scripts.js` – view logic, state management, and API integration (configurable via a `CONFIG.API_BASE_URL` constant).
- Supporting docs like `html/QUICKSTART.md` and `html/BACKEND_INTEGRATION.md` describe the exact REST contracts expected from a backend.

Treat this as a separate deliverable: only modify it when a request explicitly targets the HTML build or the backend integration contract documents.

## How to approach changes as Warp

- **Clarify target surface first**: confirm whether a task applies to the React SPA (`src/`), the Express backend (`backend/`), or the static HTML build (`html/`). Many features exist in both the SPA and HTML layers.
- **Follow existing domain boundaries**: for new functionality, prefer adding or extending Redux slices and MSW/Express routes that match the existing domain model (auth, chat, mentors, SafeVoice, quests/battle-pass, pods, monetization) rather than introducing unrelated global state.
- **Respect auth gating and chrome behavior**: new authenticated pages should usually be routed within the `ProtectedRoute` block in `App.tsx` and participate in the shared chrome (Header, Footer, ExperienceDock, JourneyPulse, FocusModeToggle) and page transition patterns.
- **Keep mocks and backend in sync**: when changing API contracts, update both MSW handlers (`src/mocks`) and backend routes/controllers (`backend/`) as appropriate, and adjust any helper functions in `src/utils/api.ts` or `html/assets/scripts.js` that talk to these endpoints.
