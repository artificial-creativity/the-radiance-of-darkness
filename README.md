# The Radiance of Darkness

Self-contained React/Vite project. It intentionally excludes the Replit runtime, Express API, database layer, and other server-only workspace packages.

## Tech stack
React 19 + TypeScript, Vite 7, Tailwind CSS 4, Wouter hash router, Framer Motion, TanStack Query, React PageFlip, Radix UI primitives

## Features
Eight client-side views: Home, Trailer, Manga Archive, Reader, Gallery, Universe, Studio, and Contact. Hash-based navigation, including `#/manga` and `#/reader/1`, with no server rewrite requirement. Digital manga reader with flipbook, vertical-scroll, LTR/RTL, keyboard navigation, and fullscreen support. Gallery filters, image lightbox, and 79 local production sketches. Nine UI languages and a persisted pixel-art display mode. Responsive dark-fantasy design system with animations, particles, and local manga/image assets.

## Static-hosting changes

The original Replit workspace included backend-oriented packages. GitHub Pages serves static files only, so the static edition applies the following replacements:

| Original behavior | Static implementation |
| --- | --- |
| Express endpoint at `/api/video/trailer` | Private Youtube Trailer |
| Server-side contact submission | Local browser draft persistence via `localStorage` |
| API-backed manga/gallery data | Typed client-side mock/service layer in `src/hooks/use-manga.ts` |
| Server routing | Wouter hash routing |

No credentials, tokens, private URLs, or API keys are included in this repository.

## Prerequisites

- Node.js `>= 22`
- pnpm `10`

Enable Corepack if pnpm is not already available:

```bash
corepack enable
```

## Local development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Vite prints the local development URL after startup.

## Production build

```bash
pnpm build
pnpm preview
```

`pnpm build` runs TypeScript validation before producing the static bundle in `dist/`.

Do not edit `dist/` manually. It is generated output and is excluded from Git.

## Project structure

```text
.
├── .github/workflows/deploy-pages.yml  # GitHub Pages build/deploy workflow
├── public/
│   ├── images/                          # Covers, concept art, characters, sketches
│   ├── manga/chapter-1/                 # WebP spreads and book covers
│   ├── videos/                          # Optional local trailer location
│   └── .nojekyll
├── src/
│   ├── components/                      # Layout, reader model, effects, UI primitives
│   ├── contexts/LanguageContext.tsx
│   ├── hooks/use-manga.ts               # Static content service layer
│   ├── lib/site-config.ts               # Public trailer configuration
│   ├── pages/                           # Route views
│   └── App.tsx                          # Hash router definition
├── index.html
├── package.json
└── vite.config.ts
```

## Troubleshooting

### CSS, JavaScript, or images return 404

Confirm the repository root contains this project's `public/` directory. Confirm GitHub Pages is configured for **GitHub Actions**, not branch deployment.
Check that the workflow uploaded `dist/` successfully. Do not use absolute asset paths.
