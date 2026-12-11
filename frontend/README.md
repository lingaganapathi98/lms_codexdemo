# Learning Space frontend

React and TypeScript single-page application created with Vite. The homepage lives in `src/App.tsx`; the registration page is at `/registration`. In production, configure an SPA fallback for `/registration` and proxy `/api` to the backend described in `../backend/README.md`.

From this directory:

- `npm ci` installs dependencies.
- `npm run dev` starts the development server.
- `npm run build` checks TypeScript and builds the production site in `dist/`.
- `npm run preview` serves the production build locally.

No frontend test framework is configured yet. Check the homepage and registration at 360, 768, and 1440 pixels, including keyboard and screen reader navigation. Registration saves a record through the backend; it does not create a login account or enrollment. Course details and prices remain illustrative pending product decisions. Fonts and images require network access and publication approval.
