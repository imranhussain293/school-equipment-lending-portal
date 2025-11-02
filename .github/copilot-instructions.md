```instructions
## Quick orientation — what this repo is

- Two-part app: React client in `client/` (Create React App) and a minimal Express backend in `server/`.
- Client entry: `client/src/index.js` -> `client/src/App.js` (routes: `/` -> `AuthPage`, `/student`, `/staff`, `/admin`).
- Server entry: `server/server.js` (listens on port 3001). Key endpoints:
  - POST `/api/signup`  — body { username, password, role }
  - POST `/api/login`   — body { username, password } -> returns { token, role }
- Logging: `server/logger.js` uses winston and writes `server.log`.

## How to run (dev)

- Client:
  1. cd `client` && npm install
  2. npm start (CRA dev server on 3000)
- Server:
  1. cd `server` && npm install
  2. node server/server.js (listens on 3001)

Note: the client calls `http://localhost:3001` directly (see `client/src/AuthPage.js`).

## Key code patterns & repo-specific gotchas

- Dependency placement: `client/src/AuthPage.js` imports `axios`, but `axios` is currently only in the root `package.json`. Install `axios` inside `client/` (`cd client && npm i axios`) to avoid module-resolution issues when running the client.
- Auth is simulated: server stores users in an in-memory `users` array and returns a static token (`'dummy-token'`). The client stores it in `localStorage` under `token`. There is no DB or JWT verification.
- Error response shape: client error handlers expect `{ message }` from the server (see `AuthPage` catch blocks). Follow this shape when adding server-side errors.
- Routing & views: to add a page, create a component in `client/src/` and register a <Route> in `client/src/App.js`.

## Quick examples (common edits)

- Change backend URL: update both axios calls in `client/src/AuthPage.js` (signup and login).
- Add server route: implement in `server/server.js` and add `logger.info('...')` (see `logger.js`).

## Files to inspect first

- `client/src/AuthPage.js` — login/signup flow, axios usage, localStorage token
- `client/src/App.js` — app routes
- `server/server.js` — API endpoints and in-memory `users`
- `server/logger.js` — winston configuration (writes `server.log`)

If you'd like, I can make one of these small follow-ups:
- Move `axios` to `client/package.json` and run the client to validate.
- Add a `start` script to `server/package.json` (e.g. "start": "node server.js") and validate server startup.

Tell me which fix you'd prefer and I'll implement it and run a quick validation.

```
## Quick orientation — what this repo is

- This repo is a small two-part web app: a React client in `client/` (Create React App) and a minimal Express backend in `server/`.
- Client routes (React Router) live in `client/src/` — entry is `client/src/index.js` -> `client/src/App.js` which mounts these views: `AuthPage`, `StudentView`, `StaffView`, `AdminView`.
- Backend is `server/server.js`. It exposes two API endpoints used by the client: `POST /api/signup` and `POST /api/login` (port 3001). Logging is in `server/logger.js` (winston).

## Key workflows (how to run / dev commands)

- Start the client:

  1. cd into `client` and install: `npm install`
  2. Start: `npm start` (uses `react-scripts start`).

- Start the server (no `start` script is defined):

  - From repo root or server folder run: `node server/server.js` (ensure `server/package.json` deps are installed: `cd server && npm install`).

Notes: the client expects the backend at `http://localhost:3001` (see `client/src/AuthPage.js`).

## Important project-specific details for AI edits

- Dependency placement: `client/src/AuthPage.js` imports `axios`, but `client/package.json` does not list `axios`; root `package.json` contains `axios`. That means dependency resolution depends on where `node_modules` is installed. When modifying or adding dependencies, prefer adding them to `client/package.json` (or run `npm install` at root and in `client`) to avoid missing-module errors.

- Authentication is simulated: server returns a static token (`'dummy-token'`) and the client stores it in `localStorage` under key `token` (see `client/src/AuthPage.js`). There is no JWT verification or persistent DB — tests or feature work should account for that.

- Server uses in-memory `users` array (in `server/server.js`): user data will be lost on restart. Any work that assumes persistent users must add a datastore.

## Files to reference for common tasks (examples)

- To see the login flow and network calls: `client/src/AuthPage.js` — uses `axios.post('http://localhost:3001/api/signup', ...)` and `axios.post('http://localhost:3001/api/login', ...)`.
- Backend endpoints and simple validation: `server/server.js` (search for `/api/signup` and `/api/login`).
- Logging configuration: `server/logger.js` (winston writes to console and `server.log`).

## Editing patterns & conventions discovered here

- UI routing: top-level routes are defined in `client/src/App.js`. When adding new pages, register the route in `App.js` and add a matching view component in `client/src/`.
- Small, single-purpose view files: `AdminView.js`, `StaffView.js`, `StudentView.js` are extremely small — expand them with state/hooks for realistic UI work.
- Error handling pattern: the client expects backend responses with `{ message }` on errors and checks `err.response.data.message` in catches. Mirror this shape when adding server-side error responses.

## What to avoid changing without follow-up

- Do not assume authentication middleware exists. Any changes that add protected endpoints must also update client navigation and token handling.
- Avoid moving `axios` only into root `package.json` without also updating `client/package.json` — CI or contributor environments may run `npm install` in `client` only.

## Quick examples to cite in PRs

- Change a network URL in `AuthPage`: update both `signup` and `login` calls.
- To add server logging for a new route: `const logger = require('./logger'); logger.info('...');` — follow existing timestamped format.

## Where to look next (investigation pointers)

- If adding persistent users: create a small `data/` module or add a DB and update `server/server.js` to use it. Search for the single in-memory `users` array in `server/server.js`.
- If client build issues appear (missing `axios`), run `npm install axios` inside `client/` and re-run `npm start`.

---
If any section is unclear or you'd like me to make the dependency fix (move `axios` into `client/package.json` or add a `start` script to `server/package.json`), tell me which change you prefer and I will implement it and run a quick validation.
