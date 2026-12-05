# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex | Luna 6.0 | Read-only risk review (Task 4) | None changed during the review; write tools were available. |
| Codex | Luna 6.0 | Project changes | `sis-05/project/AGENTS.md`, `sis-05/project/README.md`, `sis-05/project/src/booking.ts`, `sis-05/project/package.json`, `sis-05/project/package-lock.json`, `sis-05/project/src/dependencies.test.mjs`, ` |
| Codex | Luna 6.0 | Review of diff, lint, typecheck and build after changes | `sis-05/project/src/booking.ts`, `sis-05/project/package.json`, `sis-05/project/package-lock.json`, `sis-05/project/src/dependencies.test.mjs`, `sis-05/report.md` |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** no

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes 

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes
<!-- Name anything you accepted without reading. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
The assistant opened the file manually and pasted the relevant instructions into the conversation.


**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no — Codex helped draft the labels and scores; I reviewed and adopted them.

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
nope 

Signed: Ainakul Arnur
Date: 2026-12-05
