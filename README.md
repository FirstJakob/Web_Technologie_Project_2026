# Web Technologies Project 2026/27

## Project Overview

Multi-tenant Service Platform developed as part of the Web Technologies
course at the University of Klagenfurt (AAU).

The shared setup provides a development overview, role placeholder pages and
a REST API health check. Login uses JWT authentication and a temporary backend
JSON user store until PostgreSQL is available. The backend checks role and tenant
access; the frontend keeps the JWT in memory.

## Technology Stack

- Frontend: Angular 22, TypeScript, Router, HttpClient, Angular Material and SCSS
- Backend: Node.js, Express 5 and TypeScript
- Database: PostgreSQL (planned separately)
- Version Control: Git and GitHub

## Repository Structure

| Directory | Description |
|-----------|-------------|
| frontend/ | Angular frontend |
| backend/ | Node.js backend and REST API |
| database/ | SQL schema and seed data |
| docs/ | Project documentation |
| .github/ | GitHub configuration and templates |

## Team Members

| Role | Team Member |
|------|-------------|
| Client | TBD |
| Manager | TBD |
| Service Owner | TBD |
| Accountant | TBD |

## Development Workflow

- Create a separate branch from the latest `dev` for each task.
- Use clear and descriptive commit messages.
- Target `dev` with task pull requests. Keep `main` stable.
- Review changes before merging.
- Use GitHub Issues to organize and track tasks.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the team workflow.

## Local setup

Use Git, Node.js and npm. Angular 22 in this repository supports Node.js
22.22.3 or later in the 22.x line, 24.15.0 or later in the 24.x line,
or 26.0.0 and newer. The setup was verified with Node.js 26.12.1 and
npm 11.20.0. Each application has its own lockfile and local compiler.
A global Angular CLI installation is optional.

Open two Windows CMD terminals in the repository root. Run `npm ci` in
each application on first setup and after its lockfile changes.

### Backend

```cmd
cd backend
npm ci
```

Authentication requires local configuration. Run
`copy .env.example .env` once from `backend` if you have no existing
`.env`. Edit the local file and restart the API. Keep `.env` out of Git.

Before starting the backend, set `JWT_SECRET` to a randomly generated secret
of at least 32 bytes and `AUTH_SEED_PASSWORD` to a local development password
of at least 12 characters. Then run:

```cmd
npm run auth:seed
npm run dev
```

Run the seed command only once to create the ignored `backend/.local/auth.json`.
It refuses to overwrite an existing file. The development server watches the
TypeScript source for changes. Open [GET /api/health](http://localhost:3000/api/health)
to check the API. It returns HTTP 200 and `{"status":"ok"}`. Unknown routes return
HTTP 404 with `{"message":"Route not found"}`.

See [Authentication setup and API](docs/authentication.md) for secret generation,
development account emails, protected endpoints and PostgreSQL migration notes.

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `3000` | HTTP port from 1 to 65535 |
| `NODE_ENV` | `development` | Express environment |
| `JWT_SECRET` | Required | Secret used only by the backend to sign and verify JWTs |
| `JWT_TTL_SECONDS` | `900` | Token lifetime in seconds (1–86400) |
| `AUTH_DATA_FILE` | `.local/auth.json` | JSON file path, relative to `backend` or absolute |
| `AUTH_SEED_PASSWORD` | Required for seeding | Local password for development users; remove after seeding |

### Frontend

```cmd
cd frontend
npm ci
npm start
```

Open [the development overview](http://localhost:4200/). The Angular
development server forwards relative `/api/` requests to Express using
[`frontend/proxy.conf.json`](frontend/proxy.conf.json). If you change
`PORT`, update the proxy target and restart Angular.

The overview checks [the proxied health endpoint](http://localhost:4200/api/health)
once per visit. If the API is offline, the placeholders remain accessible.
Reload the overview after starting the API to check the connection again.

### Type checking and builds

Stop development servers with Ctrl+C. Run these commands from `frontend`.

```cmd
npm run typecheck
npm run build
```

The production frontend is written to `frontend/dist/service-platform/browser/`.
The development proxy only runs with `ng serve`.

Run these commands from `backend` to compile and start the JavaScript API.
Stop the development API first so the port is free.

```cmd
npm run typecheck
npm run build
npm start
```

## Development routes

| Route | Page |
|---|---|
| `/` | Temporary overview with links and API status |
| `/login` | Shared login form; redirects authenticated users to their role |
| `/register` | Registration |
| `/forgot-password` | Password reset request |
| `/reset-password` | New password |
| `/profile` | Shared profile |
| `/client` | Redirects to the service browser |
| `/client/services` | New Service: browse, search and filter services |
| `/client/services/:serviceId` | Service details and request form |
| `/client/tickets` | My Tickets: own current and past requests |
| `/client/tickets/:ticketId` | Ticket details, history, actions and reviews |
| `/manager` | Manager |
| `/service-owner` | Service Owner |
| `/accountant` | Accountant |
| Any other path | Page not found |

## Where to develop

- Each role owns its corresponding directory under `frontend/src/app/modules/`
  and `backend/src/modules/`. Use `client`, `manager`, `service-owner` or
  `accountant`. Replace the placeholder in the role's lazy-loaded
  `<role>.routes.ts` when adding its first page.
- Use `modules/auth` and `modules/profile` for the shared account pages.
  The temporary overview and navigation links live in `frontend/src/app/development/`.
  The navbar is in `layout/navbar`. Reusable components, models, guards,
  interceptors and services belong in `commons/`.
- Use `frontend/src/styles/_variables.scss` for colors, spacing and radii,
  `_theme.scss` for Angular Material and `frontend/src/styles.scss` for global
  typography, focus, forms, tables, `.container` and `.card`. Use Material
  `matButton="filled"` for primary actions and `matButton="outlined"` for
  secondary actions. Roboto and Material Icons are served locally.
- In `backend/src/`, register shared REST routes in `routes/` and put
  request handling shared across routes in `middleware/`. Add business
  services and data access to the relevant `domains/` directory when needed.
  Keep HTTP setup in `app.ts` and server startup in `server.ts`.

See [Client API](docs/client-api.md) for service browsing, client tickets and reviews.
See [Client views](docs/client-views.md) for the frontend structure and manual checks.
