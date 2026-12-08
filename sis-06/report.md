# SIS #06 — Report

**Name:** Ainakul Arnur
**Group:** Monday 16:00
**Date:** 12/06/2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Task Due Date Checker — keeps a small personal task list with checked due dates |
| The feature (one line) | Add a task only when its title is valid, its due date is today or later, and the exact title/date pair is not already present |
| Starting version (`new`, or the commit hash of the unchanged starting version) | `73a244e` (`sis-06: starting version, unchanged`) |
| Code-based stack (language, framework) | JavaScript, plain HTML/CSS/ES modules and Node.js built-in HTTP server; no framework |
| Low-code platform and plan | Google Sheets — free Google account (plan/account to confirm when built) |
| Assistant (tool) | Codex desktop |
| Exact model (with its version, or `not displayed`) | GPT 6.0 |
| Environment (OS, browser, editor, runtime versions) | Windows 11 build 26300.0; Chrome; Visual Studio Code; Node.js v24.22.3; Python 3.12.10 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

The intended user is someone who needs a simple list of study or personal tasks and wants to see when each task is due. The problem is that a task list can accept incomplete entries, deadlines that have already passed, or the same task twice, leaving the list confusing. Task Due Date Checker lets the user enter a task name and a due date, then gives a clear result. A task name must contain non-space characters. The due date must be a valid calendar date that is today or later. A second task with the same name and date is treated as a duplicate. Accepted tasks are shown in a list and saved in the browser for this code version; if saving fails, the interface reports an error instead of claiming success.

The scope is limited to one user's small list on one browser and device. It includes checking the input, applying the date and duplicate rules, showing the result, and preserving accepted tasks in local browser storage. The low-code version will reproduce the same input, decision and visible result using the agreed free Google Sheets setup, once its available features are confirmed. The example tasks and dates are fictional. The feature does not include accounts, sharing, reminders, recurring tasks, collaboration, cloud synchronization, task editing, deletion, prioritization, or a production database. It does not prove that a task was completed; it only records a title and due date.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A task with a non-empty title and a due date of today or later is accepted, appears in the task list, and increases the task count by one. | normal | Run T1 and T2 in both versions; check the result, list and count. |
| AC2 | An empty or whitespace-only title is rejected with a title-required message; no task is added and the count stays unchanged. | invalid input | Run T4 and T5 in both versions; check the message, list and count. |
| AC3 | A due date before today is rejected with a past-date message; no task is added and the count stays unchanged. | invalid input | Run T3 in both versions; check the message, list and count. |
| AC4 | Submitting the same trimmed title and due date twice is rejected the second time as a duplicate; only one matching task remains. | invalid input | Run T6 in both versions; check the duplicate message and task list. |
| AC5 | If browser storage rejects a valid task write, the code version shows a storage error, does not show success, and does not add the task. | failure | Run T8 in the code version with the simulated storage write failure; check the error, list and count. Low-code equivalent: not available; T8 is NOT RUN. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `title`: text, 1–120 non-whitespace characters after trimming. `dueDate`: valid calendar date in `YYYY-MM-DD`, today or later. |
| Outputs | Accepted: task title and due date appear in the list and task count increases. Rejected: a clear reason is displayed and the list stays unchanged. Storage failure: error feedback and no success claim. |
| Rules | Trim title whitespace; reject an empty title or more than 120 characters; reject malformed dates and dates before local today; reject only an exact match of the trimmed title and date; allow different capitalization or a different date; append valid new tasks without changing existing entries. |
| Error feedback | Explain that a title is required, the date is invalid or in the past, the task/date pair already exists, or browser storage could not save the task. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | title `Prepare lab`; due date tomorrow | Accepted; listed with the entered date |
| 2 | title `Submit worksheet`; due date today | Accepted; listed with today's date |
| 3 | title `Old task`; due date yesterday | Rejected with a past-date message; list unchanged |

---
## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validation.js` | Trims and validates title and date format |
| Core logic | `code/logic.js` | Rejects past dates and exact title/date duplicates; returns the updated list for accepted tasks |
| User-facing output | `code/ui.js`, `code/index.html` | Shows feedback and renders accepted tasks; saves them in browser storage |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
node server.mjs
```
```

