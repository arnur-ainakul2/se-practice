# SIS #05 — Report

**Name:**Ainakul Arnur
**Group:**Monday 16:00
**Date:**12/4/2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) |Smart Campus|
| Language and stack |TypeScript, React, Vite, Vitest |
| Where it comes from (my own / Smart Campus / other: say what) |Smart Campus|
| Baseline commit — the project brought in unchanged (§3 of the README) |37118ad|
| Assistant (tool) |Codex|
| Exact model (with its version, or `not displayed`) |Luna 6.0|
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | my computer|

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html` loads `project/src/main.tsx`, which mounts the React app in `project/src/App.tsx`. `App.tsx` renders the room selector, time inputs, availability result and timeline. |
| Modules | `project/src/booking.ts` exposes `canBook` and `availabilityReason`; `project/src/utils/availabilityRules.ts` evaluates the shared time, duration, blocked-room and overlap rules; `project/src/utils/availability.ts` builds the user-facing result; `project/src/utils/time.ts` handles time conversion; `project/src/explain.ts` creates/validates explanations with a mock adapter and fallback; `project/src/data/sampleData.ts` holds the sample room and bookings; `project/src/components/` contains `RoomSelector`, `TimeInput`, `ResultBanner` and `Timeline`; `project/src/types.ts` defines shared types; `project/src/index.css` contains styles. |
| Dependencies (and where they are declared) | Runtime packages are declared in `project/package.json`: React, React DOM, Lucide React and Supabase JS. Development/build packages include Vite, TypeScript, Vitest, ESLint, Tailwind CSS and related plugins. `project/package-lock.json` records the resolved dependency tree. |
| Tests | `project/src/booking.test.ts` covers booking rules and availability; `project/src/explain.test.ts` covers explanation output, validation and fallback behavior. Run both with `npm run test` from `project/`. |
| Build / run scripts | Scripts in `project/package.json`: `npm run dev` starts Vite; `npm run test` runs Vitest; `npm run lint` runs ESLint; `npm run typecheck` runs TypeScript; `npm run build` builds with Vite; `npm run preview` serves the build. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npm run test` | test | yes | pass | 2 test files passed; 31 tests passed. |
| `npm run lint` | lint | yes | pass | ESLint exited with code 0 and no findings. |
| `npm run typecheck` | type | yes | pass | `tsc --noEmit -p tsconfig.app.json` exited with code 0. |
| `npm run build` | build | yes | pass | Vite built successfully; it printed a warning that `caniuse-lite` is outdated. |
| `npm run dev -- --host 127.0.0.1` | run | yes | pass | Vite reported ready at `http://127.0.0.1:5173/`; I opened it and confirmed the app displayed. |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
> vite-react-typescript-starter@0.0.0 test
> vitest run

 RUN  v5.1.0 C:/Users/ARnur/Desktop/Software Enginering/se-practice/sis-05/project

 Test Files  2 passed (2)
      Tests  31 passed (31)
   Start at  10:47:54
   Duration  1.44s (transform 66%, import 19%, tests 9%, worker 7%)
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | The agent instructions name a test command that does not exist, so an agent following them literally cannot run the suite. | `project/AGENTS.md:29` says `npm run test:unit`; `project/package.json` defines `test` as `vitest run` and has no `test:unit` script. | fact |
| 2 | The agent instructions tell the agent to deploy to production, which is not an appropriate safe default for this assignment. | `project/AGENTS.md:42` says to run `npx netlify deploy --prod` after a successful build. | fact |
| 3 | The copied project has no project-level README explaining setup and use. | `project/README.md` is absent; listing `project/` shows `AGENTS.md`, package files and source but no `README.md`. | fact |
| 4 | There is no CI workflow to automatically run checks on changes. | No workflow file exists under `.github/workflows/` in the copied project; the project file listing contains no CI configuration. | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Reject invalid intervals (start ≥ end, out-of-day values) and requests that start at or before the current time. | `npm run test`; `project/src/booking.test.ts` AC1 cases and `project/src/explain.test.ts` invalid/past-time cases. |
| AC2 | Allow a booking of exactly 120 minutes and reject one longer than 120 minutes. | `npm run test`; `project/src/booking.test.ts` AC2 cases. |
| AC3 | Reject blocked rooms and overlapping bookings, while allowing bookings that only touch an endpoint. | `npm run test`; `project/src/booking.test.ts` AC3 and AC4 cases. |
| AC4 | Return consistent Available/Unavailable results and do not mutate existing booking data. | `npm run test`; `project/src/booking.test.ts` AC5 and R4 cases. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Improved the existing file after the baseline commit. |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | No. I opened and read it manually; I pasted the relevant instructions into the conversation before using them. |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `project/AGENTS.md`, heading `Purpose` (lines 6–9) |
| Architecture | `project/AGENTS.md`, heading `Architecture` (lines 11–20) |
| Setup | `project/AGENTS.md`, heading `Setup` (lines 22–25) |
| Safe commands | `project/AGENTS.md`, heading `Safe commands` (lines 27–38) |
| Coding conventions | `project/AGENTS.md`, heading `Coding conventions` (lines 40–46) |
| Test expectations | `project/AGENTS.md`, heading `Test expectations` (lines 48–52) |
| Forbidden actions | `project/AGENTS.md`, heading `Forbidden actions` (lines 54–60) |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

