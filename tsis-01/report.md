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
| Hosting (InfinityFree, the subdomain) | InfinityFree free subdomain: `arnur-portfolio.freedev.app`, served over HTTPS. |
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
| CP4 Quality | 2026-12-11 | 9d5ebd8 | Reviewed translation, menu and footer behavior after the agentic review. | Updated the three-language copy and accessible menu label, recorded 15 tests and the review decisions, added current build/audit results and evidence screenshots. |
| CP5 Launch | 2026-12-11 | Pending — final CP5 commit not created yet | Confirmed the public HTTPS site, checked all three languages, navigation, assets and mobile fit; captured launch evidence. | Recorded the public URL, hosted check results, launch screenshots and the 600-word reflection. Final commit and release tag remain to be completed. |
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
| Professional contact email | planned | planned | planned | Student confirmed `arnur_word@mail.ru` as the professional contact address. | Student supplied and approved this address for publication as the portfolio contact method. |
| Student portrait | planned | planned | planned | Portrait image supplied by the student on 2026-12-11. | Student supplied the image and asked to include it in the portfolio; use it only in the introduction with localized alt text. |
| Short privacy statement | planned | planned | planned | Draft based on the assignment privacy constraints; student to review. | Original project text; student review required before launch. |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| KBTU major and year of study | public | Student provided these for the portfolio. |
| Previous school affiliation | public | Student explicitly approved including it. |
| Flutter learning and Spine project | public | Student provided detailed project and release information; distinguish completed v1.0.0 features from future ideas and verify claims before publishing. |
| Interests and future study/career plans | public | Student provided these for the portfolio. |
| Professional email address | public | Student confirmed `arnur_word@mail.ru` for professional contact. |
| Student ID, home address, phone number, grades and identity documents | omitted | The assignment prohibits publishing these sensitive details. |
| Personal achievements | omitted | The student reported no achievements to include; do not invent any. |
| Student portrait | public | The student supplied this photo and asked to include it in the portfolio. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A portfolio could expose contact or identity details beyond what employers need. | Limit it to student-approved professional information; omit student ID, home address, phone, grades and documents. The published contact route is the student-approved professional email. |
| Copyright | A reused portrait, logo, book cover, icon or text could be published without permission. | Use the student's own approved portrait and original descriptions; do not include third-party images, logos or covers unless their reuse terms are checked. |
| False claims | Generated copy could overstate achievements, skills or project completion. | The student supplied the facts; describe Spine as an ongoing learning project and omit achievements because none were provided. The student must check all final copy. |
| Bias in generated text | Generated descriptions or translations could introduce stereotypes or change the student's meaning. | Keep descriptions grounded in the student's own words and have the student review all three language versions before launch. |
| Account security | A committed token, password or demo credential could be reused or exposed. | Do not place credentials in the website, report or repository; keep any project demo credentials out of the portfolio and repository. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