### 3.3 Demonstration

Captured in `evidence/code-demo.png` after running the page and demonstrating the feature.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | I asked Codex to start the SIS-06 project after choosing a task due-date checker. | To begin a code-based implementation for the selected feature. |
| 2 | decision | I selected a task name, due date, past-date rejection and duplicate checking as the feature rules. | These rules define the small feature to compare in both versions. |
| 3 | prompt | I asked Codex to make the files for the code-based version, then ran the app and checked its task input behavior. | To build the browser version and verify it against the feature rules before capturing the demonstration. |

---


## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets (XLSX imported into Google Sheets and confirmed working by the student) |
| Plan (`free` and its name) | free Google account |
| Built-in AI used? (`no` / `yes`: what it generated) | No |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `task_due_date_checker.xlsx`; formulas documented in `expressions.md`; imported workbook screenshot: `evidence/lowcode-demo.png`. |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | In the workbook, `Tasks!B7:C30` holds task names and due dates in editable cells. |
| Rules | `Tasks!D7:D30` checks trimmed titles, the 120-character limit, date type, past dates and repeated exact title/date pairs. |
| Outputs | The decision and error feedback appear in column D. The `Accepted Tasks` sheet displays accepted task/date pairs in the corresponding rows and leaves rejected rows blank. |
| Sample data | Fictional examples in rows 7–13 cover tomorrow, today, yesterday, an empty title, a duplicate and a repeated title with a different date. Relative date formulas keep the cases current. |
| Expressions | Formulas are in `task_due_date_checker.xlsx` and listed in `expressions.md`. They were recalculated before export and after reopening the XLSX; the student imported the workbook into Google Sheets and confirmed it works. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| The Google Drive connector is disabled by the administrator in this workspace, so Codex could not import the workbook into Google Drive. | The student imported the prepared XLSX into a free Google account and captured the actual Google Sheets evidence in `evidence/lowcode-demo.png`. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

The XLSX workbook was imported into Google Sheets and the student confirmed that it works; the imported sheet is shown in `evidence/lowcode-demo.png`. The storage-failure behavior has no controlled equivalent in this spreadsheet design, so low-code T8 is `NOT RUN`. No result is simulated.

---


## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | title = `Prepare lab`; due date = tomorrow | Task is accepted and shown with the entered title and date | Student confirms the valid task is accepted and displayed | PASS | `Prepare lab`, 2026-12-07 — `Task added` | PASS |
| T2 | boundary | title = `Submit worksheet`; due date = today | Task is accepted and shown with today's date | Student confirms a task due today is accepted and displayed | PASS | `Submit worksheet`, 2026-12-06 — `Task added` | PASS |
| T3 | boundary | title = `Old task`; due date = yesterday | Task is rejected with a past-date explanation; list is unchanged | Student confirms yesterday's date is rejected and the list stays unchanged | PASS | `Old task`, 2026-12-05 — `The due date cannot be in the past` | PASS |
| T4 | invalid | title is empty; due date = tomorrow | Task is rejected with a title-required message | Student confirms an empty title is rejected with a title-required message | PASS | Empty title, 2026-12-07 — `Enter a task name` | PASS |
| T5 | invalid | title contains only spaces; due date = tomorrow | Task is rejected with a title-required message | Student confirms a whitespace-only title is rejected with a title-required message | PASS | Whitespace-only title, 2026-12-07 — `Enter a task name` | PASS |
| T6 | repeated | Submit `Prepare lab` with tomorrow's date twice | Second submission is rejected as a duplicate; only one task remains | Student confirms the second exact title/date pair is rejected as a duplicate | PASS | Second `Prepare lab`, 2026-12-07 — `That task with this due date already exists` | PASS |
| T7 | normal | Add `Read chapter` due tomorrow and again due in two days | Both tasks are accepted because their title/date pairs differ | Student confirms both same-title tasks with different due dates are accepted | PASS | `Read chapter`, 2026-12-07 and 2026-12-09 — both `Task added` | PASS |
| T8 | error | Valid title and date while browser storage is unavailable | An error is shown and no success is reported | `Could not save the task. Browser storage may be unavailable.`; no success message shown | PASS | No equivalent browser-storage failure test in Google Sheets | NOT RUN |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

