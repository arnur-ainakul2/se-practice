# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:**Ainakul Arnur
**Group:** Monday 16:00
**Date:**12/11/2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Bolt.new, free tokens. |
| Assistant (tool) | Bolt.new for generation; Codex for planning, design and report support. |
| Exact model (with its version, or `not displayed`) | Bolt.new: not displayed; Codex: GPT-6 (version not displayed). |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML, CSS and vanilla JavaScript, with Vite as the static build tool. |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | English, Kazakh and Russian; English is the first-visit default. |
| Hosting (InfinityFree, the subdomain) | InfinityFree free subdomain; subdomain not selected yet. |
---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Employers and recruiters looking for a candidate for an internship or entry-level position. |
| User goals | Quickly review the candidate's education, skills, projects and career interests to decide whether they may be suitable for an internship or entry-level role, and find a safe way to contact them. |
| Scope | A responsive personal portfolio in Kazakh, Russian and English for employers and recruiters. It will present KBTU education and major, previous school, interests, achievements or completed subjects, hobbies and extracurriculars, projects and skills, future study or career plans, a contact method, and a short privacy statement. Personal facts and examples will be added only after the student verifies them. |
| Constraints | Use only Bolt.new free tokens; publish on a free InfinityFree subdomain over HTTPS; provide complete kk, ru and en versions; keep the released source in `tsis-01/site/` under 25 MB; do not publish student ID, address, phone, grades or documents; finish the required evidence by 11 December 2026. |
| Risks | Incorrect or overstated personal claims could mislead employers; translation gaps could make the portfolio inconsistent; private information or unlicensed material could be exposed; the site or its assets could fail after deployment. |
| Exclusions | Student ID, home address, phone number, grades, identity documents and certificates as files; information or photos of other people without permission; paid hosting, domain or platform tokens. Authentication and private content are outside the initial scope. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The home section presents a concise professional introduction and verified KBTU education and major. |
| FR-02 | The portfolio presents the student's previous high school, if the student approves publishing its name. |
| FR-03 | The portfolio presents verified interests, hobbies and extracurricular activities. |
| FR-04 | The portfolio presents verified achievements, completed subjects or a learning portfolio with accurate descriptions. |
| FR-05 | The portfolio presents projects and specific evidence of the skills used in them. |
| FR-06 | The portfolio presents the student's future study or career plans. |
| FR-07 | A visitor can switch the complete site among Kazakh, Russian and English, and the selected section or page is preserved. |
| FR-08 | The site provides a student-approved contact method and a short privacy statement. |
| FR-09 | The site provides clear navigation to its main sections. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | At viewport widths from 320 px to 1440 px, the page has no horizontal overflow and all content and controls remain usable. |
| NFR-02 | Usability | On desktop, a visitor can reach any main section in one navigation action; on mobile, opening the menu and selecting a section takes no more than two actions. |
| NFR-03 | Accessibility | All interactive controls work by keyboard; every content image has meaningful alternative text; normal text meets a 4.5:1 contrast ratio. |
| NFR-04 | Privacy | The published site and its source contain no student ID, home address, phone number, grades, identity documents or unapproved personal information about others. |
| NFR-05 | Security | The repository contains no credentials or secrets; the public site uses HTTPS and does not expose private data or collect visitor data without a stated purpose. |
| NFR-06 | Performance | The initial page and its local assets total no more than 2 MB, and the page loads without a blocking third-party script. |
| NFR-07 | Maintainability | Kazakh, Russian and English text is kept in clearly separated language data; changing a translation does not require duplicating the page structure. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As an employer, I want to see the candidate's education and introduction so that I can understand their background quickly. |
| US-02 | As a recruiter, I want to review the candidate's projects and demonstrated skills so that I can assess their practical experience. |
| US-03 | As a visitor, I want to choose Kazakh, Russian or English so that I can read the portfolio in my preferred language. |
| US-04 | As a visitor, I want clear navigation between sections so that I can find relevant information quickly. |
| US-05 | As a potential employer, I want a safe contact method so that I can reach the candidate without needing private information. |
| US-06 | As a visitor on a phone, I want the content and controls to fit my screen so that I can use the portfolio without horizontal scrolling. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The home section has loaded. | The employer opens the portfolio. | A concise introduction and verified KBTU education and major are available in the page content. |
| AC-02 | US-02 | The projects or skills section has loaded. | The recruiter reviews each published entry. | Each entry has an accurate description and identifies the skills it demonstrates. |
| AC-03 | US-03 | The visitor is viewing a section in one language. | The visitor selects another language. | The same section remains open and its essential text is shown in the selected language. |
| AC-04 | US-04 | The portfolio page is open. | The visitor selects a main navigation item. | The matching section is reached and the navigation remains usable. |
| AC-05 | US-05 | The contact section is visible. | The potential employer follows the published contact method. | The method opens or displays the student-approved contact route and does not reveal a phone number or address. |
| AC-06 | US-06 | The site is opened at a viewport 320 px wide. | The visitor reads the page and uses its controls. | No horizontal page scrolling is needed and all content and controls remain usable. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Verified portfolio content and section structure | FR-01–FR-06, US-01, US-02 | must | 1 | planned |
| Three-language navigation, safe contact and privacy statement | FR-07–FR-09, US-03–US-05 | must | 1 | planned |
| Responsive and accessible page layout | NFR-01–NFR-05, US-06 | must | 2 | planned |
| Optimize page weight and keep translations maintainable | NFR-06–NFR-07 | should | 2 | planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | 0e9eb2e | Asked whether user goals meant the student's goals or visitors' goals; clarified that they mean the visitors' goals. | Added §2 requirements and §3 content inventory, privacy classification, risk assessment and contact plan. |
| CP2 Design | 2026-12-11 | d92ea37 | Confirmed the student created the Spine logo and approved its use. | Added the sitemap, desktop and mobile wireframes, editable use-case and component diagrams, architecture and multilingual plan, design trade-offs, and component/licence inventory. |
| CP3 Prototype | 2026-12-11 | c627da2 | The exact initial Bolt prompt was already recorded in §5.1. | Committed the first usable Bolt output unchanged in `site/`; recorded its commit hash and preserved the initial prompt. |
| CP4 Quality | | | | |
| CP5 Launch | | | | |
---


## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

At CP1, `planned` means the item is intended for all three language versions but the translations
have not been written yet; `pending` means the student must still supply or confirm the item.

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Introduction and KBTU education: Information Systems, year 3 | planned | planned | planned | Facts supplied by the student; student owns the personal description. | Student-approved personal facts; original wording to be reviewed by the student. |
| Previous school: ENT SCHOOL No. 125 | planned | planned | planned | School name and attendance fact supplied by the student. | Student approved publishing the school affiliation; no school logo or third-party image selected. |
| Learning portfolio: Flutter / mobile development | planned | planned | planned | Learning status and skills supplied by the student. | Student's own description; no third-party text or code copied into the site. |
| Spine project: v1.0.0 personal reading shelf app | planned | planned | planned | Product and technical details supplied by the student; the student is the sole developer. Project uses Open Library and restful-api.dev APIs. | Student-authored project description; reuse of the Lab 2 core is permitted by the course condition. Verify project evidence and third-party asset terms before launch; do not copy credentials into the portfolio. |
| Spine feature summary and technical highlights | planned | planned | planned | Student reports that v1.0.0 works against real APIs and includes Explore, book detail, shelf CRUD and validation, stats, ShelfRow join, auth gate, settings, cached snapshots, fake mode, provider/ChangeNotifier, repository interfaces, HTTP/fake implementations, and 62 offline tests. | Claims are student-provided and must be checked against the project and release before publication; future ideas and uncompleted checks are not presented as shipped features. |
| Spine project logo | planned | planned | planned | Image created by the student and supplied in this conversation. | Student is the creator and approved publication in the portfolio. Provide localized alternative text. |
| Interests and hobbies: sports, nature, learning, chess and music | planned | planned | planned | Supplied by the student. | Student-approved personal description; no third-party material. |
| Future plans: Flutter internship and master's study | planned | planned | planned | Supplied by the student. | Student-approved statement of plans, not a claim of an existing job or admission. |
| Professional contact email | pending | pending | pending | Address to be supplied by the student. | Publish only after the student confirms the exact professional address. |
| Student portrait | n/a | n/a | n/a | Student wants a photo; image file and its source are not yet supplied. | Publish only after the student provides and confirms the image is theirs and approved for publication. |
| Short privacy statement | planned | planned | planned | Draft based on the assignment privacy constraints; student to review. | Original project text; student review required before launch. |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| KBTU major and year of study | public | Student provided these for the portfolio. |
| Previous school affiliation | public | Student explicitly approved including it. |
| Flutter learning and Spine project | public | Student provided detailed project and release information; distinguish completed v1.0.0 features from future ideas and verify claims before publishing. |
| Interests and future study/career plans | public | Student provided these for the portfolio. |
| Professional email address | public | The student wants a work email contact; the exact address must be supplied and confirmed before launch. |
| Student ID, home address, phone number, grades and identity documents | omitted | The assignment prohibits publishing these sensitive details. |
| Personal achievements | omitted | The student reported no achievements to include; do not invent any. |
| Student portrait | public | The student wants a photo; the image must be supplied and confirmed before launch. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A portfolio could expose contact or identity details beyond what employers need. | Limit it to student-approved professional information; omit student ID, address, phone, grades and documents. Add the professional email only after the student confirms it. |
| Copyright | A reused portrait, logo, book cover, icon or text could be published without permission. | Use the student's own approved portrait and original descriptions; do not include third-party images, logos or covers unless their reuse terms are checked. |
| False claims | Generated copy could overstate achievements, skills or project completion. | The student supplied the facts; describe Spine as an ongoing learning project and omit achievements because none were provided. The student must check all final copy. |
| Bias in generated text | Generated descriptions or translations could introduce stereotypes or change the student's meaning. | Keep descriptions grounded in the student's own words and have the student review all three language versions before launch. |
| Account security | A committed token, password or demo credential could be reused or exposed. | Do not place credentials in the website, report or repository; keep any project demo credentials out of the portfolio and repository. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

