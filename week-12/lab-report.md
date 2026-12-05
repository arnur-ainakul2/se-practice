# Week 12 — Lab report

**Name:**Ainakul Arnur
**Group:**Monday 16:00
**Date:**12-05-2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) |week-11|
| Baseline commit — Part 1, step 5 |af6d8a3|
| Code-based stack (language, framework, test runner) |React, TypeScript, Vite, Vitest|
| Low-code builder | |
| Assistant (tool) |Codex|
| Its exact model (with its version, or `not displayed`) |Luna 6.0|
| Where the code build ran (Bolt.new / my computer / Codespace) |my computer|

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | |
| The availability function (file and name) | `app/src/booking.ts` — `canBook`; the UI result is also calculated by `app/src/utils/availability.ts` — `checkAvailability`. |
| The booking data the page holds now | One fictional room, Aurora Hall 101 (not blocked); B1 09:00–10:00 and B2 12:00–13:00. |
| The behaviour I expect, in one sentence | The page checks a selected room and start/end time against the current time, the 120-minute limit, the room's blocked status, and existing bookings, then displays Available or Unavailable with reasons. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
Command: npm test

> vite-react-typescript-starter@0.0.0 test
> vitest run

 RUN  v5.1.0 C:/Users/ARnur/Desktop/Software Enginering/se-practice/week-12/app

 Test Files  2 passed (2)
      Tests  31 passed (31)
   Start at  23:40:12
   Duration  1.37s (transform 64%, import 19%, tests 9%, worker 7%)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check whether Room A-101 is available for a future start time and duration, so that I can see a clear decision and reason before making plans.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` and editable `now` time inputs; return `past_time` when `start <= now`, with a “Choose a start time later than now” message. | Start-time and current-time controls; workflow returns `past_time` when `start <= now`, with the same clear message. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Whole-number `durationMinutes` input; reject values <= 0 as `invalid_time` and values > 120 as `too_long`, with an explanatory message. | Whole-number duration input; apply the same validation and return `invalid_time` or `too_long` with an explanatory message. |
| SC3 | Overlapping bookings are unavailable. | Compare the requested interval with fixed B1 and B2 using `start < booking.end && end > booking.start`; show `overlap` and identify the conflicting booking. | Store fixed B1 and B2 as builder data; apply the same overlap rule and show `overlap` with the conflicting booking. |
| SC4 | Blocked room is unavailable. | Yes/no `roomBlocked` control; if yes, return `room_blocked` and “Room A-101 is blocked.” | Yes/no room-status control; if yes, return `room_blocked` and “Room A-101 is blocked.” |
| SC5 | Display a clear decision without changing existing bookings. | Show `isAvailable`, `reasonCode`, and `message`; keep B1 and B2 fixed and unchanged by checks. | Display the same three outputs; keep bookings in fixed data separate from requests so checks do not change them. |
| SC6 | Invalid input receives understandable feedback. | Validate the time format, whole-number duration, duration range, and end-of-day boundary; display the applicable reason code and a clear message. | Validate the same fields and boundaries in the workflow; display the applicable reason code and a clear message. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | Input: same-day time, `HH:MM` | Time input labelled Start time | Time picker / time input labelled Start time |
| `durationMinutes` | Input: whole number of minutes | Number input, integer, minimum 1 | Number input, whole minutes |
| `roomBlocked` | Input: yes / no | Yes/no select or toggle | Yes/no select or toggle |
| `now` | Input: same-day time, `HH:MM`; 09:00 in tests | Editable current-time input, set to 09:00 for tests | Editable current-time input, set to 09:00 for tests |
| `bookings` | Input: fixed list B1 10:00–11:00 and B2 14:00–15:00; never changed by a check | Read-only fixed data in the app | Fixed data collection/table, separate from check requests |
| `isAvailable` | Output: true / false | Read-only result display | Read-only boolean/text output |
| `reasonCode` | Output: `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, or `available` | Read-only result display | Read-only text output |
| `message` | Output: clear sentence explaining the decision | Read-only result message | Read-only result message |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/src/validation.ts` — `validateAvailabilityInput` | Parses same-day `HH:MM` start and current-time inputs, checks that duration is a positive whole number, and rejects intervals ending after 24:00 with `invalid_time`. |
| Availability calculation | `app/src/booking.ts` — `checkContractAvailability` | Applies the fixed precedence: `past_time`, `too_long`, `room_blocked`, `overlap`, then `available`; returns `isAvailable`, `reasonCode`, and a message without mutating bookings. |
| UI display | `app/src/App.tsx` — `App` / `onCheck` | Collects start, duration, blocked status and now; displays the fixed bookings and the decision, reason code, and message. |

### 4.2 How to run it

```text
From `week-12/app/`:
npm install
npm run dev

Run the existing and Week 12 tests:
npm test
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Contract supplied: the complete Week 12 README §3, including the scenario, fixed data, input/output fields, ordered rules and reason codes, SC1–SC6, and T1–T8.

Act as a software engineering assistant. Implement the Smart Campus availability contract in my computer project (React + TypeScript, Vite). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Implemented the Week 12 Smart Campus contract in the React + TypeScript + Vite project. Added input validation in `src/validation.ts`, the ordered deterministic decision function in `src/booking.ts`, and the form and result display in `src/App.tsx`. Updated the fictional room and fixed bookings to Room A-101, B1 10:00–11:00, and B2 14:00–15:00 in `src/data/sampleData.ts`; added contract result and booking types in `src/types.ts`; and added T1–T8 plus invalid-input tests in `src/contract.test.ts`.

Limitations: this is a local, read-only checker with fictional fixed data; it has no login, persistence, production database, or real booking workflow. The Week 11 explanation feature is not included in this screen.

Verification run: `npm test` — 3 test files passed, 41 tests passed; `npm run typecheck` — passed; `npm run build` — passed. No tests were reported as passing before they were run.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/App.tsx` | Replaced start/end form with contract inputs and output display | accept | Uses start plus duration, exposes the three required outputs, and keeps the data read-only. |
| `app/src/validation.ts` | Added time and duration validation | accept | Implements the first `invalid_time` rule and produces understandable feedback. |
| `app/src/booking.ts` | Added `checkContractAvailability` | accept | Applies the contract's rule order and half-open overlap check; existing Week 11 functions remain for their suite. |
| `app/src/data/sampleData.ts` | Changed fictional room and bookings to A-101, B1 and B2 | accept | Matches the fixed contract data and contains no personal data. |
| `app/src/types.ts` | Added contract booking, result, and reason-code types | accept | Makes the exact contract outputs and codes explicit. |
| `app/src/contract.test.ts` | Added T1–T8 and malformed-input tests | accept | Exercises the contract and verifies bookings stay unchanged. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | Run T1–T7, then inspect bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