I used this chat in read-only mode for the review: AI read the listed source files and did not run the app or tests or modify code. The report was filled in after the review, separately, at the student's request.

What you sent, exactly:

```text
Perform a read-only review of the code-based version of the project in the folder sis-06/code. You may not modify, create or delete any files, apply any fixes, or run any command that writes anything. Only read files.

Context: Task Due Date Checker. A task is added only if its title is non-empty after trimming and no longer than 120 characters, the due date is a valid calendar date that is today or later, and the exact title+date pair does not already exist. If writing to browser storage fails, the app must show an error, must not show a success message, and must not add the task.

Review five areas: correctness, security, maintainability, testing and failure handling. Find at least five possible findings. For each one give:
- a short description and its area;
- status: confirmed, plausible or unsupported;
- the exact file and line numbers (only lines you actually read; if you are not sure of a line number, say so);
- why it may be a problem;
- how to verify or reproduce it;
- the possible impact.

Do not present assumptions as confirmed defects and do not invent findings. If fewer than five findings are confirmed, mark the rest plausible or unsupported. If an area has no findings, say so explicitly. At the end, list the files you read.
```

The answer, pasted unedited:

```text
## Read-only review

**Scope:** I inspected the listed files only. I did not run the app or tests, and I made no project file changes.

1. **Saved task records are not validated beyond checking that the top-level value is an array.**  
   **Area:** Correctness  
   **Status:** Confirmed by code inspection  
   **Evidence:** `code/ui.js:15–20, 25–36`  
   **Why it may be a problem:** A valid JSON array with malformed entries, such as `[{}]`, passes `readTasks()`. `render()` then displays missing task fields and counts the malformed entry.  
   **How to verify:** Put `[{}]` under the app’s storage key in browser storage, then reload the app.  
   **Possible impact:** Corrupted or manually altered saved data can appear as a task and interfere with duplicate checks.

2. **The 120-character limit counts JavaScript UTF-16 code units, not necessarily visible characters.**  
   **Area:** Correctness  
   **Status:** Plausible; “character” could mean code units in this specification  
   **Evidence:** `code/validation.js:3–5`; `code/index.html:19`  
   **Why it may be a problem:** Some symbols, such as many emoji, use two UTF-16 code units. A title containing 61 such symbols has a `.length` of 122 and may be rejected despite having fewer than 120 visible symbols.  
   **How to verify:** Try a title with 61 emoji and compare the observed limit with the intended meaning of “120 characters.”  
   **Possible impact:** The limit may not match what users understand as a character count.

3. **The submit handler can report a save error when it failed before attempting to save.**  
   **Area:** Failure handling  
   **Status:** Confirmed by code inspection  
   **Evidence:** `code/ui.js:57–70`  
   **Why it may be a problem:** The same `try` block includes reading and parsing existing data, adding the task, writing it, and rendering. Any thrown error in those steps produces “Could not save the task.”  
   **How to verify:** Store invalid JSON under the app’s storage key and submit a valid task. `JSON.parse` fails before `setItem`, but the save-error message is shown.  
   **Possible impact:** The message can mislead users about what failed and make troubleshooting harder.

4. **Storage errors are caught without retaining diagnostic details.**  
   **Area:** Maintainability  
   **Status:** Confirmed by code inspection  
   **Evidence:** `code/ui.js:39–44, 57–71`  
   **Why it may be a problem:** The `catch` blocks do not capture or log the exception, so the cause is not available in the console.  
   **How to verify:** Trigger a storage or parsing error and inspect the console; the catch blocks provide no diagnostic output.  
   **Possible impact:** Future debugging may take longer because different failures produce only generic messages.

5. **The code README does not document how to run the common test cases.**  
   **Area:** Testing  
   **Status:** Confirmed as a documentation gap  
   **Evidence:** `code/README.md:7–16`  
   **Why it may be a problem:** It explains how to start the app, but not how to run or record the T1–T8 checks.  
   **How to verify:** Follow the README; it has launch instructions but no test procedure or test command.  
   **Possible impact:** Another developer may not know how to repeat the expected checks. This does not establish that the project has no tests outside `code/`.

6. **The local server does not reject unsupported HTTP methods.**  
   **Area:** Security  
   **Status:** Plausible; low impact for this loopback-only static app  
   **Evidence:** `code/server.mjs:14–34, 35`  
   **Why it may be a problem:** The request handler does not check `request.method`, so requests such as `POST /` are handled like requests for a static file.  
   **How to verify:** Send a `POST /` request and check whether the server returns the page instead of `405 Method Not Allowed`.  
   **Possible impact:** Unexpected method handling could complicate future extensions. The server binds to `127.0.0.1`, and I found no state-changing HTTP route.

**Other security observation:** I found no confirmed XSS issue in the reviewed files. Task values are rendered with `textContent` in `code/ui.js:29–31, 75`, and the server includes a path containment check and `X-Content-Type-Options: nosniff` in `code/server.mjs:24–31`.

**Files read:**

- `sis-06/code/validation.js`
- `sis-06/code/logic.js`
- `sis-06/code/ui.js`
- `sis-06/code/server.mjs`
- `sis-06/code/index.html`
- `sis-06/code/README.md`
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Saved records are checked only as an array | correctness | Read `code/ui.js:15–36`; no runtime execution under the read-only prompt | confirmed | `code/ui.js:15–36`: `readTasks()` checks only `Array.isArray`; `render()` assumes each entry has `title` and `dueDate`. Reproduce by storing `[{}]` and reloading. |
| 2 | Read/parse failures are reported as save failures | failure handling | Read `code/ui.js:57–70`; no runtime execution under the read-only prompt | confirmed | `code/ui.js:57–70`: the catch covers `readTasks()` and `JSON.parse` as well as `setItem`. Invalid stored JSON makes submission show “Could not save” before a write is attempted. |
| 3 | Caught exceptions lose diagnostic details | maintainability | Read `code/ui.js:39–44, 57–71`; no runtime execution under the read-only prompt | confirmed | `code/ui.js:39–44, 57–71`: both catch blocks omit the error object and logging, so the underlying cause is unavailable in the console. |
| 4 | Character limit may count code units rather than visible characters | correctness | Read `code/validation.js:3–5` and `code/index.html:19`; did not try Unicode boundary inputs | plausible | JavaScript `.length` and HTML `maxlength` count UTF-16 code units; whether that violates the contract depends on what “character” means. |
| 5 | Code README omits an app test procedure | testing | Read `code/README.md:7–16`; did not run tests | confirmed | `code/README.md:7–16` documents startup only, not how to repeat T1–T8. This is a documentation gap; it does not prove there are no tests elsewhere. |
| 6 | Static server handles requests without checking the HTTP method | security | Read `code/server.mjs:14–35`; did not send a request | plausible | No method guard is present; verify with `POST /`. Impact is low because it serves static files and binds to loopback. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** `readTasks()` validates each stored entry with the same title and calendar-date rules used for new input, and requires the stored title to already be trimmed. I consolidated the array and record checks into one guard that throws the same error, keeping invalid or corrupted entries out of rendering and duplicate checks.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/ui.js b/sis-06/code/ui.js
index 6ade15e..62578d6 100644
--- a/sis-06/code/ui.js
+++ b/sis-06/code/ui.js
@@ -16,13 +16,11 @@ function readTasks() {
   const value = localStorage.getItem(STORAGE_KEY);
   if (!value) return [];
   const parsed = JSON.parse(value);
-  if (!Array.isArray(parsed)) throw new Error("Saved task data has an unexpected format.");
-  const hasInvalidTask = parsed.some((task) => {
+  if (!Array.isArray(parsed) || parsed.some((task) => {
     if (!task || typeof task !== "object" || Array.isArray(task)) return true;
     const validated = validateTaskInput(task.title, task.dueDate);
     return !validated.ok || validated.value.title !== task.title;
-  });
-  if (hasInvalidTask) throw new Error("Saved task data has an unexpected format.");
+  })) throw new Error("Saved task data has an unexpected format.");
   return parsed;
 }
```

