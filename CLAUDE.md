# CLAUDE.md

Guidance for coding agents working in this repository. Human-facing docs: README.md, SECURITY.md.

## Commands

- `npm run lint` (zero warnings), `npm run typecheck`, `npm test`, `npm run build` — CI runs all four.
- Tests use `node:test` through `tsx`; import source files with the `.ts` extension (`allowImportingTsExtensions` is on).

## Conventions

- Next.js 15 App Router, React 18, TypeScript strict with `noUncheckedIndexedAccess`.
- Styling: Tailwind utilities plus component classes in `src/app/globals.css`. Colors are CSS variables (`--bg`, `--text-1..3`, `--accent`, `--success`, `--error`, ...) redefined under `html[data-theme="light"]`; never hard-code theme colors in components.
- Layout: `.shell` is the only page container and `.section` the only section wrapper, so left edges and spacing line up.
- Type: one family, Mona Sans; headings use its width axis through `font-stretch`. Project screenshots sit on `--mat-*` colours.
- Motion: CSS only. Use the `.reveal` class; it is a progressive enhancement that honors `prefers-reduced-motion` and never hides content without JS.
- Contact limits live in `src/lib/contact-form.ts` and are shared by the API schema and the client pre-check; change them there only.
- The canonical origin comes from `SITE_URL` in `src/lib/site.ts`.
- API routes must never log user-submitted content or raw upstream errors, must bound request bodies (`readTextWithinLimit`) and must rate-limit by `getClientIp`.
- Any new third-party origin needs a CSP update in `next.config.js` (gate it on its env var like Plausible/Turnstile).

## Content rules

- Every factual claim (projects, experience, numbers) must come from the project's README/docs, `public/resume.pdf` or Tanmay's own LinkedIn posts. Prefer his own wording over a rewrite. Case studies cite their sources in `sources`. Do not add metrics, user counts or roles that are not in those sources.