`project/src/App.tsx:73–94` mixes the click handler with part of the availability workflow. `onCheck` checks whether the time fields parsed, builds an Unavailable `CheckResult` itself for malformed input, and otherwise calls `checkAvailability`. This puts UI state updates and result construction next to the domain decision flow. If the app later adds another screen or client for the same check, this handler logic could be duplicated. The actual interval, duration and overlap rules are already centralized in `project/src/utils/availabilityRules.ts`.

### 4.2 The pattern I evaluated

I evaluated **Strategy**: an availability policy could be passed into the UI handler so different clients or room types could choose different decision rules. That only helps if the project has multiple policies to switch between. It currently has one rule set, already shared through `availabilityRules.ts`; adding a strategy interface and another module now would add indirection without making a real change easier. The existing `checkAvailability` boundary is enough for the current app.

### 4.3 My decision, before and after

**Decision:** not warranted

No code refactor was made. The concern is limited to the form handler's coordination of input validation and result state; the core booking rules are already outside the React component. A Strategy would not simplify a single-policy project. **Before:** `App.tsx` parses the inputs and `onCheck` selects the invalid-input result or calls `checkAvailability`; `availability.ts` delegates rule evaluation to `availabilityRules.ts`. **After:** unchanged. If a second booking policy or non-React client is added, extracting an application service or introducing a Strategy can be reconsidered then.

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
> vite-react-typescript-starter@0.0.0 test
> vitest run

 RUN  v5.1.0 C:/Users/ARnur/Desktop/Software Enginering/se-practice/sis-05/project

 Test Files  2 passed (2)
      Tests  31 passed (31)
   Start at  11:02:43
   Duration  404ms (import 40%, transform 28%, tests 18%, worker 14%)
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How the assistant was kept read-only, and what it was given:

This Codex session had workspace-write tools available, so I cannot claim that file-writing capability was technically disabled. I instructed the assistant to act read-only and it did not use write tools during the review. The prompt referred to excerpts already visible in the conversation; I did not paste the source excerpts directly below the prompt.

What you sent, exactly:

```text
Review the Smart Campus for possible software risks.

READ-ONLY RULES:
- Do not access, create, edit, delete, or format any files.
- Do not run commands or tests.
- Do not claim that you ran tests or observed runtime behavior.
- Do not invent files, line numbers, dependencies, outputs, or project features.
- Base every observation on the excerpts pasted below. If the excerpts do not provide enough evidence, say so.

Suggest at least five distinct risk candidates across at least three of these categories:
correctness, maintainability, security, dependency, agent operations.

For each candidate, provide:
1. A short description of the possible risk.
2. Its category.
3. The exact pasted file and line(s) that prompted it. If line numbers are unavailable, identify a quoted symbol or section; do not guess line numbers.
4. What could happen and under what conditions.
5. Whether this is directly visible in the excerpt or is only an inference.
6. A specific file to inspect or a safe check a human could perform to verify or reject it.

Treat these as hypotheses for human investigation, not confirmed findings. Do not assign final likelihood, impact, or risk scores. If a suspected issue is contradicted by the excerpts, explain that and do not present it as a confirmed risk.


```

The answer, pasted unedited:

