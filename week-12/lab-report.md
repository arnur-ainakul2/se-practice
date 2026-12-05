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
| Low-code builder | Google Sheets |
| Assistant (tool) |Codex|
| Its exact model (with its version, or `not displayed`) |Luna 6.0|
| Where the code build ran (Bolt.new / my computer / Codespace) |my computer|

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | af6d8a3 |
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

The screenshot shows the original Week 11 checker before the Week 12 implementation: Aurora Hall 101, the current-time and requested start/end inputs, the timeline with existing bookings, an Unavailable result for the selected 14:00–15:00 slot because the displayed current time is 23:41, and the optional Explain availability controls. It is the pre-change baseline, not the Room A-101 contract build.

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

The desktop screenshot shows the full Room A-101 checker, including all four inputs, fixed bookings B1 and B2, the Check availability button, and the Available result with `isAvailable: true` and `reasonCode: available`. The narrow screenshot shows the page reflowing into a single vertical column: the inputs stack, labels and controls remain readable, and the content stays within the phone-width viewport. I used responsive Tailwind grid classes (`grid gap-4 sm:grid-cols-2`) and a fluid container with horizontal padding so controls fit narrow screens.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets (XLSX import is prepared; native import is pending). |
| Plan (must be a free one: say so) | Free personal Google account plan. |
| Built-in AI used (`no`, or `yes` and for what) | No. |
| Export (what is in `lowcode/`) | smart-campus-checker.xlsx with formulas and controls; bookings.csv; expressions.md; build_lowcode.mjs. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Cell C6, formatted as HH:MM for the same day. |
| Duration control | Cell C7, whole number of minutes. |
| Room-status control | Cell C8, dropdown with No / Yes. |
| Current-time control | Cell C9, formatted as HH:MM; use 09:00 for T1–T8. |
| Bookings data (where B1 and B2 live) | Fixed rows B19:D20: B1 10:00–11:00 and B2 14:00–15:00. The formulas only read these rows. |
| Availability workflow (the rules, in order) | Formula C13: invalid_time validation; past_time; too_long; room_blocked; overlap using strict boundary comparisons; available. C12 returns the boolean and C14 returns the message. |
| Expressions or scripts (paste each one) | C12, C13, and C14 formulas are included below. The complete formulas are also in lowcode/expressions.md. |

```text
C12 (isAvailable):
=C13="available"

C13 (reasonCode):
=IF(COUNT(C6,C7,C9)<>3,"invalid_time",IF(OR(C6<0,C6>=1,C9<0,C9>=1,C7<=0,C7<>INT(C7),C6+C7/1440>1),"invalid_time",IF(C6<=C9,"past_time",IF(C7>120,"too_long",IF(C8="Yes","room_blocked",IF(OR(AND(C6<$D$19,C6+C7/1440>$C$19),AND(C6<$D$20,C6+C7/1440>$C$20)),"overlap","available"))))))

C14 (message):
=IF(C13="invalid_time","Enter a whole duration from 1 to 120 minutes and an interval ending by 24:00.",IF(C13="past_time","Choose a start time later than now.",IF(C13="too_long","A booking can last at most 120 minutes.",IF(C13="room_blocked","Room A-101 is blocked.",IF(C13="overlap",IF(AND(C6<$D$19,C6+C7/1440>$C$19),"Overlaps booking B1 10:00-11:00.","Overlaps booking B2 14:00-15:00."),"Room A-101 is available "&TEXT(C6,"hh:mm")&"-"&TEXT(C6+C7/1440,"[h]:mm")&".")))))
```

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| none: imported the workbook into Google Sheets and confirmed the displayed available result and fixed B1/B2 data in the screenshot. | No workaround was needed for the demonstrated case. The controls are worksheet cells and the workflow uses formulas. |

### 5.4 Incomplete, mocked or simulated