The contact section links to `arnur_word@mail.ru`, which the student supplied and approved for professional inquiries. This gives employers a direct contact route without publishing a phone number or home address. The site does not collect visitor information through a form.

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
├── Contact (student-approved professional email)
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
| Unused code | Removed the now-unused pending-email contact strings, contact-note styles, and portrait-placeholder drawing rules. |
| Placeholder text | Removed the “email will be added later” and “portrait placeholder” text; added the confirmed professional email and student-supplied portrait with localized alt text. A local link check also found and removed the default Bolt social preview image URLs. |
| Fabricated claims | No fabricated personal achievements or experience found in the generated content; the “no achievements yet” statement matches the student's supplied facts. |
| Exposed secrets | No passwords, tokens, API keys or private identifiers found during the source scan. |
| Unnecessary packages | No unnecessary package found; Vite remains the only dependency because it creates the static `dist` build. Renamed the starter package from `vite-starter` to `personal-portfolio`. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Nav link: Education (`navEducation`) | navigation | Білім | Образование | Education |
| Nav link: Contact (`navContact`) | navigation | Байланыс | Контакты | Contact |
| Mobile menu button (`menu`) | button | Мәзір | Меню | Menu |
| Hero call-to-action (`contactButton`) | button | Байланысу | Связаться | Contact |
| Input validation feature (`featureValidation`)* | validation | Оқу барысы мен бет санын енгізуді клиент жағында өзара тексеру | Клиентская перекрёстная проверка прогресса чтения и количества страниц | Client-side cross-field validation for reading progress and page counts |
| Page title (`metaTitle`) | metadata | Ақпараттық жүйелер студенті · Flutter / мобильді әзірлеу | Студент информационных систем · Flutter / мобильная разработка | Information Systems student · Flutter / mobile development |
| Meta description (`metaDescription`) | metadata | Flutter мен мобильді әзірлеуді үйреніп жүрген KBTU ақпараттық жүйелер студентінің портфолиосы. | Портфолио студента информационных систем KBTU, изучающего Flutter и мобильную разработку. | Portfolio of an Information Systems student at KBTU learning Flutter and mobile development. |
| Hero heading (`introTitle`) | content | Flutter / мобильді әзірлеу | Flutter / мобильная разработка | Flutter / mobile development |
| Career goal (`goalInternship`) | content | Flutter / мобильді әзірлеу тағылымдамасы | Стажировка по Flutter / мобильной разработке | Flutter / mobile development internship |
| Privacy statement (`privacyText`) | content | Бұл сайт таңдалған кәсіби ақпаратты көрсетеді. Ол келушінің профильдік деректерін жинамайды және браузерде тек таңдалған тілді сақтайды. | Этот сайт показывает выбранную профессиональную информацию. Он не собирает профильные данные посетителей и хранит в браузере только выбранный язык. | This site shows selected professional information. It does not collect visitor profile data and stores only the selected language in the browser. |