The re-test (the real output, or the T-cases run again and their results):

```text
In-memory Node DOM/localStorage harness:
PASS: malformed saved record is rejected; no row rendered or counted.
PASS: valid saved task still renders and is counted.
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:** I separated reading/parsing saved tasks from writing new tasks. Read failures now display `Could not load saved tasks`, while only a failed `localStorage.setItem` displays `Could not save the task`. This prevents the UI from saying saving failed when no write was attempted and preserves the T8 storage-write failure response.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/ui.js b/sis-06/code/ui.js
index 4960076..6ade15e 100644
--- a/sis-06/code/ui.js
+++ b/sis-06/code/ui.js
@@ -60,21 +60,31 @@ form.addEventListener("submit", (event) => {
     return;
   }
 
+  let tasks;
+  try {
+    tasks = readTasks();
+  } catch {
+    showFeedback("Could not load saved tasks. Browser storage may be unavailable.", "error");
+    return;
+  }
+
+  const result = addTask(tasks, validated.value, localToday());
+  if (!result.ok) {
+    showFeedback(result.message, "error");
+    return;
+  }
+
   try {
-    const tasks = readTasks();
-    const result = addTask(tasks, validated.value, localToday());
-    if (!result.ok) {
-      showFeedback(result.message, "error");
-      return;
-    }
     localStorage.setItem(STORAGE_KEY, JSON.stringify(result.tasks));
-    render(result.tasks);
-    form.reset();
-    dateInput.min = localToday();
-    showFeedback(result.message, "success");
   } catch {
     showFeedback("Could not save the task. Browser storage may be unavailable.", "error");
+    return;
   }
+
+  render(result.tasks);
+  form.reset();
+  dateInput.min = localToday();
+  showFeedback(result.message, "success");
 });
 
 function showFeedback(message, kind) {
```