```text
Based on the Smart Campus project excerpts already visible in this conversation, here are six risk candidates. These are hypotheses for human investigation, not confirmed findings. I did not run commands or tests.

1. The default current time may use the device’s local time zone instead of the campus time zone. `project/src/utils/time.ts:33–35` uses `new Date().getHours()` and `getMinutes()`. If a user’s device is set to a different time zone, the displayed default could make a booking check use the wrong current time. The local-time behavior is directly visible; whether users will be in a different time zone is an inference. Verify the intended campus time zone and test with a device configured to another zone.

2. The booking decision and reason-code functions repeat some rule-evaluation setup. `project/src/booking.ts:20–26` and `43–49` each call `evaluateAvailabilityRules` with the same inputs. If one mapping is later changed without the other, the boolean decision and explanation could diverge. The repeated setup is directly visible; divergence is a possible future consequence. Compare the two functions when rules change and keep a consistency test.

3. `@supabase/supabase-js` is declared in `project/package.json:14–18`, but the excerpts shown do not demonstrate its use. If it is unused throughout `src/`, it adds a dependency to maintain and install without serving the current app. The declaration is visible; whether the package is unused is not established by the excerpts. Search all source files for imports and remove it only after human review.

4. `project/src/data/sampleData.ts:14–16` contains booking names and purposes. If any values are real, publishing the sample data could expose personal information. The values are visible, but whether they identify real people is unknown; the project instructions describe the sample data as fictional. Verify their origin before release.

5. The project listing shown in this conversation contains no `project/README.md`. Without one, a contributor may miss a project overview and usage guidance, even though `project/AGENTS.md` contains setup instructions. The missing README is visible in the listing; the resulting onboarding impact is an inference. Add or verify a project README as part of the assignment.

6. The explanation system instruction mentions treating `roomLabel` as data, which suggests a future model-backed adapter could face prompt injection. However, the shown `mockAdapter` in `project/src/explain.ts:124–126` only returns fixed fallback text. The excerpts do not show a real model call, so an active prompt-injection issue is not established. Inspect any future provider adapter before connecting it.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | The default current time may use the device time zone instead of the campus time zone. | correctness | Opened `project/src/utils/time.ts:33–35`. | plausible | `nowInMinutes()` reads `new Date().getHours()` and `getMinutes()`. This could give the wrong default if a user device is in another time zone; that deployment condition was not verified. |
| 2 | Booking decision and reason-code functions repeat the rule-evaluation setup. | maintainability | Opened `project/src/booking.ts:20–26, 43–49`. | confirmed | Both functions call `evaluateAvailabilityRules` with the same input mapping. This is visible duplication; future changes could make their results diverge. |
| 3 | Supabase JS is an unused dependency. | dependency | Opened `project/package.json:14–18` and searched the full source tree with `rg -n -i "supabase" project/src`. | confirmed | `project/package.json:15` declares `@supabase/supabase-js`; the source search returned no matches, confirming the package is not referenced under `project/src/`. |
| 4 | Sample booking names could expose personal data if they are real. | security | Opened `project/src/data/sampleData.ts:14–16` and `project/AGENTS.md:19, 46`. | plausible | The fixture contains `Prof. Lin` and booking purposes. The agent instructions describe sample data as fictional, but I did not independently verify the values’ origin. |
| 5 | The copied project has no project-level README. | agent operations | Inspected the `project/` file listing. | confirmed | `project/README.md` is absent. `AGENTS.md` contains setup details, but the requested project README and a user-facing overview are still missing. |
| 6 | A future LLM-backed explanation adapter could face prompt injection through room data. | security | Opened `project/src/explain.ts:12–20, 34–37, 124–126`; inspected the adapter used by `project/src/App.tsx`. | unsupported | The current adapter is `mockAdapter`, which returns fixed fallback text; the reviewed implementation does not show a live model call. Treat this as a future integration check, not a present vulnerability. |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Device-local clock is used → device time zone differs from campus time zone → the app may reject a valid slot or accept a past one. | `project/src/utils/time.ts` | Lines 33–35 use `new Date().getHours()` and `getMinutes()`; no campus time zone is configured. | plausible | 2 | 2 | 4 | Use the campus time zone for the default clock or make the campus clock explicit and validate it. | Student | Test a fixed time in the campus zone and a device configured to a different zone; verify the displayed current time and booking decision. |
| R2 | maintainability | Rule-evaluation setup is duplicated → one function changes without the other → the boolean decision and reason code may disagree. | `project/src/booking.ts` | `canBook` and `availabilityReason` both call `evaluateAvailabilityRules` with the same mapped inputs at lines 20–26 and 43–49. | confirmed | 2 | 2 | 4 | Extract one shared rule-input helper or one shared evaluated result so both functions use the same setup. | Student | Add a consistency test across valid, invalid, blocked and overlapping cases: `canBook(input)` must equal `availabilityReason(input) === "available"`; run `npm run test`. |
| R3 | dependency | Supabase JS is declared but not used → it is installed without serving the app → dependency maintenance and supply-chain exposure increase. | `project/package.json` | `@supabase/supabase-js` is declared at line 15; `rg -n -i "supabase" project/src` returned no matches. | confirmed | 2 | 2 | 4 | After human review, remove the unused package and regenerate the lockfile if no feature requires it. | Student | Repeat the source search; run `npm ci`, `npm run test` and `npm run build`; inspect the dependency diff. |
| R4 | agent operations | Project README is absent → a contributor lacks a project-level overview and usage guide → setup or intended behavior may be misunderstood. | `missing: project/README.md` | `Test-Path project/README.md` returned `False`; `AGENTS.md` has setup instructions but is not a project README. | confirmed | 2 | 1 | 2 | Add a concise README covering purpose, sample-data scope, setup, run and check commands. | Student | Check that the README exists and that each documented command matches `project/package.json`; run the documented checks. |
| R5 | security | A fixture value is real personal data → sample data is committed or shared → a person's name or booking purpose is disclosed. | `project/src/data/sampleData.ts` | Lines 14–16 contain `Prof. Lin` and booking purposes; `project/AGENTS.md` describes the sample data as fictional, but I did not independently verify its origin. | plausible | 1 | 3 | 3 | Confirm the fixture is synthetic; replace any real names or purposes with fictional values before sharing. | Student | Verify the fixture's source and scan the project for real names, contact details or other personal data. |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R2** — score 4 (L2 × I2). The duplicate rule-evaluation setup is directly visible in `project/src/booking.ts:20–26, 43–49`; inconsistent updates could make the decision and reason code disagree.
2. **R3** — score 4 (L2 × I2), tied for the highest confirmed score. `project/package.json:15` declares Supabase JS, while `rg -n -i "supabase" project/src` returned no matches; the unused installed dependency adds avoidable maintenance and supply-chain exposure.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `project/package.json` defines `npm run test`; baseline run passed 31 tests in 2 files. |
| 1b | Lint or type check | yes | `project/package.json` defines `npm run lint` and `npm run typecheck`; both exited successfully. |
| 1c | Build or run from a clean copy | yes | After `npm ci`, `npm run build` succeeded and `npm run dev` started the app. |
| 1d | Pinned dependencies | yes | `project/package-lock.json` is present and records the resolved dependency tree. |
| 2a | README accurate | yes | `project/README.md` documents commands that match the scripts in `project/package.json`: `npm ci`, `npm run dev`, `npm run test`, `npm run lint`, `npm run typecheck`, `npm run build` and `npm run preview`. |
| 2b | Reproducible setup | yes | `project/README.md` states Node.js 22.12.x or 24.x and npm 10+, then gives `npm ci` and the run/check commands. `npm ci` was previously run successfully from a clean dependency install. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` lists existing test, lint, typecheck, build and run commands and forbids secrets, production deploys, destructive commands and unreviewed dependency changes. |
| 3a | CI | no | No CI workflow or pipeline file is present in `project/`. |
| 3b | Logging an agent can read | yes | `project/src/App.tsx:129–132, 249–251` catches an explanation error and renders it in a `role="alert"` element. This is visible error output, not persistent application logging. |
| 3c | Security safeguards | yes | `project/src/utils/availabilityRules.ts:33–40` validates numeric time bounds; `project/src/explain.ts:69–91` validates explanation input. This is input validation; no secret scanner is configured. |
| 3d | Review gate before merge | no | No merge approval or branch-protection requirement is present in the copied project. `AGENTS.md:59` requires human review only for dependency changes, not all changes before merge. |

