# Event Booking System — Server

REST API for the Event Booking System: Node.js, Express 5, TypeScript and MongoDB (Mongoose).

> **Disclaimer.** Bootcamp demo project for Zuitt. Zuitt may use screenshots for instruction. All bookings, people and prices are fictional; payments are simulated; artists are named for illustration only, with no affiliation.

## Links

- Frontend: [event-booking-system-client](https://github.com/kennmasing-zuitt/event-booking-system-client)
- ERD: [docs/erd.pdf](docs/erd.pdf) (export of the ERD v2 page on Confluence)
- Wireframes: [Figma, page 01 · Wireframes](https://www.figma.com/design/Slqy7eXUPG4SayBfH5s7z7/Amplified-Hollow-%E2%80%94-Event-Booking)
- Tasks: [Trello board](https://trello.com/b/j3CusqrK/event-booking-system-fe-be)

## Requirements

- Node.js 22 and npm
- MongoDB running as a replica set (transactions need one). A single-node replica set named `rs0` is enough for development; the deployed app uses MongoDB Atlas.

## Setup

```bash
npm ci
cp .env.example .env
```

`.env.example` lists every variable that `src/core/config/env.ts` reads, with the development defaults. Edit `.env`:

- `MONGO_URI`: your database. Default `mongodb://localhost:27017/event-booking-system?replicaSet=rs0`.
- `JWT_SECRET`: a random string of at least 32 characters, e.g. from `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.
- `CORS_ORIGINS`: the frontend addresses, comma-separated. Default `http://localhost:5173`.

Never commit `.env`.

Then:

```bash
npm run seed    # demo users (npm run seed:reset deletes the database first)
npm run dev     # http://localhost:3000, health check at /health
```

## Tests

The tests need the replica set too. They use their own database, and they refuse to run when its name does not contain `test`.

```bash
cp .env.test.example .env.test   # database event-booking-system-test
npm run test:run
```

In CI there is no `.env.test`: the workflow sets the same variables.

## The example module

`src/mods/_example/` is the pattern for new modules: REST routes (`GET`, `POST`, `PATCH`, `DELETE` on `/api/v1/example` and `/api/v1/example/:id`), Zod DTOs, a service, a repository and tests. The server mounts it only when `NODE_ENV` is `test`. Copy it; do not add features to it.

## Verify like a client

`npm run verify` starts its own MongoDB replica set and the built server on free ports, then drives the API and saves evidence. See `.agents/skills/verify-ebs/SKILL.md`.

## Scripts

| Command                                 | What it does                             |
| --------------------------------------- | ---------------------------------------- |
| `npm run dev`                           | Start with reload                        |
| `npm run build` / `npm start`           | Build to `dist/` and run it              |
| `npm test` / `npm run test:run`         | Tests (Vitest), watch or once            |
| `npm run typecheck`                     | TypeScript check                         |
| `npm run lint` / `npm run format:check` | ESLint and Prettier                      |
| `npm run verify -- help`                | Drive a running server and save evidence |

## Contributing

Work on a branch and open a pull request into `main`. One approval from a group member is needed before merging.