The re-test (the real output, or the T-cases run again and their results):

```text
In-memory Node DOM/localStorage harness:
PASS: malformed stored JSON reports a load error; setItem is not called.
PASS: storage write failure shows the save error, no success, and no task is added.
PASS: successful write still adds and displays a valid task.
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Fictional task titles and due dates in browser `localStorage`; the rendered task list, count and feedback; the spreadsheet formulas and fictional sample rows. |
| Trust boundaries | User input crosses into browser JavaScript; the app reads/writes same-origin browser storage and loads static files from a localhost server; the low-code workbook is imported into the student's Google account and Google Sheets. |
| Attack surfaces | Task title and date fields, stored JSON, DOM rendering, HTTP paths served on localhost, spreadsheet input cells/formulas, and account-level sharing controls. |
| Likely misuse | Enter malformed or hostile text, try past dates or duplicates, alter stored JSON, import with a mismatched locale/time zone, or accidentally share the spreadsheet publicly. No real student records or credentials are part of the feature. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Read validation, task rules, saved-record validation and rendering in `validation.js`, `logic.js` and `ui.js`. | ok | `validation.js:3–14` validates trimmed titles and calendar dates; `logic.js:3–12` rejects past dates and duplicates; `ui.js:15–26, 29–42` validates stored records and renders fields via text nodes. |
| Injection or XSS | Searched for common HTML/JavaScript sinks and ran the localhost app with a script-like task title. | ok | No `innerHTML`, `eval`, `document.write` or similar sink found. `<script>alert(1)</script>` appeared literally in the task list; no JavaScript dialog opened (`ui.js:35–38, 91`). |
| Permissions | Checked server binding, browser storage use and whether the code defines accounts or permission APIs. | ok | `server.mjs:14–35` serves static files and binds to `127.0.0.1`; task data is kept in same-origin `localStorage` (`ui.js:4, 16, 78`). The code has no account or role system. |
| Public sharing | Checked the Google Sheets sharing dialog screenshot supplied by the student. | ok | The dialog shows “Доступ ограничен” (Restricted) and says only people with access can open the link. No public link access is enabled. |
| Secrets | Searched project text files for credential-like strings and reviewed code imports/configuration. | ok | No credential values were found; source uses Node built-in modules and local modules. The workbook examples use fictional task data. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static analysis means reading source without running it to spot unsafe patterns and data flows. | Manually reviewed `validation.js`, `logic.js`, `ui.js`, `server.mjs` and `index.html`; searched for common HTML/JavaScript injection sinks. No automated linter was run. | No confirmed injection sink found; user-controlled task text is written with `textContent`. The method-filtering concern remains only plausible and low-impact (§6.2, finding 6). |
| DAST | Dynamic testing means running the app and supplying hostile or boundary inputs while observing its behavior. | Ran the app at `http://127.0.0.1:8000`; submitted `<script>alert(1)</script>` with a future date and a 121-character title. | The script-like title was displayed literally and opened no dialog. The 121-character title showed `Task names must be 120 characters or fewer.` and did not increase the count. These checks cover only the tested inputs. |
| SCA | Software composition analysis checks third-party dependencies and their known vulnerabilities. | Reviewed the imports and `code/README.md`; the code uses Node built-ins and local modules and has no third-party package manifest. `npm audit` was not run because there are no npm dependencies. | No third-party dependencies to audit. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

