# Agent notes: Event Booking System server

Read [README.md](README.md) for setup, tests and the example module.

## Verify your change like a client

- Before you call an API change done, run the tests (`npm run test:run`) and drive the built server with `npm run verify` (skill: `.agents/skills/verify-ebs/SKILL.md`; feature map: `.agents/skills/verify-ebs/features/README.md`).
- Put the evidence in the PR's Verification section: the `flow` results, the `api` calls that show the change, and for a bug fix the failing output before and the passing output after. Say what you did not check.
- When you add, move or remove a route, update the feature map and a flow in `scripts/verify/project.mjs`, and run `npm run verify -- map-check`.
- Stop the instance with `npm run verify -- down`. Never stop mongod, node or Chrome by name.
