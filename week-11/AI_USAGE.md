# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex | Luna 6.0 (plan not recorded) | the feature: mock adapter, explain.ts, the button (Task 3) | `app/src/App.tsx`, `app/src/booking.ts`, `app/src/explain.ts`, `app/src/explain.test.ts`, `lab-report.md` |
| Model chat (tool not recorded) | exact model not recorded; same model used in all three fresh chats | the three prompts compared (Task 4) | none in the prompt chats; Codex added the selected `SYSTEM_INSTRUCTION` to `app/src/explain.ts` and recorded the comparison in `lab-report.md` |
| Claude | Sonnet 5.5 | read-only agentic review (Task 6) | none — "Do not edit files" |
| Codex | Luna 6.0 (plan not recorded) | the two fixes (Task 7) | `app/src/explain.ts`, `app/src/explain.test.ts`, `app/AGENTS.md`, `lab-report.md` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes 
<!-- Name anything you accepted without reading. -->

**No API key, token or provider call is anywhere in `app/src/`:** yes 

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes 
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every finding in §7.3 after verifying it myself:** yes 

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
Claude Sonnet 5.5 for the read-only code review in Task 6.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes 

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
nope 

Signed: Ainakul Arnur
Date:11/29/2026