A professional email address is the planned contact method. The student has not supplied the exact address yet, so it will be added only after they confirm it. This gives employers a direct contact route without publishing a phone number or home address. The site will not collect visitor information through a form.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Personal portfolio (one page)
├── Introduction / hero
├── Education (KBTU, Information Systems, year 3; 125 ENT SCHOOL)
├── Skills and learning (Flutter / mobile development)
├── Project: Spine
├── Interests and activities
├── Career goals (Flutter internship and master's study)
├── Contact (professional email, once confirmed)
└── Privacy note (footer)
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | wireframe-desktop.svg |
| Mobile | wireframe-mobile.svg |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case | use-cases.puml |
| Structure | component | components.puml |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | One static page with a header, introduction, education, skills and learning, Spine project, interests, career goals, contact, and footer. |
| Navigation | Anchor links in the page header lead to each main section. |
| Language switching | English is the first-visit default for the employer audience. JavaScript translation dictionaries for kk, ru and en update the current page in place; a language change updates the html lang attribute and preserves the current section and URL hash. |
| Storage | Static hosting with no server database and no visitor profile data. localStorage stores only the visitor's selected language. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Use one page with section links for the portfolio; the student chose it for a modern feel and a clear goal. | Separate pages for each topic. | The page guides employers from reviewing the candidate's fit to the professional email contact. Anchor links allow direct jumps, and vertical scrolling works naturally on phones; the trade-off is a longer page, managed with section navigation. |
| 2 | Keep one HTML structure and store text in three language dictionaries; use English on the first visit and remember the visitor's later choice. | Make a separate copy of the page for each language. | This matches the employer audience and preserves the current section, but some visitors will need to switch from English; a translation layer adds JavaScript and all strings need review. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Spine logo | Project card. | Created by the student, who approved its use in the portfolio. |
| none | No external template, CSS framework, icon pack, font or library is planned; use custom CSS and system fonts. Recheck this inventory after the Bolt prototype. | No third-party software component licence applies at this design stage. |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `c627da2`

The exact initial prompt:

```text
Build the first version of my personal portfolio website from these requirements and the attached low-fidelity desktop and mobile wireframes.

TECHNICAL CHOICE
Use plain semantic HTML, CSS and vanilla JavaScript. Do not use React, a build step, paid services, external templates, CSS frameworks, icon packs, external fonts or unnecessary libraries. The finished source must be easy to host as static files on InfinityFree.

PURPOSE AND STRUCTURE
The audience is employers and recruiters looking for a Flutter/mobile development intern. Use one page with anchor navigation and this section order:
1. Introduction
2. Education
3. Skills and learning
4. Spine project
5. Interests
6. Career goals
7. Contact
8. Privacy statement

Follow the attached wireframes for section structure. On desktop, use a clear header with navigation and language controls. On mobile, use a compact menu and stack the sections vertically. Avoid horizontal page scrolling. Anchor navigation should scroll smoothly, while respecting the visitor’s reduced-motion setting.

LANGUAGES
Provide complete Kazakh, Russian and English versions of all visible text, including navigation, buttons, metadata and the privacy statement. English is the default on first visit. Keep one HTML structure and put translations in clearly separated JavaScript dictionaries. When a visitor changes language:
- update the displayed text and the page’s lang attribute;
- keep the visitor in the same section without reloading the page;
- remember only the selected language in localStorage.

PERSONAL FACTS — USE ONLY THESE
- I study Information Systems at KBTU and am in my third year.
- My previous school was 125 ENT SCHOOL.
- I am learning Flutter and mobile development.
- My interests are sports, spending time in nature, learning, chess and music.
- My future plans are a Flutter/mobile development internship and master's study.
- I have no achievements to list yet.
Do not invent my public name, grades, achievements, job experience or other personal facts. Until I provide a public name, use a neutral role label rather than inventing one.

SPINE PROJECT
Spine — Personal Reading Shelf is my solo Flutter project. Version 1.0.0 is complete; the described features work with real APIs.
It includes Open Library search with a 400 ms debounce and 20-book server pagination; book details enriched from works/{key}.json; a personal shelf with create/edit/delete, reading statuses, pages, ratings and notes using restful-api.dev; input validation; reading statistics; and a ShelfRow model that joins saved shelf data with fresh catalogue data to calculate progress and pages remaining.
The app uses provider and ChangeNotifier, repository interfaces, HTTP and fake implementations, secure local token storage, a 401 login gate, cached snapshots, and a fake-data mode.
I report 62 offline tests, a clean flutter analyze result, a clean layer check and a signed v1.0.0 APK. Do not add other metrics or claims.
State limitations accurately: authentication is a demo and there is no real backend account or cross-device sync; offline support shows saved snapshots rather than supporting all actions offline; large shelves may be slow because joining data can require many requests; Open Library metadata can be incomplete; testing has been on an emulator, not a real phone.

ASSETS AND PRIVACY
If I attach the Spine logo, use it only in the Spine project section and do not redraw it. Otherwise, leave a logo placeholder. I have not provided my portrait, so do not create or use a fake portrait; leave a neutral photo slot that I can replace later.
I will add my professional email later. Do not invent an address or create a fake contact form. Do not publish a student ID, phone number, home address, grades, identity documents, passwords, tokens or demo credentials.
The privacy statement should say that the site shows selected professional information, does not collect visitor profile data, and stores only the selected language in the browser.

QUALITY AND FILES
Use accessible semantic markup, keyboard-operable navigation, meaningful alt text for real images, and readable text contrast. Update the page language when the visitor switches language. Keep the source small and maintainable.
Create the complete initial project files, including index.html, styles.css, the JavaScript translation data and switcher, README.md and AGENTS.md. README.md should explain how to run and deploy the static site. AGENTS.md should describe scope, commands, conventions and acceptance criteria.
Do not fabricate test results, external permissions or licences. Do not make follow-up changes after generating this first version; I need to preserve the exact initial output.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