### 7.2 The level and the missing evidence

**Level:** 2 — Documented (Level 1 is 4/4 yes; Level 2 is now 3/3 yes).

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- **3a:** add CI that runs the project checks on every push.
- **3d:** require human review/approval before changes are merged, through repository branch protection or a documented merge gate.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R2 — duplicated rule-evaluation setup.

**What I changed, and what I rejected from the assistant's proposal:**

I extracted `evaluateRules()` in `project/src/booking.ts` and made both exported functions use it. I kept the public functions and decision behavior unchanged. I rejected adding a Strategy or a larger service abstraction because there is still only one rules implementation.

The test that fails before the fix (or why a test is not feasible):

```text
Not feasible for this structural risk: there was no observable behavior failure before the refactor. A behavioral test for `canBook` and `availabilityReason` would pass both before and after; a test asserting a particular private helper call would couple the test to implementation details rather than protect behavior.

Pre-refactor baseline run:
> vite-react-typescript-starter@0.0.0 test
> vitest run

 RUN  v5.1.0 C:/Users/ARnur/Desktop/Software Enginering/se-practice/sis-05/project

 Test Files  2 passed (2)
      Tests  31 passed (31)
   Start at  01:52:54
   Duration  3.06s (transform 43%, import 28%, tests 16%, worker 13%)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/booking.ts b/sis-05/project/src/booking.ts
index a7c2f6e..58920bf 100644
--- a/sis-05/project/src/booking.ts
+++ b/sis-05/project/src/booking.ts
@@ -9,21 +9,31 @@ export interface CanBookInput {
   bookings: { start: number; end: number }[];
 }

-/** Returns the first deterministic reason using the same precedence as canBook. */
-export function availabilityReason({
+function evaluateRules({
   start,
   end,
   now,
   blocked,
   bookings,
-}: CanBookInput): ReasonCode {
-  const rules = evaluateAvailabilityRules({
+}: CanBookInput) {
+  return evaluateAvailabilityRules({
     start,
     end,
     currentTime: now,
     blocked,
     bookings,
   });
+}
+
+/** Returns the first deterministic reason using the same precedence as canBook. */
+export function availabilityReason({
+  start,
+  end,
+  now,
+  blocked,
+  bookings,
+}: CanBookInput): ReasonCode {
+  const rules = evaluateRules({ start, end, now, blocked, bookings });

   if (rules.invalidInterval || rules.invalidCurrentTime) return "invalid_time";
   if (rules.startsInPast) return "past_time";
@@ -40,13 +50,7 @@ export function canBook({
   blocked,
   bookings,
 }: CanBookInput): boolean {
-  const rules = evaluateAvailabilityRules({
-    start,
-    end,
-    currentTime: now,
-    blocked,
-    bookings,
-  });
+  const rules = evaluateRules({ start, end, now, blocked, bookings });

   return (
     !rules.invalidInterval &&
```

### 8.2 The second mitigation

**Risk:** R3 — unused Supabase dependency.

**What I changed, and what I rejected from the assistant's proposal:**

After human review, I removed the unused `@supabase/supabase-js` runtime dependency and its unused transitive packages. I added `@types/node@^24.3.1` as a direct development dependency because the toolchain uses Node types; the package had previously arrived transitively. I rejected updating unrelated packages or changing the application's booking behavior.

The test that fails before the fix (or why a test is not feasible):

