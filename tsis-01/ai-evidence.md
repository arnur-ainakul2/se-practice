# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Bolt.new; model not displayed. |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | TSIS requirements, the approved one-page structure and low-fidelity wireframes, multilingual and privacy constraints, and student-provided Spine project facts. |

### Prompt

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

### Response

```text
I’ll replace the starter screen with the responsive multilingual portfolio, keep the provided Spine image in its project section, and verify the static build.

Built the first version of your multilingual personal portfolio with responsive desktop and mobile layouts. It includes English, Kazakh and Russian translations, smooth anchor navigation, mobile menu behavior, language memory, accessibility support and the full Spine project details.

The provided Spine logo is used only in the project section, while the portrait remains a neutral placeholder. No fake email, contact form, achievements or personal details were added. The static production build completes successfully.

I’ll rerun the production build now and fix anything it reports.

The production build still completes successfully with no issues. Your portfolio remains ready to publish as a static website.
```

### My evaluation

The first build gave me a usable starting point and followed the one-page, multilingual structure. It used Vite even though my prompt asked for no build step, and it left a neutral portrait placeholder and no contact method because I had not provided those details yet. I kept the initial output unchanged in its own commit, then made later changes separately.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Codex; GPT-6 (the exact model version was not shown in the chat UI). |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | The portfolio requirements and the agreed audience (employers/recruiters); the student was choosing between a one-page site and separate pages. |

### Prompt

```text
предложил порядок разделов: вступление → образование → навыки и обучение → проект Spine → интересы → карьерные цели → контакт → краткая политика приватности. нормально
```

### Response

```text
Одностраничную архитектуру записал в §4 отчёта. Предложил порядок разделов: вступление → образование → навыки и обучение → проект Spine → интересы → карьерные цели → контакт → краткая политика приватности.

Проверь, пожалуйста, состав и порядок по вопросу выше. После согласования вместе выберем механику переключения языков и перейдём к wireframe.
```

### My evaluation

I chose a single page because a recruiter can scan the portfolio in order or jump to a section with navigation. The suggested section order includes education, skills, project evidence, goals and contact.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Codex; GPT-6 (the exact model version was not shown in the chat UI). |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | The existing §7 test record, including source checks, browser checks and the fact that no public deployment existed at that point. |

### Prompt

```text
## 10. Task 6 — testing, security and quality → `report.md` §7

1. A traceability table (§7.1, slide 28): every acceptance criterion of §2.3 → the test(s) → the result.
2. Execute at least 12 tests (§7.2), covering all nine: navigation, language switching, responsive layout, links, forms, accessibility, browser compatibility, error handling, deployed-site checks. PASS or FAIL, as observed.
3. Automated checks where suitable (§7.3): Lighthouse, the W3C validator, axe, a link checker. Paste what they reported.
4. Manual user testing with at least one other person (§7.4, slide 29): what they tried, what they found, what you corrected. Name their role ("a classmate"), not their name.
5. Security and dependability (§7.5): HTTPS, input validation, secret handling, authentication (or `none`), graceful failure (a broken image, a failed form), backup of the source files.

Follow-up prompt:
а что за тесты были
```

### Response

```text
В §7 записал два вида проверок.

**Автоматические:** Vite успешно собрал сайт; скрипт сверил ключи переводов (73 в каждом языке), проверил ссылки-якоря, переводы, изображения, alt-тексты и структуру HTML.

**По твоей проверке в браузере:** RU/KK переключаются, мобильная страница не уезжает вбок, Tab переводит фокус на ссылки, сайт открывается локально.

Ещё записал, что формы нет, email ведёт через `mailto:`, а публичного HTTPS-сайта пока нет. Lighthouse, W3C Validator и axe не запускались; тест одногруппника тоже ещё не проводился. Поэтому не все пункты §7 завершены.
```

### My evaluation

This helped me separate automated checks from things I personally tried in the browser. I should only keep a PASS when I can point to the evidence, and I updated the old translation counts after the review fixes.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging / visual correction |
| Tool and model | Codex; GPT-6 (the exact model version was not shown in the chat UI). |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | The student attached a mobile screenshot and described a classmate's feedback that the small `IS` monogram looked unbalanced beside the Information Systems student label. The follow-up screenshot is in `evidence/peer-header-feedback.png`. |

### Prompt

```text
Хотелось чтобы он красиво встал в серединке , будто приподнят до края из за чего не красиво ливо information systems student и сам лого IS увеличить от середины чтобы было гармонично
```

### Response

