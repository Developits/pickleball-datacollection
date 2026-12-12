# FairPlay Research Logger

Early scaffold for a planned solo-admin tool to record natural pickleball court usage without interrupting players.

> **Status:** Public development scaffold. The current interface is a static Phase 1 landing card and does not collect or store observations.

## Current implementation

- React landing view for the “Phase 1 Baseline Data Collection” concept.
- Static labels for three courts, baseline research, and manual observer entry.
- A “Start Building Logger” button with no action attached.
- Cloudflare Pages Function at `/api/health` returning JSON health data.
- Cloudflare Pages build configuration for Vite's `dist` directory.

## Not implemented

Observation forms, court/session records, a research schema, authentication, persistence, exports, analytics, and automated tests are not present.

## Stack and layout

React 19, Vite 8, Tailwind CSS 4, Cloudflare Pages/Functions, and ESLint.

```text
functions/api/health.js   Health endpoint
src/App.jsx               Static UI scaffold
src/main.jsx              React entry
vite.config.js            React/Tailwind plugins
wrangler.toml             Pages output configuration
```

## Local development

```sh
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run build` | Build to `dist` |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

## Deployment

`wrangler.toml` names `fairplay-research-logger` and sets `dist` as Pages output. The repository has no deployment script or verified public URL.

## Next milestone

Define the observation schema and implement a validated entry workflow before presenting this as a data-collection application. Add persistence, access control, and tests with that workflow.

## License

No license file is included. Copyright remains with the repository owner.
