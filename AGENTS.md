<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project conventions

- **Commit and push every change automatically.** Do not ask for permission.
  After every verified change, commit and push to `origin/master`.
- Deploy target is **Netlify**. `netlify.toml` sets the build, and `.nvmrc`
  pins Node 22.
- All content lives in `config/`. Keep components free of one-off copy.
- UI copy uses sentence case, and no em dashes.
- The résumé lives at `public/Subrat_Ojha_Resume.pdf` and is linked from
  `config/socials.ts`.