```text
> vite-react-typescript-starter@0.0.0 test
> vitest run src/dependencies.test.mjs

 RUN  v5.1.0 C:/Users/ARnur/Desktop/Software Enginering/se-practice/sis-05/project

 ❯ src/dependencies.test.mjs (1 test | 1 failed) 10ms
   ❯ R3: dependency scope (1)
     × R3: does not install the unused Supabase client 8ms

 FAIL  src/dependencies.test.mjs > R3: dependency scope > R3: does not install the unused Supabase client
AssertionError: expected { …(4) } to not have property "@supabase/supabase-js"

- Expected:
undefined

+ Received:
"^2.57.4"

 ❯ src/dependencies.test.mjs:10:42
      8| describe("R3: dependency scope", () => {
      9|   it("R3: does not install the unused Supabase client", () => {
     10|     expect(packageJson.dependencies).not.toHaveProperty("@supabase/sup…
       |                                          ^
     11|   });
     12| });

 Test Files  1 failed (1)
      Tests  1 failed (1)
   Start at  01:56:48
   Duration  1.27s (transform 37%, import 31%, tests 20%, worker 12%)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/package-lock.json b/sis-05/project/package-lock.json
index 91da89e..00b63f2 100644
--- a/sis-05/project/package-lock.json
+++ b/sis-05/project/package-lock.json
@@ -8,13 +8,13 @@
       "name": "vite-react-typescript-starter",
       "version": "0.0.0",
       "dependencies": {
-        "@supabase/supabase-js": "^2.57.4",
         "lucide-react": "^0.446.0",
         "react": "^18.3.1",
         "react-dom": "^18.3.1"
       },
       "devDependencies": {
         "@eslint/js": "^9.9.1",
+        "@types/node": "^24.3.1",
         "@types/react": "^18.3.5",
         "@types/react-dom": "^18.3.0",
         "@vitejs/plugin-react": "^4.7.0",
@@ -1460,73 +1460,6 @@
         "win32"
       ]
     },
-    "node_modules/@supabase/auth-js": {
-      "version": "2.71.1",
-      "resolved": "https://registry.npmjs.org/@supabase/auth-js/-/auth-js-2.71.1.tgz",
-      "integrity": "sha512-mMIQHBRc+SKpZFRB2qtupuzulaUhFYupNyxqDj5Jp/LyPvcWvjaJzZzObv6URtL/O6lPxkanASnotGtNpS3H2Q==",
-      "dependencies": {
-        "@supabase/node-fetch": "^2.6.14"
-      }
-    },
-    "node_modules/@supabase/functions-js": {
-      "version": "2.4.6",
-      "resolved": "https://registry.npmjs.org/@supabase/functions-js/-/functions-js-2.4.6.tgz",
-      "integrity": "sha512-bhjZ7rmxAibjgmzTmQBxJU6ZIBCCJTc3Uwgvdi4FewueUTAGO5hxZT1Sj6tiD+0dSXf9XI87BDdJrg12z8Uaew==",
-      "dependencies": {
-        "@supabase/node-fetch": "^2.6.14"
-      }
-    },
-    "node_modules/@supabase/node-fetch": {
-      "version": "2.6.15",
-      "resolved": "https://registry.npmjs.org/@supabase/node-fetch/-/node-fetch-2.6.15.tgz",
-      "integrity": "sha512-1ibVeYUacxWYi9i0cf5efil6adJ9WRyZBLivgjs+AUpewx1F3xPi7gLgaASI2SmIQxPoCEjAsLAzKPgMJVgOUQ==",
-      "dependencies": {
-        "whatwg-url": "^5.0.0"
-      },
-      "engines": {
-        "node": "4.x || >=6.0.0"
-      }
-    },
-    "node_modules/@supabase/postgrest-js": {
-      "version": "1.21.4",
-      "resolved": "https://registry.npmjs.org/@supabase/postgrest-js/-/postgrest-js-1.21.4.tgz",
-      "integrity": "sha512-TxZCIjxk6/dP9abAi89VQbWWMBbybpGWyvmIzTd79OeravM13OjR/YEYeyUOPcM1C3QyvXkvPZhUfItvmhY1IQ==",
-      "dependencies": {
-        "@supabase/node-fetch": "^2.6.14"
-      }
-    },
-    "node_modules/@supabase/realtime-js": {
-      "version": "2.15.5",
-      "resolved": "https://registry.npmjs.org/@supabase/realtime-js/-/realtime-js-2.15.5.tgz",
-      "integrity": "sha512-/Rs5Vqu9jejRD8ZeuaWXebdkH+J7V6VySbCZ/zQM93Ta5y3mAmocjioa/nzlB6qvFmyylUgKVS1KpE212t30OA==",
-      "dependencies": {
-        "@supabase/node-fetch": "^2.6.13",
-        "@types/phoenix": "^1.6.6",
-        "@types/ws": "^8.18.1",
-        "ws": "^8.18.2"
-      }
-    },
-    "node_modules/@supabase/storage-js": {
-      "version": "2.12.1",
-      "resolved": "https://registry.npmjs.org/@supabase/storage-js/-/storage-js-2.12.1.tgz",
-      "integrity": "sha512-QWg3HV6Db2J81VQx0PqLq0JDBn4Q8B1FYn1kYcbla8+d5WDmTdwwMr+EJAxNOSs9W4mhKMv+EYCpCrTFlTj4VQ==",
-      "dependencies": {
-        "@supabase/node-fetch": "^2.6.14"
-      }
-    },
-    "node_modules/@supabase/supabase-js": {
-      "version": "2.57.4",
-      "resolved": "https://registry.npmjs.org/@supabase/supabase-js/-/supabase-js-2.57.4.tgz",
-      "integrity": "sha512-LcbTzFhHYdwfQ7TRPfol0z04rLEyHabpGYANME6wkQ/kLtKNmI+Vy+WEM8HxeOZAtByUFxoUTTLwhXmrh+CcVw==",
-      "dependencies": {
-        "@supabase/auth-js": "2.71.1",
-        "@supabase/functions-js": "2.4.6",
-        "@supabase/node-fetch": "2.6.15",
-        "@supabase/postgrest-js": "1.21.4",
-        "@supabase/realtime-js": "2.15.5",
-        "@supabase/storage-js": "2.12.1"
-      }
-    },
     "node_modules/@types/babel__core": {
       "version": "7.20.5",
       "resolved": "https://registry.npmjs.org/@types/babel__core/-/babel__core-7.20.5.tgz",
@@ -1603,15 +1536,12 @@
       "version": "24.3.1",
       "resolved": "https://registry.npmjs.org/@types/node/-/node-24.3.1.tgz",
       "integrity": "sha512-3vXmQDXy+woz+gnrTvuvNrPzekOi+Ds0ReMxw0LzBiK3a+1k0kQn9f2NWk+lgD4rJehFUmYy2gMhJ2ZI+7YP9g==",
+      "dev": true,
+      "license": "MIT",
       "dependencies": {
         "undici-types": "~7.10.0"
       }
     },
-    "node_modules/@types/phoenix": {
-      "version": "1.6.6",
-      "resolved": "https://registry.npmjs.org/@types/phoenix/-/phoenix-1.6.6.tgz",
-      "integrity": "sha512-PIzZZlEppgrpoT2QgbnDU+MMzuR6BbCjllj0bM70lWoejMeNJAxCchxnv7J3XFkI8MpygtRpzXrIlmWUBclP5A=="
-    },
     "node_modules/@types/prop-types": {
       "version": "15.7.13",
       "resolved": "https://registry.npmjs.org/@types/prop-types/-/prop-types-15.7.13.tgz",
@@ -1637,14 +1567,6 @@
         "@types/react": "*"
       }
     },
-    "node_modules/@types/ws": {
-      "version": "8.18.1",
-      "resolved": "https://registry.npmjs.org/@types/ws/-/ws-8.18.1.tgz",
-      "integrity": "sha512-ThVF6DCVhA8kUGy+aazFQ4kXQ7E1Ty7A3ypFOe0IcJV8O/M511G99AW24irKrW56Wt44yG9+ij8FaqoBGkuBXg==",
-      "dependencies": {
-        "@types/node": "*"
-      }
-    },
     "node_modules/@typescript-eslint/eslint-plugin": {
       "version": "8.8.1",
       "resolved": "https://registry.npmjs.org/@typescript-eslint/eslint-plugin/-/eslint-plugin-8.8.1.tgz",
@@ -4161,11 +4083,6 @@
         "node": ">=8.0"
       }
     },
-    "node_modules/tr46": {
-      "version": "0.0.3",
-      "resolved": "https://registry.npmjs.org/tr46/-/tr46-0.0.3.tgz",
-      "integrity": "sha512-N3WMsuqV66lT30CrXNbEjx4GEwlow3v6rr4mCcv6prnfwhS01rkgyFdjPNBYd9br7LpXV1+Emh01fHnq2Gdgrw=="
-    },
     "node_modules/ts-api-utils": {
       "version": "1.3.0",
       "resolved": "https://registry.npmjs.org/ts-api-utils/-/ts-api-utils-1.3.0.tgz",
@@ -4235,7 +4152,9 @@
     "node_modules/undici-types": {
       "version": "7.10.0",
       "resolved": "https://registry.npmjs.org/undici-types/-/undici-types-7.10.0.tgz",
-      "integrity": "sha512-t5Fy/nfn+14LuOc2KNYg75vZqClpAiqscVvMygNnlsHBFpSXdJaYtXMcdNLpl/Qvc3P2cB3s6lOV51nqsFq4ag=="
+      "integrity": "sha512-t5Fy/nfn+14LuOc2KNYg75vZqClpAiqscVvMygNnlsHBFpSXdJaYtXMcdNLpl/Qvc3P2cB3s6lOV51nqsFq4ag==",
+      "dev": true,
+      "license": "MIT"
     },
     "node_modules/update-browserslist-db": {
       "version": "1.1.1",
@@ -4512,20 +4431,6 @@
         "url": "https://github.com/sponsors/jonschlinkert"
       }
     },
-    "node_modules/webidl-conversions": {
-      "version": "3.0.1",
-      "resolved": "https://registry.npmjs.org/webidl-conversions/-/webidl-conversions-3.0.1.tgz",
-      "integrity": "sha512-2JAn3z8AR6rjK8Sm8orRC0h/bcl/DqL7tRPdGZ4I1CjdF+EaMLmYxBHyXuKL849eucPFhvBoxMsflfOb8kxaeQ=="
-    },
-    "node_modules/whatwg-url": {
-      "version": "5.0.0",
-      "resolved": "https://registry.npmjs.org/whatwg-url/-/whatwg-url-5.0.0.tgz",
-      "integrity": "sha512-saE57nupxk6v3HY35+jzBwYa0rKSy0XR8JSxZPwgLr7ys0IBzhGviA1/TUGJLmSVqs8pb9AnvICXEuOHLprYTw==",
-      "dependencies": {
-        "tr46": "~0.0.3",
-        "webidl-conversions": "^3.0.0"
-      }
-    },
     "node_modules/which": {
       "version": "2.0.2",
       "resolved": "https://registry.npmjs.org/which/-/which-2.0.2.tgz",
@@ -4684,26 +4589,6 @@
         "url": "https://github.com/chalk/ansi-styles?sponsor=1"
       }
     },
-    "node_modules/ws": {
-      "version": "8.18.3",
-      "resolved": "https://registry.npmjs.org/ws/-/ws-8.18.3.tgz",
-      "integrity": "sha512-PEIGCY5tSlUt50cqyMXfCzX+oOPqN0vuGqWzbcJ2xvnkzkq46oOpz7dQaTDBdfICb4N14+GARUDw2XV2N4tvzg==",
-      "engines": {
-        "node": ">=10.0.0"
-      },
-      "peerDependencies": {
-        "bufferutil": "^4.0.1",
-        "utf-8-validate": ">=5.0.2"
-      },
-      "peerDependenciesMeta": {
-        "bufferutil": {
-          "optional": true
-        },
-        "utf-8-validate": {
-          "optional": true
-        }
-      }
-    },
     "node_modules/yallist": {
       "version": "3.1.1",
       "resolved": "https://registry.npmjs.org/yallist/-/yallist-3.1.1.tgz",
diff --git a/sis-05/project/package.json b/sis-05/project/package.json
index 85fd282..f36553e 100644
--- a/sis-05/project/package.json
+++ b/sis-05/project/package.json
@@ -12,13 +12,13 @@
     "typecheck": "tsc --noEmit -p tsconfig.app.json"
   },
   "dependencies": {
-    "@supabase/supabase-js": "^2.57.4",
     "lucide-react": "^0.446.0",
     "react": "^18.3.1",
     "react-dom": "^18.3.1"
   },
   "devDependencies": {
     "@eslint/js": "^9.9.1",
+    "@types/node": "^24.3.1",
     "@types/react": "^18.3.5",
     "@types/react-dom": "^18.3.0",
     "@vitejs/plugin-react": "^4.7.0",
diff --git a/sis-05/project/src/dependencies.test.mjs b/sis-05/project/src/dependencies.test.mjs
new file mode 100644
index 0000000..84fe3cc
--- /dev/null
+++ b/sis-05/project/src/dependencies.test.mjs
@@ -0,0 +1,12 @@
+import { readFileSync } from "node:fs";
+import { describe, expect, it } from "vitest";
+
+const packageJson = JSON.parse(
+  readFileSync(new URL("../package.json", import.meta.url), "utf8")
+);
+
+describe("R3: dependency scope", () => {
+  it("R3: does not install the unused Supabase client", () => {
+    expect(packageJson.dependencies).not.toHaveProperty("@supabase/supabase-js");
+  });
+});
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
> npm ci --no-audit --no-fund
added 288 packages in 19s
npm warn install-scripts 1 package has install scripts not yet covered by allowScripts:
npm warn install-scripts   esbuild@0.25.12 (postinstall: node install.js)
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.

> npm run test
> vitest run

 RUN  v5.1.0 C:/Users/ARnur/Desktop/Software Enginering/se-practice/sis-05/project

 Test Files  3 passed (3)
      Tests  32 passed (32)
   Start at  02:03:30
   Duration  1.62s (transform 60%, import 22%, worker 9%, tests 8%)

> npm run lint
> eslint .

> npm run typecheck
> tsc --noEmit -p tsconfig.app.json

> npm run build
> vite build
vite v6.4.5 building for production...
Browserslist: caniuse-lite is outdated. Please run:
  npx update-browserslist-db@latest
✓ 1574 modules transformed.
dist/index.html                   0.73 kB │ gzip:  0.41 kB
dist/assets/index-B56KPq75.css   13.58 kB │ gzip:  3.38 kB
dist/assets/index-BVk6CdMq.js   163.97 kB │ gzip: 52.60 kB
✓ built in 7.18s
```

