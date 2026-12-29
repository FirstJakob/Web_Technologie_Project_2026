# PostgreSQL development data for issue #28

## Run the seed

Use a **new, empty development database**. The seed checks for existing tenants
and writes all application rows in one transaction. A second run stops without
changing existing data. To start over, create a separate database with a new name.

1. From the repository root, start the local Compose service if needed. For the
   repository's default Compose setup, create a separate database once.

   ```powershell
   docker compose up -d postgres
   docker compose exec postgres createdb -U postgres issue28_local
   ```

2. Use Node.js 22.22.3 or later and the installed backend dependencies. For a
   first checkout, follow the [backend setup](../README.md#backend) through
   dependency installation. In your local environment set `DATABASE_URL` to the
   **new** database (default Compose host `localhost`, port `6500`, database
   `issue28_local`, schema `public`). Check the target before deploying. Use a
   separate database because existing migrations explicitly reference `public`.
3. Set `AUTH_SEED_PASSWORD` locally to a development-only value of 12–1024
   characters. All accounts use that value. Each password is hashed separately
   with the application's Argon2id function. The API also requires `JWT_SECRET`
   for login. Keep secrets out of Git.
4. From the repository root, run the following in PowerShell.

   ```powershell
   cd backend
   npm.cmd run db:deploy
   npx.cmd --no-install prisma db seed
   ```

   `db:deploy` applies the checked-in migrations and generates the Prisma client.
   All four migrations through `20261228081918_add_status_log_from_status` are
   required. The Prisma seed entry point is [seed.ts](../backend/prisma/seed.ts).
   The separate `auth:seed` command writes a local JSON file. The current API
   authenticates against PostgreSQL. Use the same database URL when starting it.
   You can remove `AUTH_SEED_PASSWORD` from the process environment after seeding.

## Accounts

### AAU

| Email | Name | Role |
|---|---|---|
| `zidarbeiter1@aau.at` | ZID Arbeiter | SERVICE_OWNER |
| `max.mustermann@aau.at` | Max Mustermann | CLIENT |
| `erika.musterfrau@aau.at` | Erika Musterfrau | MANAGER |
| `lea.berger@aau.at` | Lea Berger | CLIENT |
| `jonas.winkler@aau.at` | Jonas Winkler | CLIENT |
| `amira.yilmaz@aau.at` | Amira Yilmaz | CLIENT |
| `tobias.kern@aau.at` | Tobias Kern | CLIENT |
| `elena.koller@aau.at` | Elena Koller | CLIENT |
| `david.steiner@aau.at` | David Steiner | CLIENT |
| `mira.horvat@aau.at` | Mira Horvat | CLIENT |
| `felix.mayr@aau.at` | Felix Mayr | CLIENT |
| `sara.conti@aau.at` | Sara Conti | CLIENT |
| `paul.fuchs@aau.at` | Paul Fuchs | MANAGER |
| `nora.leitner@aau.at` | Nora Leitner | SERVICE_OWNER |
| `simon.haas@aau.at` | Simon Haas | SERVICE_OWNER |
| `ida.winter@aau.at` | Ida Winter | SERVICE_OWNER |
| `clara.hofer@aau.at` | Clara Hofer | ACCOUNTANT |
| `lukas.gruber@aau.at` | Lukas Gruber | ACCOUNTANT |

### Test Company Two

| Email | Name | Role |
|---|---|---|
| `eva.reiter@company-two.example.test` | Eva Reiter | CLIENT |
| `niko.novak@company-two.example.test` | Niko Novak | CLIENT |
| `linda.frei@company-two.example.test` | Linda Frei | CLIENT |
| `rita.gruber@company-two.example.test` | Rita Gruber | MANAGER |
| `omar.malik@company-two.example.test` | Omar Malik | SERVICE_OWNER |
| `julia.wolf@company-two.example.test` | Julia Wolf | SERVICE_OWNER |
| `leon.graf@company-two.example.test` | Leon Graf | ACCOUNTANT |

## What to try

- **AAU workload** — ZID Arbeiter has 30 tickets across all four priorities,
  including 6 assigned, 8 in progress, 3 on hold, 6 resolved and 7 closed.
  Nora Leitner has 20 and Simon Haas has 13. Ida Winter has zero assignments.
  She can still see unassigned tickets where the API permits it.
- **Second tenant** — Omar Malik has 10 tickets and Julia Wolf has 7. Use
  Omar's account to request an AAU ticket by ID and expect HTTP 404.
- **Client** — Max Mustermann owns the original “Email setup needed” ticket
  with its 4.5 rating. Lea Berger has an unreviewed resolution for “Lab
  computers receive wrong addresses”. Check “Guest network for a workshop”
  for cancellation and “External display wakes at low resolution” for reopening.
- **Manager** — Erika Musterfrau can review the AAU queue. Smartboard Support
  at AAU and Archive Migration at Test Company Two are currently unavailable.
  Existing tickets retain their service links.

## Expected database contents

| Model or field | AAU | Test Company Two | Total |
|---|---:|---:|---:|
| Tenant | 1 | 1 | 2 |
| User | 18 | 7 | 25 |
| Category | 6 | 2 | 8 |
| Service | 20 | 5 | 25 |
| Ticket | 80 | 20 | 100 |
| StatusLog | 245 | 65 | 310 |
| WorkLog | 63 | 17 | 80 |
| WorkLog.internalNotes populated | 30 | 7 | 37 |
| Review | 17 | 3 | 20 |
| SavedReport | 3 | 1 | 4 |

| Ticket status | AAU | Test Company Two | Total |
|---|---:|---:|---:|
| NEW | 12 | 3 | 15 |
| ASSIGNED | 16 | 4 | 20 |
| IN_PROGRESS | 16 | 4 | 20 |
| ON_HOLD | 8 | 2 | 10 |
| RESOLVED | 12 | 3 | 15 |
| CLOSED | 16 | 4 | 20 |

The priorities are 10 URGENT, 25 HIGH, 40 MEDIUM and 25 LOW. The 15 new
tickets and five cancellations have no owner. Cancellations go from NEW to
CLOSED with a reason. Five tickets went from RESOLVED back to IN_PROGRESS
with a client reason and retain their previous summary. In total 35 tickets
have resolution summaries.

Ticket activity uses fixed offsets from one seed time over a rolling six-month
window. The original email example keeps its December 2026 dates while its
full history fits the window. Only CLOSED tickets have `closedAt`. Each
history starts with a client-authored NEW entry with null `fromStatus`.
Use the ASSIGNED log for assignment time and the latest status or work log
for recent activity. WorkLog stores notes and materials. Review identifies
the client through its unique ticket. All reviews occur during RESOLVED,
including ten that precede client confirmation and closure.

## Accountant reports

| Author | Name | Metric | Period and filters | Shared |
|---|---|---|---|---|
| Clara Hofer | Monthly Resolution Times | AVG_RESOLUTION_TIME | 30 days, HIGH and URGENT | Yes |
| Clara Hofer | Campus Ticket Volume | TICKETS_PER_MONTH | 180 days | No |
| Lukas Gruber | Active Owner Workload | SERVICE_OWNER_WORKLOAD | 90 days, ASSIGNED, IN_PROGRESS and ON_HOLD | Yes |
| Leon Graf | Most Requested Office Services | MOST_REQUESTED_SERVICES | 120 days | Yes |

Ranges are inclusive UTC dates ending on the seed date. Metrics are strings
and filters are JSON example configurations for the future report module.

## Inspect the data

Run `npx.cmd --no-install prisma studio` from `backend` or open a SQL session
with `docker compose exec postgres psql -U postgres -d issue28_local` for the
example database. These read-only queries show the distribution, include the
owner with zero assignments and trace three sample histories.

```sql
SELECT n.name, t.status, count(*) AS tickets
FROM "Ticket" t
JOIN "User" u ON u.id = t."clientId"
JOIN "Tenant" n ON n.id = u."tenantId"
GROUP BY n.name, t.status ORDER BY n.name, t.status;

SELECT u.email, count(t.id) AS assigned
FROM "User" u LEFT JOIN "Ticket" t ON t."assigneeId" = u.id
WHERE u.role = 'SERVICE_OWNER'
GROUP BY u.email ORDER BY assigned DESC;

SELECT t.title, l."fromStatus", l.status, u.email, l.timestamp, l.description
FROM "Ticket" t
JOIN "StatusLog" l ON l."ticketId" = t.id
JOIN "User" u ON u.id = l."authorId"
WHERE t.title IN ('Email setup needed', 'External display wakes at low resolution',
                  'Guest network for a workshop')
ORDER BY t.title, l.timestamp;
```
