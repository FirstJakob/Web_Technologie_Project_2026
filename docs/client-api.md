# Client API

Backend support for issue #29. All paths below start with
`/api/tenants/:tenantId` and require `Authorization: Bearer <accessToken>`.
The tenant ID must match the authenticated user's tenant. New endpoints require
the `CLIENT` role. The existing ticket detail and transition endpoints retain
their existing role permissions.

## Endpoints

| Method | Path | Response |
| --- | --- | --- |
| GET | `/categories` | Categories with at least one visible service |
| GET | `/services` | Visible services in the current tenant, with filters described below |
| GET | `/services/:serviceId` | Service details, average rating, review count and five latest reviews |
| GET | `/tickets/options` | Allowed status values and urgency values (`priorities`) for the UI |
| GET | `/tickets` | The current client's tickets, most recently updated first |
| POST | `/tickets` | Create a ticket; returns HTTP 201 and a `Location` header |
| GET | `/tickets/:ticketId` | Ticket details, status history, allowed actions and review eligibility |
| POST | `/tickets/:ticketId/transitions` | Existing endpoint for cancellation, reopening and confirmation |
| POST | `/tickets/:ticketId/reviews` | Submit one review for an owned, resolved ticket; returns HTTP 201 |

List endpoints return JSON arrays. Ticket creation, detail, transitions and review
submission return a ticket object. Errors use `{ "message": "..." }`.

## Service browsing

`GET /services` accepts these optional query parameters. Omit unused filters.

| Parameter | Meaning |
| --- | --- |
| `search` | Case-insensitive match in service name or description; at most 200 characters |
| `categoryId` | Positive category ID |
| `availability` | `true` or `false`; omitted means both |
| `minPrice`, `maxPrice` | Nonnegative price bounds, inclusive |
| `minRating` | Minimum average rating between 0 and 5; unrated services do not match |
| `latitude`, `longitude` | Manually entered client coordinates; must be supplied together |
| `maxDistanceKm` | Optional nonnegative distance limit; requires coordinates |
| `sort` | `name` (default), `price-asc`, `price-desc`, `rating-asc` or `rating-desc` |

Coordinates must be within latitude -90 to 90 and longitude -180 to 180.
When supplied, services without valid coordinates or outside their configured
coverage radius are excluded. Services without a coverage radius have no coverage
limit; `maxDistanceKm` can still restrict them. Distance uses the Haversine formula.
The current seed's latitude of `123.123` is invalid, so that service will not appear
when proximity filtering is enabled until its coordinates are corrected.

Service objects include `id`, `name`, `description`, numeric `price`,
`availability`, `category: { id, name }`, `latitude`, `longitude`,
`coverageRadiusKm`, `averageRating` and `reviewCount`. Browser results also include
`distanceKm`, which is null when no client coordinates were supplied.
Unrated services have a null average and appear last when sorting by rating.
Service details add `recentReviews`, each with `id`, `rating`, `comment`,
`createdAt` and `authorName`.

Filtering and sorting operate on the tenant's visible catalog in memory. Pagination
and large-dataset optimizations are outside this basic implementation.
The existing schema has no service image or terms fields; these endpoints do not
invent values for them.

## Creating a ticket

```json
{
  "serviceId": 1,
  "title": "Help setting up email",
  "description": "I cannot connect my email account on my laptop.",
  "priority": "HIGH"
}
```

Use the urgency values returned by `/tickets/options`. Title is required and limited
to 200 characters; description is required and limited to 2000 characters.
Text is trimmed. The authenticated user supplies the client and tenant identity;
client-provided identity, assignee and status fields are not used.

Only visible, available services in the client's tenant can be booked. Missing,
hidden or other-tenant services return HTTP 404. Unavailable services return HTTP
409. Creation stores a `NEW` ticket, its opening time and an initial status log in
one transaction.

## Ticket tracking and actions

Ticket list entries contain `id`, `title`, `service: { id, name }`, `priority`,
`status`, `openedAt` and `updatedAt`. All own tickets are included, including
resolved and closed tickets. `updatedAt` uses the latest status log, opening/closing
time or review submission time. Dates are ISO strings, or null for missing legacy dates.

Details additionally include `tenantId`, `clientId`, `assigneeId`,
`assignee: { id, name }` (or null), `description`, `closedAt`, `cancelReason`,
`reopenReason`, `resolutionSummary`, `review`, `statusLogs`, `allowedActions`
and `canReview`. Status logs are newest first and include `fromStatus`, `status`,
`description`, `timestamp` and the author's ID/name when available. Private work
logs, internal notes, user emails and password hashes are not included.

Render the status and `allowedActions` returned by the backend. Each allowed action
contains `action`, `toStatus` and `requires`. The UI must not invent transitions.
For example, cancel a new ticket with:

```json
{ "toStatus": "CLOSED", "reason": "I no longer need this service." }
```

Reopen a resolved ticket with:

```json
{ "toStatus": "IN_PROGRESS", "reason": "The original problem still occurs." }
```

Confirm completion with `{ "toStatus": "CLOSED" }` when that action is allowed.
Invalid statuses or transitions return HTTP 409. Missing required reasons return
HTTP 400. Tickets belonging to another tenant return HTTP 404; another client's
ticket in the same tenant returns HTTP 403.

## Reviews

Submit this body to `/tickets/:ticketId/reviews`:

```json
{ "rating": 4.5, "comment": "Helpful and quick support." }
```

Rating must be a finite JSON number between 1 and 5; fractional ratings are allowed.
A written comment of 1–2000 characters is required. Only the ticket's client may
submit a review while the ticket is `RESOLVED`, and only one review is allowed per
ticket. `canReview` indicates eligibility. Submission returns the updated ticket,
does not close it, and makes `canReview` false. Ineligible or duplicate submissions
return HTTP 409. A transaction protects eligibility against concurrent reviews and
status changes.

## Local verification

Use the database setup in `database/databaseSetup.md`, apply the existing
migrations and generate the Prisma client before running the API. No new schema or
migration is required by these endpoints. Existing data and credentials are reused.

Manual checks should cover catalog filters, booking, ticket history, cancellation,
reopening, duplicate reviews, wrong-role access and access across tenants/clients.
AI-assisted implementation: OpenAI Codex, for issue #29. The student must review
and understand the implementation and include this session in the course's separate
AI declaration.