The workbook was imported into Google Sheets. I ran T1–T8 there and confirmed the same availability decisions as the code build. There is no separate Google Form, live data source, login, or booking write action. The bookings and all test inputs are fictional.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · `available` (Vitest contract case passed) | PASS | Yes · `available` (user ran in Google Sheets) | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · `overlap` (Vitest contract case passed) | PASS | No · `overlap` (user ran in Google Sheets) | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · `room_blocked` (Vitest contract case passed) | PASS | No · `room_blocked` (user ran in Google Sheets) | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | validation error · `invalid_time` (Vitest contract case passed) | PASS | No · `invalid_time` (user ran in Google Sheets) | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | validation error · `too_long` (Vitest contract case passed) | PASS | No · `too_long` (user ran in Google Sheets) | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | validation error · `past_time` (Vitest contract case passed) | PASS | No · `past_time` (user ran in Google Sheets) | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · `available` (Vitest contract case passed) | PASS | Yes · `available` (user ran in Google Sheets) | PASS |
| T8 | Run T1–T7, then inspect bookings | still exactly B1 and B2 · `unchanged` | B1 and B2 unchanged after T1–T7 (Vitest contract case passed) | PASS | Yes · B1 and B2 unchanged after T1–T7 (user checked in Google Sheets) | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes. These are retrospective estimates, not live measurements.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 5 | 10 |
| Implementation | 30 | 35 |
| Debugging | 10 | 5 |
| Testing | 15 | 20 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects identified in T1–T8 (a number) | 0 | 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Review the source diff and run the Vitest suite, including the contract cases. | Inspect the edited input cells, formulas, dropdown and displayed result in Google Sheets; rerun T1–T8. |
| How it is exported | Source code and a production build (`npm run build`); supporting files can be packaged with the project. | Download as XLSX; export booking data as CSV; keep formulas documented in `lowcode/expressions.md`. |
| How it is version-controlled | Commit source and tests in Git; changes are visible as text diffs. | Commit the XLSX, CSV and formula documentation in Git; formula documentation is text-diffable, while XLSX changes need review in the sheet. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both builds passed all eight contract cases (8/8 each). | measured |
| Reviewing booking rules feels more direct in the code build because the logic and tests are readable as source; the sheet is easier to adjust visually but formulas need careful inspection. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Reviewed time/duration validation, result rendering, and workbook formulas. | ok | issue | Code rejects non-integer/non-positive durations and invalid HH:MM; Vitest rejects `abc` and `-5`. `App.tsx` renders `result.message` as JSX text, not HTML. Sheet formula returns `invalid_time` for invalid inputs and constructs messages from fixed text/time values, but the long invalid-input message is clipped in the displayed result cell; increase the row height or widen the cell. |
| Permissions and public sharing | Checked the code build is local with no published deployment; inspected Google Sheets sharing dialog. | ok | ok | Google Sheets dialog showed “Доступ ограничен” and only the owner listed; code app is not deployed publicly. |
| Secrets | Searched source, config, workbook formulas, and screenshots for keys/tokens. | ok | ok | No secrets or credentials found in reviewed Week 12 source, formulas, or evidence images. No `.env` file is used by this build. |
| Connector access | Searched for configured clients, network calls, imports, and external data sources. | ok | ok | No Supabase client initialization, `fetch`, API connector, or external data source is used. `@supabase/supabase-js` remains an unused dependency; see SCA. Low-code uses worksheet cells and formulas only. |
| Dependency and platform updates (SCA) | Ran `npm audit --json`; checked the production dependency tree separately. | issue | n/a | Code: 14 vulnerabilities total (1 low, 4 moderate, 8 high, 1 critical); production-only tree has 1 high in transitive `ws@8.18.3` via unused `@supabase/supabase-js` → `@supabase/realtime-js`. npm reports fixes available. Low-code has no app-level package dependencies; Google maintains the Sheets platform, which was not independently audited. |
| Safe manual runtime checks (DAST) | Typed `abc`, `-5`, and `<img src=x onerror=alert(1)>` into the duration control in each build and checked the results. | ok | ok | `evidence/code-dast-abc.png`, `code-dast-negative.png`, and `code-dast-html.png`, plus the corresponding `lowcode-dast-*.png` files, show `isAvailable: false` / `FALSE` and `reasonCode: invalid_time`. The HTML payload remained text and the result rendered; no script execution was observed. In Google Sheets the message cell is visibly clipped (see input/output row). |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6: Vitest contract cases all passed; user ran T1–T8 in Google Sheets and reported matching results. |
| Build and repair time | 40 min (estimated: 30 implementation + 10 debugging) | 40 min (estimated: 35 implementation + 5 debugging) | §7.1 retrospective estimates |
| Customization | Booking rules and UI are in TypeScript/React source; validation and availability are separate functions. | Rules/messages are spreadsheet formulas; controls and layout are cells in the Checker sheet. | `app/src/validation.ts`, `booking.ts`, `App.tsx`; `lowcode/expressions.md`, XLSX workbook. |
| Security controls | Explicit validation and text rendering; no active connectors/secrets. SCA found 14 dependency advisories, including one high in the production tree. | Restricted sharing; formula-only workflow and no connectors/secrets. Invalid feedback is clipped in the sheet display. Platform itself was not independently audited. | §8; `npm audit --json`; Google Sheets sharing dialog; `evidence/*-dast-*.png`. |
| Versioning / portability | Text source and tests are version-controlled in Git and reviewable as diffs; requires the React/Vite toolchain to develop/build. | XLSX, CSV, and formula documentation are exportable; workbook binary diffs are not readily reviewable, while formula documentation is text. | `app/`; `lowcode/smart-campus-checker.xlsx`, `bookings.csv`, `expressions.md`; Git. |
| Ongoing cost | No paid service was used for this local prototype; production hosting cost was not assessed. | Free personal Google account plan used; no paid add-ons or connected services in this prototype. | §5.1; `lowcode/README.md`; deployment/paid-tier costs not assessed. |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Context supplied from the worksheet:

§3 — Contract: one fictional Room A-101; fixed same-day bookings B1 10:00–11:00 and B2 14:00–15:00; test `now` is 09:00; `roomBlocked` defaults to no. Inputs are `start` (HH:MM), `durationMinutes` (whole minutes), `roomBlocked`, `now` (HH:MM), and fixed `bookings`; outputs are `isAvailable`, `reasonCode`, and `message`. Apply rules in order: invalid duration/time or end after 24:00 → `invalid_time`; start not after now → `past_time`; duration over 120 → `too_long`; blocked room → `room_blocked`; strict overlap (`start < booking.end && end > booking.start`) → `overlap`; otherwise → `available`. SC1 future start; SC2 duration 1–120 minutes; SC3 no overlap; SC4 blocked room unavailable; SC5 clear decision without changing bookings; SC6 understandable invalid-input feedback.

§6 — Identical tests and outcomes:
T1 11:30/60 → Available `available` (code PASS; Sheets PASS).
T2 10:30/60 → Unavailable `overlap` (code PASS; Sheets PASS).
T3 11:30/60, blocked=yes → Unavailable `room_blocked` (code PASS; Sheets PASS).
T4 11:30/0 → validation error `invalid_time` (code PASS; Sheets PASS).
T5 11:30/121 → validation error `too_long` (code PASS; Sheets PASS).
T6 08:00/30 → validation error `past_time` (code PASS; Sheets PASS).
T7 13:00/60 → Available `available` (code PASS; Sheets PASS).
T8 after T1–T7 → B1 and B2 unchanged (code PASS; Sheets PASS).
Both builds therefore have 8/8 passing contract cases; low-code results were run and reported by the user.

§7 — Retrospective time estimates, in minutes (setup / implementation / debugging / testing): code 5 / 30 / 10 / 15; Sheets 10 / 35 / 5 / 20. Build plus repair: 40 minutes each. Zero defects identified in T1–T8. Code changes are reviewed as source diffs and Vitest runs, exported as source/build, and version-controlled in Git. Sheets changes are reviewed in the cells/formulas, exported as XLSX/CSV with formulas documented, and version-controlled as files in Git. Measured: both 8/8. Impression: code rules/tests are more directly reviewable; Sheets is visually editable but its workbook diff is less readable.