The assistant could read and edit files in the project workspace and run shell commands; Git writes required elevated permission. This task's review was read-only, and the later fixes were made only after explicit instruction. The app does not send task titles to a model: they pass through validation, local storage and `textContent`. If an AI feature is added later, task text must be treated as untrusted data rather than instructions.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

These are retrospective whole-minute estimates; no timer log was kept, so adjust them if your own recollection differs.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 20 | 20 |
| Implementation | 90 | 70 |
| Debugging | 40 | 45 |
| Testing | 45 | 35 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 7/8 | §5: code T1–T8 are PASS (8); low-code T1–T7 are PASS and T8 is NOT RUN because the spreadsheet has no browser-storage failure equivalent. |
| Customization | Separate JavaScript validation, task logic and UI; rules can be changed in `validation.js` and `logic.js`. | Rules are spreadsheet formulas in `Tasks!D7:D30`; accepted rows are displayed by formulas in the `Accepted Tasks` sheet. | `code/validation.js`, `code/logic.js`, `code/ui.js`; `lowcode/expressions.md` and `lowcode/task_due_date_checker.xlsx`. |
| Maintainability | Source is split into named modules and changes are visible as text diffs in Git; the review fixes are recorded in separate commits. | Formula rules are repeated through sheet ranges; expressions are documented separately, while the workbook is stored as a binary XLSX that does not show formula changes as readable Git diffs. | `code/` modules; commits `4d017ba` and `1c2d58f`; `lowcode/expressions.md` and `.xlsx` export. |
| Security controls | Input is validated, task text is rendered with `textContent`, and the server binds to `127.0.0.1`; browser storage is same-origin and has no account controls. | Input/date/duplicate rules are formulas; the student's sharing dialog screenshot shows “Доступ ограничен,” so only granted users can open the sheet. | §7.2 and §7.3; `code/ui.js`, `code/server.mjs`; supplied Google Sheets sharing screenshot. |
| Portability / versioning | Runs with Node.js and a browser using files in `code/`; source and fixes are tracked in Git with commit history. | Exported XLSX can be imported into Google Sheets, but formulas and locale/date behavior depend on spreadsheet compatibility/settings; version history is in the account and the binary export is less reviewable in Git. | `code/README.md`, `code/`; `lowcode/README.md`, `lowcode/task_due_date_checker.xlsx`, §4.3. |
| Cost | No paid service or third-party package is required; Node.js and a browser run it locally. | Built and tested with a free Google account; no paid plan or built-in AI used. | `code/README.md`, no third-party package manifest; §4.1 records `free Google account` and built-in AI `No`. |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

I would select the code-based version for this feature. It passed all eight common cases, including T8, which checks the required storage-write failure behavior; the Google Sheets version passed seven and could not run that case. The code keeps validation, task rules and display in separate files, and its fixes are recorded as Git commits. The spreadsheet is a useful portable demonstration, but its formula rules and account-level sharing settings are less directly reviewable as source changes.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Findings 1 and 2 were confirmed and fixed. Findings 3 (caught exceptions are not retained for diagnostics) and 5 (the code README has no procedure for repeating T1–T8) remain confirmed maintenance/documentation gaps. |
| Fixes | Finding 1: `readTasks()` validates saved entries before rendering. Finding 2: loading/parsing errors and write errors now produce distinct messages. Both fixes are documented with diffs and re-tests in §6.3–§6.4 and separate commits. |
| Remaining limitations | Low-code T8 is NOT RUN because Google Sheets has no equivalent to this app's browser-storage write failure. The code has no automated test command documented in its README; timing figures in §8 are retrospective estimates. |
| Residual security risks | Code tasks are stored in same-origin `localStorage`, which is not encrypted and has no account or access-control layer. The local server is for loopback use. The Google Sheet is restricted to explicitly granted users, but its owner can change sharing settings. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