* The site has no form or input fields, so it has no real validation messages. This row describes the validation feature in the Spine project.

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | I read the three dictionaries in `translation.js`. The previous source audit confirmed EN, KK and RU had the same 73 keys. The §8 review corrections added translated strings, so that count must be rerun before it is reported as current. I also checked terminology consistency (for example, “Education” = Білім / Образование and “Contact” = Байланыс / Контакты) and confirmed that metadata is translated. Some technical terms are intentionally kept in English in Kazakh text (debounce, snapshot, fake-data, backend). |
| How the switch keeps the visitor on the same page | This is a one-page site. The EN / KK / RU buttons are in the sticky header and remain available while scrolling. `main.js` records the current section, including the privacy footer at page bottom, replaces all `data-i18n` text without reloading, and scrolls back to that section with `scrollIntoView`. The selected language is saved in `localStorage` (`portfolio-language`) and restored on the next visit. The student confirmed that switching languages at the footer keeps the footer in view; local screenshots are in `evidence/language-footer-kk-20261211.png` and `evidence/language-footer-ru-20261211.png`. |
| `lang` attribute per language | The static HTML starts with `<html lang="en">`. `updateLanguage()` sets `document.documentElement.lang` to `kk`, `ru` or `en` whenever the visitor switches languages. |
| UTF-8 and Kazakh letters checked on the deployed site | On 2026-12-11, the student checked Russian and Kazakh text on the published site and confirmed that it renders correctly. `<meta charset="UTF-8" />` is in `index.html`. The natural Kazakh copy contains ә, ғ, қ, ң, ө, ұ, ү and і; һ is not used in the current page text. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | US-01 | T-10 | PASS |
| AC-02 | US-02 | T-10 | PASS |
| AC-03 | US-03 | T-02, T-03, T-12 | PASS |
| AC-04 | US-04 | T-01, T-12 | PASS |
| AC-05 | US-05 | T-05 | PASS |
| AC-06 | US-06 | T-04, T-12 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Extract fragment links and compare them to element IDs. | Every navigation fragment resolves to a section. | All fragment links resolve. | PASS | Node source audit, local workspace |
| T-02 | language switching | Compare EN, KK and RU dictionary key sets. | Same translation keys in each language. | 75 keys per language; key sets match. | PASS | Node source audit after review corrections, local workspace, 2026-12-11 |
| T-03 | language switching | Check all HTML translation references; switch language in preview. | No missing strings; translated labels change. | All 72 referenced keys exist in every dictionary; student switched to KK and RU at the footer and reports that the footer stayed in place. | PASS | Node source audit; `evidence/language-footer-kk-20261211.png`, `language-footer-ru-20261211.png`; student's local browser check, 2026-12-11 |
| T-04 | responsive layout | Inspect the mobile preview at narrow width and check horizontal overflow. | Content and controls fit without horizontal scrolling. | Student reports no horizontal overflow; supplied phone-width screenshot shows the stacked layout. | PASS | `evidence/preview-mobile-ru.png`; student preview check, 2026-12-11 |
| T-05 | links | Check the contact link and target. | Email is visible and opens the approved address. | Screenshot shows `arnur_word@mail.ru`; source target is `mailto:arnur_word@mail.ru`. Link was not opened in a mail client. | PASS | `evidence/preview-contact-en.png` + source audit |
| T-06 | forms | Inspect the contact page for form fields. | No fake form or unnecessary visitor data collection. | No form or input elements exist; contact uses an email link. | PASS | Node source audit, local workspace |
| T-07 | accessibility | Inspect landmarks, headings and image alternatives; test keyboard Tab. | Semantic landmarks and image alternatives exist; keyboard focus reaches links. | Source includes semantic landmarks and alt text; student reports Tab focuses links. Visible focus styling was not separately recorded. | PASS | Node source audit + student keyboard check, 2026-12-11 |
| T-08 | browser compatibility | Open the local site in a browser. | Page loads and renders. | Student reports `http://localhost:5173/` opens; screenshots show rendered desktop and mobile content. Only one browser was checked; no cross-browser matrix was run. | PASS | Student's local browser, 2026-12-11; preview screenshots in `evidence/` |
| T-09 | error handling | Check image sources and alternatives; inspect for forms. | Existing images load; broken-image text remains meaningful; failed-form path is absent when no form exists. | Both local images exist and have alt text; there is no form. A broken-image scenario was not simulated. | PASS | Node source audit, local workspace |
| T-10 | content / acceptance | Inspect introduction, education, skills and Spine sections. | Required supplied facts and project evidence are present without invented awards. | Sections and student-provided facts are present; no achievements are claimed. | PASS | Source review and `evidence/preview-education-en.png`, `preview-spine-kk.png`, `preview-spine-ru.png` |
| T-11 | security | Scan source for credential patterns and inspect storage/contact behavior. | No secrets; only selected language stored; no visitor form or authentication. | Source scan found no passwords, tokens, API keys or private identifiers; `localStorage` stores language only; no form or authentication exists. | PASS | Node/rg source audit, local workspace |
| T-12 | deployed-site checks | Open the public HTTPS URL; switch languages; follow navigation; inspect assets and a phone-width layout. | The hosted page, language versions, navigation, assets and mobile layout work. | The student confirmed all checks. English, Kazakh and Russian screenshots, a Spine-section screenshot and a phone-width screenshot are saved. | PASS — student-confirmed | `evidence/launch-desktop.png`, `evidence/launch-mobile.png`, `evidence/lang-en.png`, `evidence/lang-kk.png`, `evidence/lang-ru.png`; student confirmation, 2026-12-11 |
| T-13 | production build | Run `npm run build` after the review corrections. | Vite creates production files without errors. | Build completed; 5 modules transformed; `dist/index.html` 10.93 kB, CSS 11.24 kB, JS 14.49 kB (gzip: 3.05 kB, 3.16 kB and 6.40 kB respectively). | PASS | Vite 5.4.21, local workspace, 2026-12-11 |
| T-14 | responsive layout / usability | A third-year Information Systems classmate reviewed the mobile header and the updated monogram. | The `IS` monogram is legible, centered and balanced with the header text. | Initial feedback found it too small. Increased its font size from `.7rem` to `1.05rem`, set `line-height: 1`, and reduced letter spacing to `.02em`. The student and classmate reviewed the updated mobile screenshot and confirmed it now looks balanced. | PASS after correction | Initial and follow-up screenshots: `evidence/peer-header-feedback.png`, `evidence/peer-header-feedback-fixed.png` |
| T-15 | review corrections / language switching / accessibility | After the code review fixes, switch language at the footer, inspect the translated Spine skills/features, and open/close the mobile menu. | The footer stays in view; translated copy is present; the menu's accessible label matches its open state. | Student reports all four corrections work in the local browser. The KK and RU footer remain visible in the supplied screenshots; KK and RU Spine screenshots show the translated skill and corrected validation description. The menu label/state check was manually confirmed by the student; no separate menu screenshot was supplied. | PASS — student-confirmed | `evidence/language-footer-kk-20261211.png`, `language-footer-ru-20261211.png`, `review-translations-spine-kk-20261211.png`, `review-translations-spine-ru-20261211.png`; student confirmation in chat, 2026-12-11 |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Vite production build (`npm run build`) | Bundled HTML, CSS, JavaScript and public assets after the review corrections. | PASS — Vite 5.4.21; 5 modules transformed; `dist/index.html` 10.93 kB, CSS 11.24 kB, JS 14.49 kB (gzip: 3.05 kB, 3.16 kB and 6.40 kB respectively). |
| Custom Node translation audit | EN/KK/RU key parity and HTML translation references after the review corrections. | PASS — 75 keys per language with matching sets; 72 distinct HTML translation references, none missing. The earlier source audit separately checked internal fragments, landmarks, image alternatives and local image files. |
| Custom Node link checker | Internal fragment targets, local `src` files, mailto target and external URLs in HTML. | PASS — 9 fragment links resolve, 1 mailto target is present, 3 local source files exist, no embedded external URLs or broken links. The first run found two default Bolt social preview URLs; they were removed, then the check passed. |
| Lighthouse 13.5.0 | Local development page `http://localhost:5173/#introduction`; audit timestamp 2026-12-11 20:24 local. | Baseline scores: Performance 100, Accessibility 96, Best Practices 96, SEO 92. Metrics: FCP 0.5 s, LCP 0.7 s, Speed Index 0.5 s, TBT 0 ms, CLS 0. Lighthouse used axe-core 4.13.0 for accessibility audits. Findings: muted text contrast 3.9:1 (expected 4.5:1); brand link's explicit accessible name excluded visible text; favicon request returned 404; dev-server JavaScript was unminified; image optimization estimated 146 KiB savings; Lighthouse treated the dev-server robots.txt response as invalid. |
| Lighthouse re-run after fixes | Re-ran the audit on the updated local page after changing contrast, accessible name, favicon and robots.txt. | PASS — screenshot shows 100 in all four categories: Performance, Accessibility, Best Practices and SEO. Saved as `evidence/lighthouse-rerun-100-20261211.png`. Detailed metric values were not included in the supplied screenshot. |
| W3C Validator | Not run. | No validator result collected; the W3C service cannot fetch a private `localhost` URL. |
| axe-core 4.13.0 DevTools scan | Automatic, guided and manual accessibility issues on `http://localhost:5173/#introduction`. | PASS — total issues 0: automatic 0, guided 0, manual 0; critical, serious, moderate and minor each 0. Screenshot: `evidence/axe-local-20261211.png`. |

