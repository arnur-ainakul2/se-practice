# AGENTS.md

## Scope

This project is a static personal portfolio for an Information Systems student at KBTU who is learning Flutter and mobile development. Keep it factual, multilingual and suitable for employers and recruiters.

## Commands

- `npm install` installs the local build tool.
- `npm run build` creates the static site in `dist`.

Do not add a database, authentication, contact form, external fonts, paid services, CSS framework or icon pack. The site must remain deployable as static files.

## Conventions

- Use semantic HTML and accessible labels.
- Keep English, Kazakh and Russian strings in `translation.js`.
- Keep one shared HTML structure across languages.
- Store only the selected language in localStorage.
- Use the existing green, cream and muted gold visual system.
- Keep responsive layouts free of horizontal scrolling.
- Use only confirmed personal facts from the project brief.
- Do not invent a public name, email, achievements, credentials, metrics or professional history.
- Keep the supplied Spine image in the Spine section only.
- Keep the student's supplied portrait in the introduction section with localized alt text.
- Keep the confirmed professional email link in the contact section.
- Respect `prefers-reduced-motion`.

## Acceptance criteria

- All visible copy has English, Kazakh and Russian translations.
- Switching language updates text, document language and page metadata without reloading or losing the current section.
- Desktop navigation and mobile menu are keyboard-operable.
- The Spine limitations are stated accurately.
- The contact area does not publish an invented address or fake form.
- The privacy statement explains the limited browser storage and lack of visitor profile collection.
- `npm run build` completes successfully.