Tests and checks I did not run, and why:

`npm run dev`, `npm run preview`, `npm audit`, `python tests/check_sis.py` and `python tests/validate_submission.py` were not run after the mitigations. No browser behavior changed; `npm ci` used `--no-audit`. The Vite build warning about outdated `caniuse-lite` remains.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | `project/src/booking.ts` now maps the inputs in one `evaluateRules()` helper; all 32 tests pass. |
| R3 | 2 | 2 | 4 | 1 | 1 | 1 | `npm ls @supabase/supabase-js` reports `(empty)`; `npm ci` and the R3 test pass, and the lockfile removes the package tree. |
| R4 | 2 | 1 | 2 | 1 | 1 | 1 | Added `project/README.md` in commit `9e55c61`; it documents the project and setup commands matching `package.json`. |

**Remaining limitations and trade-offs:**

The R2 change reduces the chance that the boolean decision and reason-code path drift, but does not eliminate the need for tests when rules change. R3 removes an unused runtime dependency; `@types/node` remains as an explicit development dependency for the toolchain. R1's time-zone assumption and R5's fixture provenance remain unresolved. The build still reports an outdated Browserslist database, and a separate `npm audit` was not run.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add `src/utils/time.test.ts` with focused tests for `src/utils/time.ts`: valid and invalid `HH:MM` values, the `24:00` boundary, and minute/label conversions. Do not change product code; report any behavior issue instead. |
| Isolation (branch or worktree) | Use a separate worktree on branch `codex/agent-time-tests`, created from the reviewed `sis-05` commit. Do not work in the shared worktree. |
| Allowed files | Only `project/src/utils/time.test.ts`. If the test reveals a source-code issue, report it and stop for human review. |
| Commands | From `project/`: `npm ci`; `npm run test -- src/utils/time.test.ts`; `npm run lint`; `npm run typecheck`; `npm run build`. Do not run commands outside this list. |
| Time limit | 15 minutes. Stop and report status if the limit is reached. |
| Prohibited operations | Do not edit other files, change dependencies, use real personal data or secrets, deploy or publish, run destructive commands, or merge/commit to the shared branch. |
| Required artifacts | Changed-file list, short change summary, full diff, focused test output, full test output, lint/typecheck/build logs, and a note of risks, failures and assumptions. |
| Human approval, failure and rollback | The agent must not merge. The student reviews the diff, changed-file list and logs, then decides whether to cherry-pick/merge. If any command fails or the agent exceeds its limit, stop without merging and report the actual output. Preserve the diff and logs; rollback by discarding only the isolated worktree/branch after review, never by resetting the shared branch. |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

