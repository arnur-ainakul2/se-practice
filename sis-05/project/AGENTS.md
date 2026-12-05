# AGENTS.md — Smart Campus Room Availability Checker

Read these instructions before making changes in this project. Work only in this project unless
the user explicitly asks otherwise.

## Purpose

This React + TypeScript app checks whether a sample campus room is available for a requested time
and explains the result. It currently uses local sample data; it does not create or persist bookings.

## Architecture

- `src/main.tsx` mounts the React application; `src/App.tsx` coordinates the form and result UI.
- `src/components/` contains `RoomSelector`, `TimeInput`, `ResultBanner` and `Timeline`.
- `src/booking.ts` exposes the booking decision and its reason code.
- `src/utils/availabilityRules.ts` contains the shared interval, duration, blocked-room and overlap rules.
- `src/utils/availability.ts` builds the user-facing availability result; `src/utils/time.ts` converts time values.
- `src/explain.ts` validates and formats explanations, including its mock adapter and fallback.
- `src/data/sampleData.ts` contains fictional sample room and booking data; `src/types.ts` contains shared types.
- `src/booking.test.ts` and `src/explain.test.ts` cover the core rules and explanations.

## Setup

Run commands from this directory (`sis-05/project/`). Use `npm ci` to install the exact dependency
tree recorded in `package-lock.json`. Start the local app with `npm run dev`; Vite prints its local URL.

## Safe commands

These scripts are defined in `package.json`:

- Test: `npm run test`
- Lint: `npm run lint`
- Type check: `npm run typecheck`
- Build: `npm run build`
- Run locally: `npm run dev`

Do not substitute commands that are not defined here or in `package.json`. In particular, there is
no `npm run test:unit` script.

## Coding conventions

- Use TypeScript and React function components; keep shared domain types in `src/types.ts`.
- Keep booking rules deterministic and side-effect free in the utility/domain modules.
- Use the `@/` alias for imports from `src/` where it improves clarity.
- Follow the existing ESLint and TypeScript configuration; do not suppress a diagnostic without explaining why.
- Keep sample room and booking data fictional. Do not add real timetable or personal data.

## Test expectations

Before proposing a change as complete, run `npm run test`, `npm run lint`, `npm run typecheck` and
`npm run build` from this directory, and review their actual output. Add or update a focused test for
changed behavior when feasible. Do not claim a check passed unless you ran it and saw the output.

## Forbidden actions

- Never commit secrets, credentials, tokens or real personal data.
- Never deploy to production or publish a preview.
- Never run destructive commands, including recursive deletion or commands that discard unreviewed work.
- Never change dependencies in `package.json` or `package-lock.json` without human review.
- Never commit `node_modules/`, `dist/`, a nested `.git/` directory or environment files.
