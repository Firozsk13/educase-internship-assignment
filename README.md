# Educase Assign

A small React + Vite starter app for an education-style UI. The project includes basic routing and a few example pages/components for authentication and account settings.

**Tech stack:**
- **Framework:** React (v19)
- **Bundler / Dev Server:** Vite
- **Routing:** react-router-dom

**Features:**
- Client-side routing with the following pages: `/`, `/signup`, `/login`, `/account-settings`.
- Simple component structure in `src/components` with modular CSS files.

**Getting started**

Prerequisites:
- Node.js (18+ recommended)

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build locally:

```bash
npm run preview
```

Linting:

```bash
npm run lint
```

**Project structure (important files)**
- `index.html` — App entry HTML.
- `vite.config.js` — Vite configuration.
- `package.json` — Scripts and dependencies.
- `src/main.jsx` — App bootstrap that mounts React.
- `src/App.jsx` — Router and top-level routes.
- `src/index.css` — Global styles imported by the app.
- `src/components/` — Contains `Home.jsx`, `Signup.jsx`, `Login.jsx`, `AccountSettings.jsx` and their module CSS files.

**Routes**
- `/` → Home ([src/components/Home.jsx](src/components/Home.jsx))
- `/signup` → Signup ([src/components/Signup.jsx](src/components/Signup.jsx))
- `/login` → Login ([src/components/Login.jsx](src/components/Login.jsx))
- `/account-settings` → Account Settings ([src/components/AccountSettings.jsx](src/components/AccountSettings.jsx))

**Notes & troubleshooting**
- If Vite reports missing imports for CSS (example: `./global.css`), ensure that the imported file exists in `src/` or update the import to `./index.css` which this project currently uses.
- To expose the dev server on your LAN use `npm run dev -- --host` or `vite --host`.

**Contributing**
- Open a PR for fixes or features. Keep changes focused and add brief descriptions.

**License**
- MIT (or add your preferred license)