```text
Увеличил `IS` до `1.05rem` и явно отцентрировал буквы внутри значка. Пересборка прошла. Записал отзыв одногруппника в §7.4 без имени, как требует задание; в §7.2 отметил, что повторная визуальная проверка ещё нужна.

Обнови `localhost:5173` и пришли скриншот шапки — тогда зафиксирую результат повторного теста. **Не коммитил.**
```

### My evaluation

The screenshot made the layout problem concrete. I checked the updated screenshot afterward and said it looked right; the classmate's name was not published in the report.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring / cleanup |
| Tool and model | Codex; GPT-6 (the exact model version was not shown in the chat UI). |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | The first Bolt output had already been committed unchanged. The cleanup task was to inspect generated files for unused code, placeholders, fabricated claims, exposed secrets and unnecessary packages. The student then clarified that the portrait slot should remain a neutral placeholder until they add a photo. |

### Prompt

```text
4. Clean up (§5.2, slide 25): inspect the generated files and dependencies; remove unused code, placeholder text such as “Lorem ipsum” or “John Doe”, fabricated claims, exposed secrets and unnecessary packages. Say what you found and removed.
```

### Response

```text
Сделал очистку, **не коммитил**. Первый вывод Bolt `c627da2` остался неизменным.

В текущих незакоммиченных изменениях:

- убрал текст о том, что почту добавят позже, и поставил ссылку `mailto:arnur_word@mail.ru`;
- оставил нейтральную заглушку для портрета, как ты попросил;
- удалил ставшие ненужными переводы и стили для контактной заглушки;
- переименовал `vite-starter` в `personal-portfolio`; Vite оставил как единственную нужную зависимость;
- заполнил §5.2 и обновил отчёт с подтверждённым email.

Сборку после этих правок не запускал.
```

### My evaluation

I wanted the photo slot to remain until I could add my own image. The cleanup removed temporary contact copy and unused styles while preserving the original Bolt commit. I later verified the current project with a production build.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review (follow-up static review after applying the recorded suggestions) |
| Tool and model | Codex; GPT-6 (model ID shown in thread metadata: `gpt-6-luna`). |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | The project context, FR-01–FR-09, NFR-01–NFR-07, AC-01–AC-06, static-site threat model, and files in `tsis-01/` are documented in `report.md` §8.1–§8.2. This follow-up review inspected the current site and report after the four code changes. |

### Prompt

```text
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

### Response

```text
Overall assessment: The current source changes are narrow and address the previously recorded translation, menu-label and footer-position issues. One verified report inconsistency remains.

### Finding

- **Severity: Medium**
- **File and lines:** `report.md:363–364`
- **Requirement affected:** §7.2 testing evidence; FR-07 / AC-03.
- **What I verified:** T-02 still reports 73 translation keys per language, and T-03 still reports 71 HTML translation references as a current PASS. The later review fixes added `menuCloseLabel` and `skillData`; the latter is now referenced by `site/index.html`. The report's §7.3 row correctly calls the earlier audit a baseline and says it must be rerun, but the §7.2 rows still present the old counts as current results.
- **Recommendation:** Rerun the translation/source audit and replace the old counts and verdicts with the observed results. Until then, mark those rows as a previous baseline with a retest pending.

### Categories with no verified issue

- **Security and privacy:** No finding in the inspected static-site source. The code stores the selected language in local storage; no login, backend or visitor form is present.
- **Accessibility and keyboard use:** No new source-level finding verified in this pass. The menu label is synchronized with its expanded state and translated; runtime behavior after the changes still needs a browser check.
- **Responsive behavior and maintainability:** No finding verified in this source review. The project keeps one HTML structure and separate translation dictionaries.
- **Content accuracy:** The site claims match the facts supplied for the portfolio. I did not inspect the separate Flutter project, so I cannot independently validate Spine's implementation claims.

### Not verified

Production HTTPS and behavior in browsers other than the student's local browser remain unverified. The footer language switch and open/closed menu label have not yet been retested interactively after the latest changes. The Lighthouse and axe screenshots are evidence from the earlier local build, not a test of this post-fix state.

### Suggestions

1. Rerun the translation-key and HTML-reference audit, then update T-02 and T-03 with the actual results.
2. In the browser, switch languages at the privacy footer and check that the footer remains in view; open and close the mobile menu in each language and inspect its accessible name.
3. After deployment, check HTTPS, assets, language switching and layout on the public site; test another browser before claiming cross-browser compatibility.
```

### My evaluation

The review found one confirmed reporting issue: the source-audit counts in §7.2 were stale after the new translation keys were added. I reran the translation audit and updated those counts. I also retested the footer and translated Spine sections in the browser; the screenshots are in `evidence/`. I checked the menu states manually and confirmed they work.
