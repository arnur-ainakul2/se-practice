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
| Exact model (with its version, or `not displayed`) | GPT-6 |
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
| 1 | Saved records are checked only as an array | correctness | Read `code/ui.js:15–36`; no runtime execution under the read-only prompt | confirmed | `readTasks()` checks only `Array.isArray`; `render()` assumes each entry has `title` and `dueDate`. Reproduce by storing `[{}]` and reloading. |
| 2 | Read/parse failures are reported as save failures | failure handling | Read `code/ui.js:57–70`; no runtime execution under the read-only prompt | confirmed | The catch covers `readTasks()` and `JSON.parse` as well as `setItem`. Invalid stored JSON makes submission show “Could not save” before a write is attempted. |
| 3 | Caught exceptions lose diagnostic details | maintainability | Read `code/ui.js:39–44, 57–71`; no runtime execution under the read-only prompt | confirmed | Both catch blocks omit the error object and logging, so the underlying cause is unavailable in the console. |
| 4 | Character limit may count code units rather than visible characters | correctness | Read `code/validation.js:3–5` and `code/index.html:19`; did not try Unicode boundary inputs | plausible | JavaScript `.length` and HTML `maxlength` count UTF-16 code units; whether that violates the contract depends on what “character” means. |
| 5 | Code README omits an app test procedure | testing | Read `code/README.md:7–16`; did not run tests | confirmed | README documents startup only, not how to repeat T1–T8. This is a documentation gap; it does not prove there are no tests elsewhere. |
| 6 | Static server handles requests without checking the HTTP method | security | Read `code/server.mjs:14–35`; did not send a request | plausible | No method guard is present; verify with `POST /`. Impact is low because it serves static files and binds to loopback. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** `readTasks()` now validates each stored entry with the same title and calendar-date rules used for new input, and requires the stored title to already be trimmed. Invalid or corrupted entries are rejected before rendering, so they cannot appear as tasks or interfere with duplicate checks.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/ui.js b/sis-06/code/ui.js
index 805f511..4960076 100644
--- a/sis-06/code/ui.js
+++ b/sis-06/code/ui.js
@@ -17,6 +17,12 @@ function readTasks() {
   if (!value) return [];
   const parsed = JSON.parse(value);
   if (!Array.isArray(parsed)) throw new Error("Saved task data has an unexpected format.");
+  const hasInvalidTask = parsed.some((task) => {
+    if (!task || typeof task !== "object" || Array.isArray(task)) return true;
+    const validated = validateTaskInput(task.title, task.dueDate);
+    return !validated.ok || validated.value.title !== task.title;
+  });
+  if (hasInvalidTask) throw new Error("Saved task data has an unexpected format.");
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
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
