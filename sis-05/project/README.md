# Smart Campus Room Availability Checker

A small React and TypeScript demo that checks whether a fictional campus room is available for a requested time and explains the result. It uses local sample data only; it does not create or save bookings.

## Requirements

- Node.js 22.12.x or 24.x
- npm 10 or newer

## Setup

From the project directory, install the locked dependencies:

```sh
npm ci
```

## Run locally

```sh
npm run dev
```

Open the local URL printed by Vite.

## Checks

Run these commands from the project directory:

```sh
npm run test
npm run lint
npm run typecheck
npm run build
```

`npm run preview` serves the production build locally after `npm run build`.

## Project map

- `src/App.tsx` contains the page and its form flow.
- `src/booking.ts` and `src/utils/availabilityRules.ts` evaluate booking rules.
- `src/utils/availability.ts` builds the availability result.
- `src/data/sampleData.ts` contains fictional room and booking fixtures.
- `src/components/` contains the room selector, time inputs, result banner and timeline.
- `src/booking.test.ts` and `src/explain.test.ts` contain the automated tests.

All booking names, room details and purposes in the sample data must remain fictional. This demo is read-only and does not connect to a booking service.
