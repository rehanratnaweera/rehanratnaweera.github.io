# Rehan Ratnaweera Portfolio

This repository contains the source for Rehan Ratnaweera's portfolio: a responsive React site showcasing product engineering, production infrastructure, and applied AI.

The live site is published with GitHub Pages at [rehanratnaweera.github.io](https://rehanratnaweera.github.io).

## What is included

- Responsive project showcases with custom technical illustrations
- Scroll-reveal and ambient motion, with reduced-motion support
- Project details grounded in the accompanying project documentation
- Contact links and social profiles

Projects without public repositories are described without exposing operational details.

## Run locally

Requires Node.js 20 or newer.

```bash
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

## Build and deployment

```bash
npm run build
```

GitHub Pages serves the `main` branch from the repository root. The build creates a production bundle in `dist/` and copies the deployable `index.html` and bundled files to the root and `assets/`; commit these generated files along with source changes to publish the update.
