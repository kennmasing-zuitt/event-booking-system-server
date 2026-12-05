# Example module

Tickets: BE-018. The pattern other cards copy: a module folder with REST routes, Zod DTOs, controllers, a service, a repository, and tests. It is not a product feature: the server mounts it only when `NODE_ENV` is `test`.

Routes: `GET /api/v1/example`, `POST /api/v1/example`, `GET /api/v1/example/:id`, `PATCH /api/v1/example/:id`, `DELETE /api/v1/example/:id`

## Sub-features

- `src/mods/_example/rest/routes/paths.ts`: `EXAMPLE_PATHS` (`/` and `/:id`), `EXAMPLE_URLS.collection`, `exampleUrl(id)`.
- `rest/v1/dto/example.dto.ts`: `ExampleInput` (create), `UpdateExampleInput` (any subset, at least 1 field), `ExampleIdParams` (24 hex characters).
- `service/`: read, update and delete throw `NotFoundError('Example not found')` when no record has the id.
- Answers: create 201 `{ message, doc }`, read 200 `{ doc }`, list 200 `{ data, page, limit, total, totalPages }`, update 200 `{ message, doc }`, delete 204 with no body.
- `src/mods/index.ts` registers it only when `env.isTest` is true.

## How to get to it (user POV)

- Only a test or a `verify-ebs` instance can call it. In development and production these addresses give 404 `NOT_FOUND`.

## Driving it with verify-ebs

```bash
npm run verify -- up                  # runs the server with NODE_ENV=test
npm run verify -- flow example        # create, read, list, update, delete, then 404 and 422 cases
npm run verify -- api POST /api/v1/example '{"firstName":"Grace","lastName":"Hopper"}' --expect 201
npm run verify -- api PATCH /api/v1/example/64b7f0c2a1b2c3d4e5f60718 '{}' --expect 422
```

## What proves it works

- `flow example` ends with `"ok": true`, `"passed": 18`, `"failed": 0`. Steps: create 201, read one 200, list 200, update 200, delete 204, then GET, PATCH and DELETE of the deleted id 404, PATCH of an unknown id 404, empty firstName 422, bad id 422, empty PATCH body 422, `page=0` 422.
- The 404 body is `{ "error": { "code": "NOT_FOUND", "message": "Example not found" } }`: the service answers, not the catch-all for unknown routes.
- An empty PATCH body gives 422 with `details[0].message` "Send at least one field".
- `doctor` shows "example module mounted (NODE_ENV=test)" with HTTP 200.

## Gotchas

- `NODE_ENV` must be `test`. `npm run dev` and `npm start` with the default `.env` do not mount it.
- The list uses `.lean()`, so its items have `_id` and `__v` but no `id`. Single records (`doc`) have both `_id` and `id`.
- The folder keeps its name `_example`. The no-underscore rule is for type file names (`example.types.ts`).