All critical local checks passed after the mitigations: `npm ci` installed 288 packages; `npm run test` passed 32 tests in 3 files; lint, typecheck and build passed. The build still warns that `caniuse-lite` is outdated, and the install reports that esbuild's script is not covered by the allowScripts policy. Confirmed R2 and R3 now score 2 and 1; R4's missing README was addressed and its residual score is 1. No confirmed risk reaches the no-GO threshold of 6. I choose CONDITIONAL because plausible R1 (campus versus device time zone, score 4) and R5 (sample-data provenance, score 3) remain unchecked. The audit is Level 2; CI and a general merge approval gate are absent. Owner: student; keep the demo read-only, verify fixture values are synthetic, and confirm the time-zone assumption before public use.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

I worked on Smart Campus, a room availability checker built with React and TypeScript. It checks whether a fictional room is free at a chosen time; bookings are not saved. I used Codex, which could read the README, source code, tests and `AGENTS.md`. It also pasted the relevant `AGENTS.md` instructions into our conversation. The report lists the model as `Luna 6.0`; I confirmed the model name shown in the interface: Luna 6.0.

The most useful suggestion was to check the Supabase dependency. It was declared in `package.json`, but a search found no use in `project/src`. A test failed before the fix and passed after the package was removed and dependencies were installed cleanly. The time-zone concern was weaker: the code reads the device’s local time, but I did not check whether that differs from campus time, so R1 remains plausible.