```text
> npm run build
> personal-portfolio@0.0.0 build
> vite build

vite v5.4.21 building for production...
transforming...
✓ 5 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                 10.93 kB │ gzip: 3.05 kB
dist/assets/index-qPVqootO.css  11.24 kB │ gzip: 3.16 kB
dist/assets/index-CBg1hLQ7.js   14.49 kB │ gzip: 6.40 kB
✓ built in 280ms

Custom Node source audit:
translation keys: 75 per language; matching: yes
HTML translation references: 72; missing: none
internal navigation fragments: all resolve
portrait and logo assets: present

Custom Node link checker:
internal fragment links: 9; all resolve: true
mailto targets: 1
local src files: 3; all exist: true
external URLs embedded in HTML: 0
issues: none
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| A third-year Information Systems classmate | Reviewed the mobile page header and its brand mark. | The `IS` monogram looked too small and did not feel balanced with “Information Systems student.” | Increased the letters to `1.05rem`, explicitly centered them with `line-height: 1`, and reduced letter spacing. The updated mobile header was reviewed in the browser and accepted by the student and classmate. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | FAIL / pending deployment | Local development uses HTTP at `localhost`; no public HTTPS deployment exists yet. |
| Input validation | N/A | The portfolio has no form or user input fields. |
| Secret handling | PASS | Source scan found no passwords, tokens, API keys or private identifiers; the static site requires no secrets. |
| Authentication (`none`, or the threat model) | none | Public portfolio content only; no private content or account feature. |
| Graceful failure | Partial | Failed-form handling is not applicable because there is no form. Images have meaningful alt text; broken-image behavior was not simulated. |
| Backup of source files | PASS after CP4 commit | The first Bolt output remains preserved in its own commit, and this CP4 commit records the reviewed source, assets and evidence. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | I supplied FR-01–FR-09, acceptance criteria AC-01–AC-06 and the review checklist for security/privacy, accessibility, responsive behavior, maintainability, and claim/report consistency. The review prompt in §8.2 names these criteria. |
| Repository map | I explained that the repository contains several course projects, set the review scope to `tsis-01/`, and provided the project tree. I identified `report.md` as the requirements and evidence report, and `site/` as the portfolio implementation. |
| Constraints | I specified a read-only review: do not edit files, commit changes, review outside `tsis-01/`, or invent test results. I clarified the static-site threat model: no login, backend, contact form or visitor-profile collection is expected; local HTTP does not prove production HTTPS; deployment and real cross-browser checks must be reported as unverified when unavailable. |
| Relevant files | I listed `site/index.html`, `site/styles.css`, `site/main.js`, `site/translation.js`, `site/package.json`, `site/README.md`, `site/AGENTS.md`, relevant requirements and test results in `report.md`, and relevant files in `evidence/`. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Read and retain the following project context for the next message. Do not review or modify files yet. After reading, reply only: “Context received; ready for the review request.”

PROJECT
A one-page personal portfolio for KBTU employers and recruiters considering the student for a Flutter/mobile-development internship. The student is a third-year Information Systems student at KBTU. The site uses semantic HTML, CSS and vanilla JavaScript with Vite for a static build. It supports English, Kazakh and Russian and is intended for free static hosting on InfinityFree.

REPOSITORY MAP
The repository root contains several course projects. The review scope will be only `tsis-01/`.

tsis-01/
├── README.md                 Assignment brief and acceptance constraints
├── report.md                 Requirements, design, test results and project report
├── report copy.md            Old draft; not the source of truth
├── AI_USAGE.md               AI-use disclosure
├── ai-evidence.md            Recorded prompts and AI responses
├── submission.yml            Submission metadata
├── design/
│   ├── wireframe-desktop.svg
│   ├── wireframe-mobile.svg
│   ├── use-cases.puml
│   └── components.puml
├── evidence/                 Preview, peer-test, Lighthouse and axe screenshots/reports
├── site/
│   ├── index.html            Shared semantic page structure
│   ├── styles.css            Responsive styling
│   ├── main.js               Language switching, navigation and local storage
│   ├── translation.js        EN/KK/RU translation dictionaries
│   ├── package.json          Vite build scripts/dependency
│   ├── package-lock.json
│   ├── README.md
│   ├── AGENTS.md
│   └── public/
│       ├── favicon.svg
│       ├── image.png         Student-created Spine logo
│       ├── portrait.jpg      Student-supplied portrait
│       └── robots.txt
└── tests/
    ├── check_tsis.py
    └── validate_submission.py

FUNCTIONAL REQUIREMENTS
- FR-01: Present a concise professional introduction and verified KBTU education/major.
- FR-02: Present the previous high school if approved by the student.
- FR-03: Present verified interests, hobbies and extracurricular activities.
- FR-04: Present verified achievements, completed subjects or an accurately described learning portfolio. The student reported having no achievements to list.
- FR-05: Present projects and specific evidence of the skills used.
- FR-06: Present future study or career plans.
- FR-07: Provide complete Kazakh, Russian and English versions and preserve the current page/section when switching.
- FR-08: Provide a student-approved contact method and short privacy statement.
- FR-09: Provide clear navigation to the main sections.

NON-FUNCTIONAL REQUIREMENTS
- NFR-01 Responsiveness: no horizontal overflow from 320 px to 1440 px; content and controls remain usable.
- NFR-02 Usability: desktop users can reach a section in one navigation action; mobile users can open the menu and select a section in at most two actions.
- NFR-03 Accessibility: keyboard-operable controls, meaningful alt text for content images, at least 4.5:1 contrast for normal text.
- NFR-04 Privacy: no student ID, home address, phone number, grades, identity documents or unapproved information about others.
- NFR-05 Security: no repository secrets; public release uses HTTPS; no unnecessary visitor-data collection.
- NFR-06 Performance: initial page and local assets total at most 2 MB; no blocking third-party script.
- NFR-07 Maintainability: translations are stored separately from the shared page structure.

ACCEPTANCE CRITERIA
- AC-01: Introduction and verified education/major are available.
- AC-02: Project/skills entries accurately describe the work and the skills demonstrated.
- AC-03: Switching language preserves the section and displays the selected language.
- AC-04: Navigation reaches the matching section and remains usable.
- AC-05: The contact route is student-approved and does not expose a phone number or home address.
- AC-06: At 320 px, the site works without horizontal scrolling.

PROJECT CONSTRAINTS AND KNOWN DESIGN CHOICES
- This is a public static portfolio. There is intentionally no login, backend, contact form or visitor profile collection.
- The contact method is a `mailto:` link to the student-approved professional email. Do not repeat the address in the review unless necessary.
- The only intended browser storage is the visitor's selected language.
- The portrait and Spine logo were supplied/created by the student for this site.
- Do not treat absence of a form or authentication as a defect; assess whether the static portfolio's actual threat model is handled.
- Do not treat local HTTP as a production deployment. Deployment to InfinityFree and public HTTPS checks are separate launch work.
- Current evidence records an axe-core 4.13.0 scan with 0 issues, a Lighthouse re-run with 100 in all four categories, and a successful Vite production build. Verify these claims against the evidence and report; do not assume they prove more than they do.
- An earlier Lighthouse run found contrast and accessible-name issues, which were corrected, and reported image-optimization opportunities. Check the current code and evidence to determine what remains.
- The student is learning the project and must be able to explain every recommendation at the defence.
Now perform a READ-ONLY review of the current TSIS-01 portfolio implementation using the project context and requirements from my previous message.

Do not edit files, commit changes or invent test results. Verify findings against the actual source and evidence files. Review only `tsis-01/`.

Inspect at least:
- `site/index.html`
- `site/styles.css`
- `site/main.js`
- `site/translation.js`
- `site/package.json`
- `site/README.md`
- `site/AGENTS.md`
- the relevant requirements and test results in `report.md`
- relevant files in `evidence/`

Review the implementation against:
1. Functional requirements FR-01–FR-09 and acceptance criteria AC-01–AC-06.
2. Security and privacy for a static public portfolio.
3. Accessibility, keyboard use, language metadata, alt text and contrast.
4. Responsive behavior and maintainability.
5. Accuracy of project claims and consistency between source, tests and report.

OUTPUT FORMAT
1. Short overall assessment.
2. Findings ordered by severity. For each finding include:
   - severity: Critical / High / Medium / Low;
   - exact file and line(s);
   - requirement or criterion affected;
   - what is wrong and how you verified it;
   - a concrete, proportionate recommendation.
3. If a category has no verified issue, say “No finding” for that category.
4. Separate verified defects from items that could not be checked, such as production HTTPS or real cross-browser behavior.
5. End with 3–6 specific suggestions the student could consider. Do not implement them.
6. Do not make up findings to reach a count. If there are fewer than five suggestions, say so.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Preserve the footer section when switching language while the visitor is at the page bottom. | accepted | The language switch should keep a visitor in the same section, including the privacy footer. | `site/main.js`: `currentSectionId()` includes the footer and detects page-bottom position; student manually switched language at the footer and confirmed it stayed in view. Screenshots: `evidence/language-footer-kk-20261211.png` and `evidence/language-footer-ru-20261211.png`; AC-03. |
| 2 | Describe Spine's input validation as client-side cross-field checks, not as a feature of restful-api.dev. | accepted | The API stores shelf records; the page and count consistency rules are app-side validation. This avoids attributing validation to the service. | `site/index.html` and `site/translation.js`: updated feature text in EN/KK/RU; user-provided Spine feature description and §5.1 prompt. Student checked KK/RU; screenshots: `evidence/review-translations-spine-kk-20261211.png`, `review-translations-spine-ru-20261211.png`. |
| 3 | Translate the hardcoded “HTTP + fake implementations” skill item. | accepted | One English-only item made the Kazakh and Russian versions incomplete and bypassed the shared translation dictionaries. | `site/index.html` uses `data-i18n="skillData"`; `site/translation.js` defines EN/KK/RU text. Student checked KK/RU; screenshots: `evidence/review-translations-spine-kk-20261211.png`, `review-translations-spine-ru-20261211.png`. |
| 4 | Make the menu button's accessible name describe its current action in each language. | corrected | The suggestion was applied: the button says “Open menu” while closed and “Close menu” while open; switching language also refreshes the label. Student reports manually checking the menu states in the browser. | `site/main.js` (`syncMenuLabel`, menu toggle, `closeMenu`, `updateLanguage`) and `site/translation.js` (`menuOpenLabel`, `menuCloseLabel` in all three languages); student confirmation recorded in T-15. |
| 5 | Further optimize the portrait and project logo after Lighthouse reported potential image savings. | rejected | The two shipped images total 161,619 bytes, below the 2 MB page-assets limit; the latest Lighthouse screenshot reports 100 in all four categories. Keeping the supplied image quality is proportionate for this portfolio. | `site/public/portrait.jpg` (119,620 bytes) and `site/public/image.png` (41,999 bytes); `evidence/lighthouse-rerun-100-20261211.png`; NFR-06. |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | `https://arnur-portfolio.freedev.app` |
| Final commit | `9d5ebd8` — site source used for the deployed build; `e4034f4` only records the CP4 hash in this report. |
| Release tag | |
| Launch date | 2026-12-11 |
| Hosting limitations | Free InfinityFree hosting and subdomain; provider-specific limits have not been evaluated. |
| Known limitations | The portfolio has no form. The student reports that all public navigation paths, language versions, assets and the mobile layout work; screenshots are saved for each language, the Spine section and a mobile view. There is no separate screenshot for every navigation path. The final CP5 commit and release tag are still pending. |