The selected code-based version passed all eight cases in §5, including the storage-write failure case T8, so no code-based test is marked FAIL. I consider it ready for this local, single-user demonstration, with conditions: document how to repeat the tests and retain useful exception details to address confirmed findings 5 and 3. It is not a shared or production task service; its browser storage has no account-based protection.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

Codex helped me put together the code version, prepare the spreadsheet, and organize the report. It was useful when I needed a second look at the browser storage behavior. The code review pointed me to saved data and error handling, but I learned not to accept every finding as a real bug. Finding 1 was confirmed: malformed saved data could be treated as a task, and the fix stopped that. Finding 2 was also confirmed because a read error could be shown as a save error. I did not reproduce findings 4 and 6, about emoji length and HTTP methods. I cannot call them wrong, but they are still unverified and may not affect this small app.

I checked the task cases myself: the code version passed T1–T8, and the sheet passed T1–T7; T8 did not apply to the sheet. I also tried a script-like title and a title over 120 characters, and checked the sheet's restricted sharing setting. These checks helped me choose the code version because I could review its files and test the storage failure. The spreadsheet was a useful second version, though its formulas are harder for me to track.

**Next improvement:**
Add instructions to the README for running T1–T8 again.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Codex desktop, 2026-12-08 (date of the code-based implementation commit `829a0e9` and low-code commit `3be2cf7`; exact chat date was not separately logged) |
| Exact model | GPT-6 |
| Prompt (summary) | I chose the Task Due Date Checker and its rules (non-empty title, date today or later, and no exact title/date duplicate), then asked Codex to begin SIS-06 and prepare the code-based files and low-code workbook. |
| Output I used | `code/validation.js`, `code/logic.js`, `code/ui.js`, `code/index.html`, `code/server.mjs`, `code/README.md`, and the formula-based `lowcode/task_due_date_checker.xlsx`. |
| Problems I found in it | In the first Google Sheets run, the sheet treated 2026-12-05 as today even though my local date was 2026-12-06. I used 2026-12-06 as today in the final recorded T1–T7 results. The code review later found the separate issues in Exchange 2. |
| Changes I made | I chose the feature rules, imported the XLSX into Google Sheets, and checked the implementations against T1–T8. After the review, I explicitly authorized the two fixes documented in §6.3–§6.4. |
| Verification sources | Code-based demo at `127.0.0.1:8000`; §5 T1–T8 (8/8 PASS in code, T1–T7 PASS and T8 NOT RUN in low-code); `evidence/code-demo.png` and `evidence/lowcode-demo.png`. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Codex desktop, read-only review; 2026-12-08 is the date of the related finding-fix commits (`4d017ba`, `1c2d58f`); the exact review chat date was not separately logged. |
| Exact model | GPT-6 (same model recorded in §1) |
| Prompt (summary) | Read-only review of `sis-06/code` across correctness, security, maintainability, testing and failure handling. The prompt prohibited file changes and write commands, and requested at least five findings with status, file/line evidence, verification steps and impact. |
| Output I used | Six candidate findings in §6.1–§6.2. Findings 1 and 2 were confirmed and fixed; findings 3 and 5 remain confirmed gaps; findings 4 and 6 remain plausible. |
| Problems I found in it | The review did not run the app or tests, so its conclusions initially came from source inspection only. I did not reproduce findings 4 (emoji length counting) or 6 (missing HTTP-method check), so they remain unverified, not proven defects. |
| Changes I made | At my request, finding 1 was fixed by validating saved records in `readTasks()`, and finding 2 by separating load/parse errors from write errors. Diffs and re-tests are in §6.3–§6.4; commits are `4d017ba` and `1c2d58f`. |
| Verification sources | Read `code/ui.js`, `validation.js`, `logic.js`, `server.mjs`; in-memory DOM/localStorage re-tests in §6.3–§6.4; T8 storage-failure behavior and localhost hostile/boundary input checks in §7.3. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