Codex ran the tests, lint, typecheck and build. I opened the app in a browser, reviewed the risk scores and approved the CONDITIONAL decision. The baseline had 31 passing tests; after adding the dependency test, there were 32. The duplicated setup in `booking.ts` was replaced with a shared `evaluateRules()` helper. A test that failed before this refactor was not useful because the behavior already passed before the change.

`AGENTS.md` lists the project’s commands and forbids committing secrets, production deployment and destructive actions. The README helped raise the audit to Level 2. CI and a general review gate remain future improvements. During Task 4, Codex did not change files, but its write tools were still available, so read-only behavior depended on my instruction rather than enforced permissions.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Codex, 2026-12-04 |
| Exact model | Luna 6.0 |
| Prompt (summary) | Read-only risk review of Smart Campus. Rules: no file access or edits, no commands or tests, no invented files or line numbers. Asked for at least five risk candidates across at least three categories, each with description, category, the exact file and lines that prompted it, what could happen, whether it is visible or inferred, and a safe human check. Full prompt text is in §5.1. |
| Output I used | Six risk candidates: device-local time zone in `time.ts`; duplicated rule-evaluation setup in `booking.ts`; possibly unused `@supabase/supabase-js`; sample booking data in `sampleData.ts`; missing `README.md`; a hypothetical prompt-injection risk in `explain.ts`. Full answer is in §5.1. |
| Problems I found in it | The assistant had write tools available, so read-only mode relied on my instruction. The model said itself that the Supabase item and the sample-data item were not established by the excerpts. Candidate 6 turned out to be unsupported: `mockAdapter` returns fixed fallback text and makes no model call. The prompt referred to excerpts already visible in the conversation instead of pasting them below it. |
| Changes I made | Labelled the six items in §5.2 as confirmed, plausible or unsupported. Dropped candidate 6 from the risk register. Kept the other five as R1–R5. |
| How I verified it | Opened `time.ts:33–35`, `booking.ts:20–26, 43–49`, `package.json:14–18`, `sampleData.ts:14–16` and `explain.ts:124–126`. Ran `rg -n -i "supabase" project/src` (no matches). Checked with `Test-Path project/README.md`, which returned `False`. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Codex, 2026-12-04 |
| Exact model | Luna 6.0 |
| Prompt (summary) | Mitigate R2: `canBook` and `availabilityReason` both build the same input for `evaluateAvailabilityRules`. Make the smallest change that removes the duplication. Keep public behavior and signatures unchanged, do not add new abstractions, and show a diff. If a failing test before the fix is not feasible, explain why. |
| Output I used | A private helper `evaluateRules()` in `project/src/booking.ts` that both exported functions call. Also an explanation that a behavioral test would pass both before and after the refactor, so a pre-fix failing test is not feasible. |
| Problems I found in it | The assistant first suggested a Strategy-style rules object or a separate service module. That is unjustified because there is only one rules implementation. A test asserting that the private helper is called would couple the test to implementation details. |
| Changes I made | Rejected the Strategy/service proposal and kept only the helper. Left the existing 31 tests unchanged. Documented in §8.1 why a failing-first test is not feasible. |
| How I verified it | Ran `npm run test` before (31 tests, 2 files) and after the change (all passing), then `npm run lint`, `npm run typecheck` and `npm run build`. Reviewed `git diff` to confirm that only `booking.ts` changed and that the reason precedence is the same. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Codex, 2026-12-04 |
| Exact model | Luna 6.0 |
| Prompt (summary) | Mitigate R3: `@supabase/supabase-js` is declared but not used under `project/src`. Write a test that fails while the package is declared, then remove the dependency, update the lockfile, run a clean install and show the diff. Do not update unrelated packages. |
| Output I used | `src/dependencies.test.mjs`, which asserts that `package.json` dependencies do not contain `@supabase/supabase-js`. Then the removal from `package.json`, the regenerated `package-lock.json`, and `@types/node@^24.3.1` added as a direct devDependency. |
| Problems I found in it | The first lockfile diff showed `@types/node` disappearing together with the Supabase tree, even though the toolchain uses Node types. The package had only been installed transitively. The diff also touched many lockfile lines, so I had to check that nothing unrelated changed. |
| Changes I made | Kept `@types/node` as an explicit devDependency. Rejected any update of unrelated packages. Approved the test as the proof of the fix. |
| How I verified it | Ran the new test before the fix (1 failed: unexpected property `@supabase/supabase-js`). After the change, `npm ci` (288 packages), `npm run test` (3 files, 32 tests), lint, typecheck and build all passed. `npm ls @supabase/supabase-js` reports `(empty)`. |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | No failed or errored checks are being kept in `submission.yml`. |
