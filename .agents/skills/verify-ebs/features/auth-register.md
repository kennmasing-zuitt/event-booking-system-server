# Registration

Tickets: BE-018 (409 code), BE-004 (the full contract). Creates a customer account.

Routes: `POST /api/v1/auth/register`

## Sub-features

- `src/mods/auth/`: route with `authLimiter` and `validate(RegisterInput)`, controller, service (`register`).
- Body `{ name, email, password }`. Zod trims the name and lowercases the email. The password has 8 to 72 characters.
- 201 `{ "message": "Registered! You can now log in." }`. The response never has the password or its hash.
- 409 `EMAIL_TAKEN` when the email exists. 422 `VALIDATION_ERROR` for bad input.

## How to get to it (user POV)

- The client sign-up form (FE-008) sends the body as JSON. No sign-in.

## Driving it with verify-ebs

```bash
npm run verify -- api POST /api/v1/auth/register '{"name":"A","email":"a@example.com","password":"Password123!"}' --expect 201
npm run verify -- api POST /api/v1/auth/register '{"name":"A","email":"a@example.com","password":"Password123!"}' --expect 409
npm run verify -- flow example        # steps "register", "register same email: 409", "register bad email: 422"
```

## What proves it works

- First call: `"status": 201`, body `{ "message": "Registered! You can now log in." }`.
- Same email again: `"status": 409`, body `{ "error": { "code": "EMAIL_TAKEN", "message": "That email is already registered." } }`.
- `email: "not-an-email"`: `"status": 422`, `error.code` is `VALIDATION_ERROR`.

## Gotchas

- The database keeps users between flows in one instance, so the flow makes a new email each run (`verify-<time>@example.com`). `down` then `up` starts with an empty database.
- The sign-up rate limit counts failed attempts (409 and 422). `up` sets it to 10000 so that repeated flows do not get 429.
- Two registrations with the same email at the same time are BE-004's case. This card checks only the sequential duplicate.
