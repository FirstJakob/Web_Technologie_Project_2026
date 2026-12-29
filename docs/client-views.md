# Client views

Frontend implementation for issue #29. Sign in with a client account to access
the New Service and My Tickets navigation links. `/client` redirects to
`/client/services`. Existing role guards protect the client routes, and the API
enforces authorization and tenant isolation.

## Structure

All client code lives in `frontend/src/app/modules/client/`:

- `client.routes.ts`: the browser, service details, ticket list and ticket details routes.
- `client.models.ts`: typed API responses, ticket actions, request input and service filters.
- `client.service.ts`: tenant-aware API URLs, filter parameters and POST requests.
- `_client.scss`: shared client page styles, using the existing theme variables.
- `components/service-card/`: reusable catalog card with a decorative icon, summary and a whole-card link to service details.
- `pages/service-browser/`: search, filters, sorting and responsive service grid.
- `pages/service-details/`: service information, recent reviews and request form.
- `pages/my-tickets/`: own active and past tickets, with a refresh button.
- `pages/ticket-details/`: request details, status history, actions and review form.

Pages reuse the shared loading, error and empty-state components and request-state
helper. The shared navbar displays the client's name and links to both main views.
Router scrolling opens new pages at the top and restores the position when going back.

## Behavior

Search and filters are applied by submitting the filter form. Clear filters restores
the default catalog. Coordinate inputs are optional, manually entered, and validated
together; no browser geolocation or map is used. Filtering and sorting use the
[Client API](client-api.md).

Selecting a service opens its details. Available services can be requested with a
title, description and urgency loaded from `/tickets/options`. A successful request
opens the new ticket and displays a notification. Unavailable services remain
viewable but cannot be requested.

Ticket statuses and permitted actions come from the API. Cancellation and reopening
ask for a reason, and completion requires confirmation. Reviews are shown only when
`canReview` is true; submitted reviews are displayed on the ticket. Actions reload
the latest ticket, and a refresh button retrieves changes made by other users.
Conflicts display the backend's message and reload the current data.

The current schema has no image or terms fields. Service cards use a decorative
Material icon until images are supported by the backend. No schema or dependencies
were changed for the frontend implementation.

## Manual checks

With PostgreSQL, the API and Angular running:

1. Sign in as a client and check both navbar links. Other roles must not access the client routes.
2. Apply each service filter, including paired coordinates, then clear the filters.
3. Check invalid prices/coordinates, an empty result and API errors with retry.
4. Open an available service, submit a request, and verify its details and initial history.
5. Check that unavailable services cannot be requested.
6. Cancel a new ticket with a reason; reopen a resolved ticket with a reason.
7. Review an eligible resolved ticket and confirm completion; refresh to verify the changes.
8. Check the catalog, request form, ticket table and details on desktop and mobile widths.

AI-assisted implementation: OpenAI Codex, for issue #29. Review and understand the
code and record the session in the course's separate AI declaration.