§8 — Security checklist: input validation/output; permissions/public sharing; secrets; connector access; dependency/platform updates (SCA); safe manual runtime checks (DAST). Code: validation and JSX text rendering ok; local-only/no public deployment ok; no secrets ok; no active connector ok; SCA issue: 14 npm advisories (1 low, 4 moderate, 8 high, 1 critical), including one high production-tree advisory in `ws@8.18.3` through the unused Supabase dependency; DAST rejected `abc`, `-5`, and `<img src=x onerror=alert(1)>` as `invalid_time`, with no script execution observed. Sheets: formula validation and text-only output, restricted sharing, no secrets/connectors, no app dependencies (Google platform not independently audited); DAST rejected the same three inputs as `invalid_time`, with no script execution observed. Its invalid-input message is clipped in the visible result cell and needs a taller/wider cell.

Deck comparison prompt (sent exactly):

Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The answer, unedited:

```text
Both builds meet the same availability contract in the evidence available here: the code build passed all 8/8 contract tests, and you reported that T1–T8 in Google Sheets produced the same decisions. The estimated implementation-plus-debugging time is 40 minutes for each build; those figures are retrospective estimates, not stopwatch measurements.

The code build keeps input validation, deterministic booking rules, and the React display in separate source files, so its behavior can be changed and reviewed with ordinary code diffs and tests. The Google Sheets build exposes its inputs and formulas directly in a worksheet and exports as XLSX/CSV, which is convenient for this small fixed-data checker. Its formulas are less convenient to review as Git diffs because the workbook is binary.

The security evidence does not justify calling either platform secure by default. The sheet's sharing dialog showed restricted access, and the build uses no connectors or credentials. The code also uses no active connector or secret, but `npm audit` reported 14 advisories in its dependency tree (1 low, 4 moderate, 8 high, 1 critical); the production-only tree includes a high advisory in `ws@8.18.3` through the unused Supabase SDK dependency. The code's three hostile duration inputs and the same three inputs in Sheets returned `invalid_time`; the HTML string remained text. The Sheets error message is clipped in the displayed result cell, so the row height or width should be increased.

The time/cost comparison is limited to this prototype. No production deployment, paid plan, platform security audit, or long-term maintenance cost was measured. The reported times are estimates, and the free personal Google account plan used here does not establish the cost of a future deployed service.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both builds passed 8/8 contract cases. | Compared with all T1–T8 rows in §6; code results are from Vitest and Sheets results were reported after user runs. | confirmed |
| The Google Sheet's sharing was restricted and it has no connectors or credentials. | Inspected the sharing dialog (restricted, owner listed), formulas, workbook exports, and source for connector initialization/secrets. | confirmed |
| `npm audit` found 14 advisories, including one high in production `ws@8.18.3` via the unused Supabase dependency. | Ran full and production-only npm audits and `npm explain ws`; the dependency chain points to `@supabase/supabase-js` → `@supabase/realtime-js` → `ws`. | confirmed |
| The low-code error message is clipped, and timing values are estimates rather than measured durations. | Checked the three low-code DAST screenshots and §7.1's time entries, explicitly marked retrospective estimates. | confirmed |

### 9.4 My recommendation

**Recommended:** code-based

For this checker I recommend the code-based build. Both versions passed 8/8 cases and both have an estimated 40 minutes of implementation plus debugging, so the tests and effort do not show a speed or correctness advantage for either one. The code build keeps the rules and tests in reviewable source files, which is useful when the booking contract changes. Before treating it as ready to deploy, remove or update the unused Supabase dependency: `npm audit` found 14 advisories overall, including one high production-tree finding. The sheet is a reasonable prototype, but its error message is clipped and its formula changes are harder to review in Git.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The latest comparison checker run has no FAIL or ERROR checks. |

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
Codex helped me build the React/TypeScript availability checker, Vitest contract tests, and the Google Sheets version of the Room A-101 checker. It initially missed that §9.2 needed more than the deck's comparison prompt. I corrected this by adding the §3 contract, §6 test results, §7 time estimates, and §8 security checklist. I personally checked T7 (13:00, 60 min, ending exactly when B2 starts) and T8 (B1 and B2 unchanged after T1–T7) in both builds. I also typed `abc`, `-5`, and `<img src=x onerror=alert(1)>` into the duration field; all returned `invalid_time`, and the HTML stayed plain text. I learned that Google Sheets is not secure automatically: its `invalid_time` message was clipped in the cell, and `npm audit` found 14 advisories on the code side. I now consider T1–T8, the DAST inputs, the sharing settings, and the audit results personally verified.
