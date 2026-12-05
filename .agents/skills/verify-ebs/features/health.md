# Health check

Tickets: Boilerplate. A liveness answer for hosts and for `verify-ebs`. It is not versioned (TSD IF-12).

Routes: `GET /health`

## Sub-features

- `src/core/loaders/app.ts` answers `{ "status": "ok" }` with 200. It does not check the database (readiness belongs to BE-003).

## How to get to it (user POV)

- A host or a person opens `<server>/health`. No sign-in. It is outside `/api`, so the API rate limit does not apply.

## Driving it with verify-ebs

```bash
npm run verify -- up
npm run verify -- api GET /health --expect 200
npm run verify -- flow example        # step "health"
```

## What proves it works

- `api GET /health` gives `"status": 200` and the body `{ "status": "ok" }`.
- `doctor` shows "GET /health says ok" (HTTP 200).

## Gotchas

- `up` uses this address as the instance `base`, so `doctor` fails "app answers" when `/health` breaks.
