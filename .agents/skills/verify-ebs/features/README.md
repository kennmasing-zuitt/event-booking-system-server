# Event Booking System server feature map

One file per API feature: what it is, how a client reaches it, how to drive it with `npm run verify`, and what proves it works. Agents read this before verifying a change. Keep it current: a card that adds, moves or removes a route updates this table and the feature file, and adds a step to a flow in `scripts/verify/project.mjs`. `npm run verify -- map-check` fails when a mounted route is missing here or from every flow, when a row names a route the app does not mount, or when a feature file is missing a section.

Routes are `METHOD path` as the app mounts them with `NODE_ENV=test` (map-check reads them from the source). The example routes exist only in that mode.

| Route                        | Feature                          | Tickets     |
| ---------------------------- | -------------------------------- | ----------- |
| `GET /health`                | [Health check](health.md)        | Boilerplate |
| `POST /api/v1/auth/register` | [Registration](auth-register.md) | BE-018      |
| `GET /api/v1/example`        | [Example module](example.md)     | BE-018      |
| `POST /api/v1/example`       | [Example module](example.md)     | BE-018      |
| `GET /api/v1/example/:id`    | [Example module](example.md)     | BE-018      |
| `PATCH /api/v1/example/:id`  | [Example module](example.md)     | BE-018      |
| `DELETE /api/v1/example/:id` | [Example module](example.md)     | BE-018      |

Removed: `GET /api/v1/users` (BE-018; the TSD has no users list). `flow example` checks that it gives 404.

Every route: unknown routes give 404 `NOT_FOUND`, validation errors give 422 `VALIDATION_ERROR`, and `/api` is rate-limited (429 `TOO_MANY_REQUESTS`).