### 9.2 Checks on the deployed site

**Result:** PASS — the student reports completing the hosted checks at `https://arnur-portfolio.freedev.app` on 2026-12-11. The English screenshot shows the public URL in Chrome; additional screenshots show the Russian and Kazakh home pages, the Russian Spine section and the Russian mobile layout. The checks were performed by the student; they were not independently repeated by the assistant.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Student confirmed EN, KK and RU on the public site. Screenshots: `evidence/lang-en.png`, `evidence/lang-kk.png`, `evidence/lang-ru.png`. |
| Every navigation path | PASS | Student confirmed each navigation path works on the hosted page; no separate screenshot for each anchor was supplied. |
| Every asset | PASS | Student confirmed all assets load. The desktop screenshots show the portrait; `evidence/deployment-spine-ru-20261211.png` shows the Spine logo and project section. |
| Every form | PASS | Checked: the site has no form; contact uses a `mailto:` link, so there are no form submissions to test. |
| Mobile | PASS | Student confirmed the content fits on a phone-width layout. Screenshot: `evidence/launch-mobile.png`. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L4 | CP5 needs a final commit hash. The student asked not to commit yet, so the checkpoint remains incomplete until they are ready to commit. |
| L14 | The release tag `tsis-01-release` must be created after the final CP5 commit; it is not created yet. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

