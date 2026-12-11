# Personal portfolio

A small, static, multilingual portfolio for an Information Systems student learning Flutter and mobile development.

## What is included

- Semantic HTML with one-page anchor navigation
- Responsive desktop and mobile layouts
- English, Kazakh and Russian text
- Language selection remembered in the browser
- Accessible keyboard navigation and reduced-motion support
- Spine project section using the supplied logo
- Neutral portrait placeholder for a future replacement

## Run locally

Install the project packages, then create the production files with:

```text
npm install
npm run build
```

The generated `dist` folder is a complete static site. Open its `index.html` through a local static server to preview it, or upload its contents directly to a web host.

## Deploy to InfinityFree

1. Run the production build.
2. Open the generated `dist` folder.
3. Upload everything inside `dist` to the hosting account's public web folder, commonly `htdocs`.
4. Keep `index.html`, the JavaScript files, the stylesheet, and the image in their relative locations.

No database, account system, visitor profile collection or contact form is required for this site. The only browser storage used is the selected language.

## Updating the site

- Edit visible translations in `translation.js`.
- Edit the page structure in `index.html`.
- Edit responsive presentation in `styles.css`.
- Replace the portrait placeholder only when a real portrait is available.
- Add a professional email only when the address is ready to publish.
