# Task Due Date Checker (code version)

This browser app accepts a non-empty task name and a due date of today or later. It rejects an exact duplicate (same trimmed title and date) and saves accepted tasks in the browser's local storage. Input validation, task rules, and user-facing output are in separate files.

Requirements: Node.js and a modern browser with JavaScript modules enabled. No packages or build step are needed.

From the repository root, run:

```text
cd sis-06/code
node server.mjs
```

Then open `http://127.0.0.1:8000` in the browser. To clear saved sample tasks, use the browser's site data controls for this address.

Files: `validation.js` validates and normalizes form input; `logic.js` applies the due-date and duplicate rules; `ui.js` displays feedback, manages browser storage, and renders the list; `index.html` and `styles.css` provide the interface; `server.mjs` serves the files on the local machine.