The site is for employers and recruiters looking for an intern or entry-level candidate in Flutter and mobile development. They need to quickly see who I am, where I study, what I can do and what evidence I have, and then contact me safely. So the site contains only verified facts and a professional email, with no phone number, address or other private data.

I started by writing the requirements, the content inventory and wireframes for desktop and mobile. The result was a one-page structure: introduction, education (KBTU, Information Systems, year 3, school No. 125), skills, the Spine project, interests, career goals and contact. The site has three languages: English by default, plus Kazakh and Russian. After Bolt's first output, I added the confirmed email, my portrait and the Spine logo. I removed placeholders and the default Bolt preview image links, fixed translations and corrected the menu button label. Bolt's first output is preserved in its own commit.

I chose one page because it lets an employer go from “is this candidate a fit?” to “how do I contact them?” in a single scroll, which also feels natural on a phone. Anchor navigation gives quick jumps to any section. I moved the text into separate dictionaries so I can change a translation without duplicating the page structure. The site is static because I don't need a server, database or form, and free InfinityFree hosting supports that. Instead of a contact form there is only an email link, so I collect no visitor data. The browser stores only the selected language.

I tested the site myself. I switched between Russian and Kazakh, including at the footer, and confirmed the page stays in place. I opened and closed the mobile menu and checked a narrow screen for horizontal scrolling, and there was none. Scripts checked the links and translation keys: all three languages have 75 keys, and all 9 internal links point to existing sections. The Vite build passes without errors. Lighthouse first found problems with contrast, a link's accessible name and the favicon. After the fixes it showed 100 in all four categories, and axe-core found no issues. A classmate noticed that the `IS` monogram in the header was too small, so I increased the font size to `1.05rem` and adjusted its alignment and letter spacing, and then we both approved it. The code review also found other flaws: an untranslated line about HTTP and fake implementations, an imprecise description of validation, and a position shift when switching language at the footer. I fixed all of them.

I used Bolt to generate the first version from my detailed prompt, and Codex for the agentic code review. The decisions were mine. I supplied the facts about myself and Spine, and I told the tools not to add achievements or metrics I don't have. I didn't accept the review's suggestions blindly: I accepted four (one after a correction) and rejected further image optimization, because the images weigh about 160 KB, far below the 2 MB limit. I confirmed the browser checks myself, and the report states what was not verified.

I still need to create the release tag. I haven't yet evaluated the free hosting's limits. Testing was done only in Chrome, with no cross-browser testing, and I never opened the email link in a mail client. Next, I would check the site in Safari and Firefox, run the public URL through the W3C validator, and add a link to GitHub or a résumé. Once I have real achievements, certificates or a public Spine demo, I will add them to the portfolio.
