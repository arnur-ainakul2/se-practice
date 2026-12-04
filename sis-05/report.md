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

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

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

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
