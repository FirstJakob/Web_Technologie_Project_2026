# Web Technologies Project 2026/27

## Project Overview

Multi-tenant Service Platform developed as part of the Web Technologies
course at the University of Klagenfurt (AAU).

The shared setup provides a development overview, placeholder pages and
a REST API health check. Both applications run without PostgreSQL.
Authentication and role permissions are planned for separate issues.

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
npm run dev
```

The development server watches the TypeScript source for changes.
Open [GET /api/health](http://localhost:3000/api/health) to check the API.
It returns HTTP 200 and `{"status":"ok"}`. Unknown routes return HTTP 404
with `{"message":"Route not found"}`.

The defaults work without a configuration file. To override them, run
`copy .env.example .env` once from `backend` if you have no existing
`.env`. Edit the local file and restart the API. Keep `.env` out of Git.

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `3000` | HTTP port from 1 to 65535 |
| `NODE_ENV` | `development` | Express environment |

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
| `/login` | Login |
| `/register` | Registration |
| `/forgot-password` | Password reset request |
| `/reset-password` | New password |
| `/profile` | Shared profile |
| `/client` | Client |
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
