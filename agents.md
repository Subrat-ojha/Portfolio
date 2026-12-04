# agents.md

Standing context for this repository. Read it before the first edit.

## House rules

1. UI copy uses sentence case.
2. No em dashes in UI copy or documentation. Use a comma, colon, or period.
3. Keep edits scoped. Do not touch unrelated work.
4. Commit and push every verified change to GitHub automatically. Do not ask
   for permission.

## What this is

A portfolio for Subrat Ojha, a software developer in Hyderabad. The site is
built with Subrat's projects, experience, and voice.

- Local: http://localhost:3000
- Production: https://subratojha.netlify.app
- Deploy: Netlify from the main branch
- Résumé: `public/Subrat_Ojha_Resume.pdf`

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16, App Router |
| UI | React 19, Tailwind CSS v4, shadcn-style primitives |
| Language | TypeScript strict |
| Motion | Motion 12 |
| Icons | Lucide, react-icons, local sticker sprites |
| Fonts | DM Sans, Instrument Serif, Geist Mono |
| Theming | next-themes, class-based dark mode |

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run lint` | ESLint |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |

## Content

The content layer is plain TypeScript in `config/`:

- `site-client.ts` - identity, banner, footer, site URL
- `hero.ts` - hero copy
- `projects.ts` - projects and case studies
- `skills.ts` - stack
- `socials.ts` - contact and social links
- `experience.ts` - work and education

Keep copy out of components when a config field already exists.

## Routes

- `/` - home
- `/project/[id]` - project case studies
- `/resume` - print-friendly résumé page
- `/lab` - standalone UI experiment viewer
- `/opengraph-image` - generated social card

## Notes

- Project covers are local SVGs in `public/projects/`.
- The résumé PDF is committed at `public/Subrat_Ojha_Resume.pdf`.
- Analytics vendors were removed. `trackEvent` is a no-op kept for call sites.
- Update `siteUrl` in `config/site-client.ts` when the production domain is
  finalized.
