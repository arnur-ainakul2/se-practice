# Project memory

## Product intent & audience

- Single-page multilingual personal portfolio (HTML/CSS/vanilla JS) showcasing Flutter/mobile development skills for employers and recruiters seeking an intern.
- Section order fixed: Introduction, Education, Skills, Spine project, Interests, Career goals, Contact, Privacy.
- Built for static hosting (e.g. InfinityFree); no build step beyond a simple Vite static setup used in the Bolt environment.
- No real backend or contact form; professional email is `arnur_word@mail.ru`.

## Brand personality & voice

- Professional, factual, modest tone; honest about project limitations and "no achievements yet."
- No invented personal data: neutral role label until a public name is provided; no fake portrait, email, metrics, or credentials.

## Visual design & UX direction

- Desktop: header with navigation + language controls; mobile: compact menu, vertically stacked sections; no horizontal scrolling.
- Smooth anchor scrolling that respects `prefers-reduced-motion`.
- Accessible semantic markup, keyboard-operable nav, readable contrast, meaningful alt text.
- Use the student-supplied portrait in the introduction section; Spine logo is used only in the Spine project section.
- Keep source small and maintainable.

## Decisions, constraints & rationale

- Plain semantic HTML/CSS/vanilla JS only: no React, CSS frameworks, icon packs, external fonts, paid services, or unnecessary libraries.
- One HTML structure; translations in clearly separated JS dictionaries (Kazakh, Russian, English; English default on first visit).
- Language switch updates text + `lang` attribute, stays in same section without reload, stores only the selected language in localStorage.
- Privacy statement: site shows selected professional info, collects no visitor profile data, stores only language preference.
- Files: index.html, styles.css, translation data + switcher, README.md (run/deploy), AGENTS.md (scope, commands, conventions, acceptance criteria).
- Spine project details are fixed and factual: v1.0.0 solo Flutter app; Open Library search (400 ms debounce, 20-book pagination), works/{key}.json enrichment, shelf CRUD with statuses/pages/ratings/notes via restful-api.dev, validation, stats, ShelfRow joining saved + catalogue data; provider/ChangeNotifier, repository interfaces, HTTP + fake impls, secure token storage, 401 gate, cached snapshots, fake-data mode. Reported: 62 offline tests, clean flutter analyze, clean layer check, signed v1.0.0 APK. No other metrics.
- Known Spine limitations stated honestly: demo auth (no real backend/sync), offline shows saved snapshots only, large shelves may be slow, Open Library metadata may be incomplete, tested on emulator only.
- Personal facts restricted to: 3rd-year Information Systems at KBTU; school 125 ENT SCHOOL; learning Flutter/mobile dev; interests in sports, nature, learning, chess, music; goals of Flutter internship and master's study; no achievements listed.
- User requested no follow-up changes after initial generation — preserve exact initial output.
- A build/production check passed; translation keys verified for all three languages.

## Open questions & assumptions

- The student supplied a portrait for the portfolio; the professional email is `arnur_word@mail.ru`.
- Whether the Spine logo attachment was included (assistant treated it as provided and used it in the project section only).
- Deployment target details beyond static hosting (InfinityFree mentioned) not yet confirmed.
