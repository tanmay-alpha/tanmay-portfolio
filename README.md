# tanmay-portfolio

Personal portfolio of Tanmay Mangal — software engineer (B.Tech CSE, VIT Bhopal, 2028) building financial systems, full-stack products and applied ML.

Live: <https://tanmay-portfolio-coral.vercel.app>

Stack: **Next.js 15.5** (App Router) · **React 18** · **TypeScript** (strict) · **Tailwind CSS 3** · **lucide-react** · **Zod** · **Resend**
Deploy: Vercel (auto-deploy from `main`) · Node.js **>=20.9** (CI uses 24)

## Features

- **Home page** — hero, selected work (MAET, GatePass, Crucible, Flight Agent Evaluator), more projects, an interactive look-ahead bias demo, the RegimeShift result, experience, services, about, stack, contact.
- **Case studies** — statically generated at `/work/maet`, `/work/gatepass`, `/work/crucible` and `/work/flight-agent-evaluator` from `src/components/case-study/data.ts`; each lists its sources.
- **Contact form** — client-side field validation, server-side Zod validation, honeypot, per-IP rate limit, same-origin check, optional Cloudflare Turnstile, delivery through Resend. Without email configuration it falls back to a `mailto:` link.
- **Dark / light theme** — dark by default, follows the OS preference until toggled, stored in `localStorage` (`tanmay-portfolio-theme`) and applied by a blocking inline script before hydration, so there is no flash of the wrong theme.
- **"Last pushed to" label** — `/api/commits` reads the GitHub public events feed (falls back to the latest commit of recently pushed repos) and hides itself when GitHub is unavailable or rate-limited.
- **SEO** — metadata, generated Open Graph image (`/opengraph-image`), `robots.txt`, `sitemap.xml`, canonical URLs, custom 404 and error pages.
- **Security** — strict headers and CSP, CSP violation reports at `/api/csp-report`, bounded request bodies, sanitized logs. See [SECURITY.md](./SECURITY.md).
- **Accessibility** — skip link, keyboard-trapped mobile menu with scroll lock, visible focus, CSS-only reveals that respect `prefers-reduced-motion`, labelled form errors (`aria-invalid` / `aria-describedby`).

## Run locally

```bash
npm install
cp .env.example .env.local   # optional; every variable may stay empty
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server (CSP allows `'unsafe-eval'` in development only) |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (`next/core-web-vitals`), zero warnings allowed |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Node test runner via `tsx`: contact API, form validation, rate limiter, request-body cap, CSP report sanitizer, GitHub event mapping |

CI (`.github/workflows/ci.yml`) runs `npm ci`, lint, typecheck, tests and build on every push and pull request.

## Environment variables

All optional. Set them in Vercel → Settings → Environment Variables (or `.env.local` locally) and redeploy. Names are listed in [`.env.example`](./.env.example).

| Variable | Purpose | Without it |
| --- | --- | --- |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL` | Contact form delivery ([RESEND_SETUP.md](./RESEND_SETUP.md)) | Form opens the visitor's mail client (`mailto:`) |
| `CONTACT_FROM_EMAIL` | Sender on a Resend-verified domain | `onboarding@resend.dev` sandbox sender (delivers only to the Resend account owner) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET` | Captcha on the contact form; set both or neither ([TURNSTILE_SETUP.md](./TURNSTILE_SETUP.md)) | No captcha; honeypot, rate limit and origin check still apply |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Cookieless analytics ([PLAUSIBLE_SETUP.md](./PLAUSIBLE_SETUP.md)) | No analytics script, CSP stays closed to it |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, robots and sitemap (custom domain) | `https://tanmay-portfolio-coral.vercel.app` |
| `GITHUB_TOKEN` | Raises the GitHub API budget for `/api/commits` from 60 to 5,000 req/hr (no scopes needed) | Unauthenticated requests, cached 5–10 min |

## API routes

| Route | Description |
| --- | --- |
| `POST /api/contact` | `{ name, email, message, website, turnstileToken? }` → `200 {ok}` · `400` with per-field `issues` · `403` cross-origin or failed captcha · `413` body > 32 KB · `429` rate limit (3 / 10 min / IP) · `502`/`500` send failure · `503` with `fallbackMailto` when not configured |
| `GET /api/commits` | `{ commits, fetchedAt, fallback?, reason? }`; never 5xx; 30 req/min/IP |
| `POST /api/csp-report` | CSP violation sink; always `204`; 8 KB cap, 30 req/min/IP |

## Project layout

```
src/
├── app/
│   ├── api/
│   │   ├── commits/route.ts     # GitHub "last commit" feed
│   │   ├── contact/route.ts     # contact form → Resend
│   │   └── csp-report/route.ts  # CSP violation reports
│   ├── work/[slug]/page.tsx     # case-study pages (static)
│   ├── error.tsx / not-found.tsx
│   ├── globals.css              # Tailwind layers + theme tokens
│   ├── layout.tsx               # fonts, metadata, theme init, nav
│   ├── opengraph-image.tsx      # generated OG image (edge)
│   ├── page.tsx                 # home page composition
│   ├── robots.ts / sitemap.ts
│   └── theme-initializer.ts     # pre-hydration theme script
├── components/
│   ├── case-study/              # case-study data + view
│   └── ui/                      # page sections and shared UI
└── lib/
    ├── contact-form.ts          # shared contact limits + client validation
    ├── csp-report.ts            # CSP report log sanitization
    ├── github-commits.ts        # GitHub PushEvent → commit mapping
    ├── rate-limit.ts            # in-memory limiter + trusted client IP
    ├── request-body.ts          # bounded request body reader
    └── site.ts                  # canonical site URL
tests/                           # node:test suites (run with tsx)
public/                          # portrait, resume PDFs, case-study screenshots
```

## Editing content

- Featured projects: `src/components/ui/work-section.tsx`; other projects: `more-work-section.tsx`.
- Case studies: add an entry to `CASE_STUDIES` in `src/components/case-study/data.ts` (screenshots go in `public/screenshots/`, 1200×750 WebP). Pages, sitemap entries and metadata are generated from it.
- Project diagrams: `project-visuals.tsx`; look-ahead demo: `look-ahead-demo.tsx`.
- Experience, services, stack and about (education, activities, now): the matching `*-section.tsx` file.
- Resume: replace `public/resume.pdf` (`public/Tanmay_CV.pdf` is a byte-identical copy kept for old links).

Content rule: every claim on the site comes from the project's own README/docs, the resume or Tanmay's LinkedIn posts. No unverified metrics.

## Known limitations

- Rate limits are in-memory per serverless instance (best effort, reset on cold start).
- The contact form has not been verified end to end in production until `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set on Vercel.
- `script-src` and `style-src` allow `'unsafe-inline'` because Next.js App Router streaming and inline `style` attributes require it (rationale in `next.config.js` and SECURITY.md).
