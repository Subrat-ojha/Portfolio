# Portfolio

A cinematic portfolio starter built with Next.js. The first viewport is a
procedurally drawn, top-down city plaza that pushes in on a developer at a
laptop — gold on ink, Newsreader + Figtree.

The résumé-driven content was intentionally removed. The project is now a
clean shell: add your own copy, sections and links on top of it.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Structure

```
app/
  layout.tsx          fonts, metadata, viewport
  page.tsx            renders the intro
  globals.css         theme tokens, hero choreography
components/
  cinematic-hero.tsx  identity, controls, photo, text reveal
lib/
  city-scene.ts       the canvas engine (city, crowd, camera, zoom)
```

## Details

- The scene has **no image or video assets**. Everything is drawn per frame;
  `prefers-reduced-motion` renders one static final frame instead.
- The optional photo is downscaled and stored in `localStorage` under
  `portfolio:portrait`; it never leaves the browser. It is drawn as the
  developer's portrait once the camera is close.
- Identity copy lives in the `IDENTITY` and `HEADLINE` constants at the top of
  `components/cinematic-hero.tsx`.
- No animation library: the hero reveal is CSS driven by the scene's
  `onText` callback.

## Deploy (Netlify)

The repo is set up for zero-config Netlify deploys:

1. Netlify → **Add new site → Import an existing project** → pick the repo.
2. Netlify reads `netlify.toml`: build `npm run build`, publish `.next`,
   Node 22 (also pinned in `.nvmrc`).

The OpenNext adapter (`@netlify/plugin-nextjs`) is installed and updated by
Netlify automatically — deliberately not pinned in `package.json`.

CLI alternative:

```bash
npx netlify-cli deploy --build --prod
```
