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
- MongoDB running as a replica set (transactions need one). A single-node replica set is enough for development; the deployed app uses MongoDB Atlas.

## Setup

```bash
npm ci
cp .env.example .env
```

Edit `.env`:

- `MONGO_URI`: your database, e.g. `mongodb://localhost:27017/event-booking-system?replicaSet=rs0`
- `JWT_SECRET`: a random string of at least 32 characters, e.g. from `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
- `CLIENT_URL` and `CORS_ORIGINS`: the frontend address (default `http://localhost:5173`)

Never commit `.env`.

Then:

```bash
npm run seed    # demo users and data (npm run seed:reset rebuilds it)
npm run dev     # http://localhost:3000
```

## Scripts

| Command                                 | What it does                  |
| --------------------------------------- | ----------------------------- |
| `npm run dev`                           | Start with reload             |
| `npm run build` / `npm start`           | Build to `dist/` and run it   |
| `npm test` / `npm run test:run`         | Tests (Vitest), watch or once |
| `npm run typecheck`                     | TypeScript check              |
| `npm run lint` / `npm run format:check` | ESLint and Prettier           |

## Contributing

Work on a branch and open a pull request into `main`. One approval from a group member is needed before merging.
