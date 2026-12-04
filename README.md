# Subrat Ojha - Portfolio

A personal portfolio for Subrat Ojha, a software developer in Hyderabad who
builds backend systems and AI-powered applications.

Live: https://subratojha.netlify.app

## Stack

- Next.js 16 (App Router, Turbopack)
- Tailwind CSS v4
- TypeScript
- Motion
- Netlify for deployment

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm run start
```

## Content

All content is typed configuration:

- `config/site-client.ts` - name, email, location, social links, footer
- `config/hero.ts` - hero headline and intro
- `config/projects.ts` - project list and case-study copy
- `config/skills.ts` - stack groups
- `config/socials.ts` - GitHub, LinkedIn, LeetCode, email, résumé
- `config/experience.ts` - work history and education

The résumé is served from `public/Subrat_Ojha_Resume.pdf` and has a dedicated
page at `/resume`.

Project covers live in `public/projects/`.

The `/lab` page showcases the standalone UI experiments in `public/lab/`,
including the original card stream, SVG filters, ASCII effects, carousel, and
canvas demos.

## Deploy

The repo is set up for Netlify:

1. Import the repo in Netlify.
2. Netlify reads `netlify.toml`, runs `npm run build`, and uses the Next.js
   adapter.
3. Node 22 is pinned in `.nvmrc`.

`siteUrl` in `config/site-client.ts` is set to the production domain.

## License

MIT. See `LICENSE`.
