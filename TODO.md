# Portfolio refinement — TODO

Owners: **Main** = Claude Sonnet 5.5, **GPT** = GPT-6.1 Sol (engineering), **Design agent (Gemini unavailable → Sonnet fallback)** = Gemini 3.8 Flash (design/content). If a subagent model is exhausted, Main takes over.
Status: [ ] open · [~] in progress · [x] done

## Baseline (2026-11-10)
- `npm test` 10/10 pass; `npm run lint` clean; `tsc` errors only in tests/ (`.ts` import extension, pre-existing).
- Live URLs for MAET, GatePass, Crucible, FinCalc, portfolio all return 200.

## P0
- [x] Main — Hero rewrite (clear offer, CTAs, availability line, no AuroraOrb) — `hero.tsx`
- [x] Main — Featured work: 4 verified projects (MAET, GatePass, Crucible, Flight Agent Evaluator) — `work-section.tsx`
- [x] Main — New homepage order — `page.tsx`
- [x] Gemini — New `services-section.tsx` (`ServicesSection`) and `markets-section.tsx` (`MarketsSection`)
- [x] Main — Experience: fix Shipd platform-wide claim; separate "AI evaluation & independent contributions"
- [x] Main — More Work: refresh list; About: remove stale/unverified stats (6 repos, 600+ tests, LeetCode)
- [x] GPT — Remove dead code (aurora-orb, commit-feed, mid-page-rail, leetcode route/lib), drop `three`/`@react-three/*` deps
- [x] GPT — Contact API audit + tests; verify Vercel env var names (no values)
- [x] Main — `npm run build`, commit, push, verify production deployment (2026-11-10)

## P1 (round 1 corrections: items below were wrongly ticked earlier)
- [x] Design agent — Contact section copy, nav items, metadata/OG copy (done; light mode + mobile nav NOT yet tested)
- [x] GPT — Contact validation/rate-limit tests, tsc fix, CI workflow
- [x] README/CLAUDE.md refresh (done 2026-11-19, round 4)
- [x] Lighthouse numbers (done in round 2)

## Round 2
- [ ] **P0 Contact form E2E verification** — BLOCKED on owner: `vercel env ls` (project linked as tanmay-portfolio) still shows NO env vars. Needed names: RESEND_API_KEY, CONTACT_TO_EMAIL, optional CONTACT_FROM_EMAIL, NEXT_PUBLIC_TURNSTILE_SITE_KEY + TURNSTILE_SECRET (exact name; not `TURNSTILE_SECRET_KEY`, see TURNSTILE_SETUP.md). After set + redeploy: submit test, confirm mail arrives.
- [x] P0 Lighthouse desktop+mobile and fixes — local prod build, desktop 100/100/100/100, mobile 100/100/100/100 (perf/a11y/best-practices/seo) after fixes; before: perf 100/94, a11y 94/94; mobile LCP 3014→907 ms. Lab numbers on localhost, not production.
- [x] P0 Dark/light theme + mobile nav tested at 390/1280 in browser; contrast, focus trap, scroll lock fixed
- [x] P1 Genuine screenshots captured (MAET x2, GatePass login, Crucible demo unused)
- [x] P1 Case studies /work/maet, /work/gatepass, /work/crucible (Crucible added round 4 from the repo README, using the captured demo screenshot)
- [x] P1 Experience audit vs public/resume.pdf — Main. Aligned TradeVed (title "Quantitative Research Intern"), Dynamic Bubble, Shipd to resume wording; removed "live in production", ai-workspace workflow claim, Techfest/ECell numeric claims (not in resume). Education section lines removal assigned to PerfA11y.
- [x] tests (22) + lint + build pass locally; deployment verification: see report
- [x] README layout refreshed (CLAUDE.md untouched)

## P2 (carried)
- [x] Case-study pages / screenshots → Round 2 above

## Needs owner verification (not publishable as fact)
- Techfest "top 4,000 of 50,000+", "+40% registrations", ECell "ran ops for 2 events": not in resume → removed from site.
- Outlier, Turing, Meera, DataAnnotation: only a general contributor statement is published (no roles/dates); confirm wording or remove.
- Resume itself lists "ML Engineer" in the Shipd title and "$2M+ paid out"; the site omits both.
- TradeVed screener is private: mentioned in experience only.

## Findings
- Resume lists MAET "600+ tests"; site no longer shows test counts (unverified in repo).
- Sandbox Resend sender only delivers to the Resend account owner; verify a domain for real client mail.

## Round 3 (final review vs original brief)
- [x] npm audit --omit=dev: 6 vulns (1 critical next, 5 high) -> 0 after non-breaking `npm audit fix` (next 15.5.29). 7 moderate/high remain in dev-only eslint tooling.
- [x] External/internal links checked: all 200 (leetcode 403 / linkedin www 999 are bot blocks). OG image, resume.pdf, robots, 404 OK.
- [x] Vercel project inspected: Next.js preset, Node 24.x, default build, no custom domains on account (only *.vercel.app), auto-deploy from main works.
- [ ] BLOCKED (owner): Vercel env vars for contact form (still none) -> E2E email test.
- [ ] Not done by choice: Lovable (not needed), RegimeShift/Code-Review case studies, Plausible analytics not configured (owner env var).
- [ ] public/Tanmay_CV.pdf is byte-identical to resume.pdf (duplicate; kept in case of external links).

## Round 4 (2026-11-19 wrap-up)
- [x] Footer "last commit" was always hidden: GitHub's Events API dropped `commits` from PushEvent payloads (Oct 2025). `mapPushEvent` now uses `payload.head`; repo fallback sorted by push date (was alphabetical); 429 treated as rate limit; optional `GITHUB_TOKEN`; dead `?stats=1` branch removed.
- [x] `npm run dev` could not hydrate under the CSP: `'unsafe-eval'` added in development only. `X-Powered-By` disabled.
- [x] Case-study pages had no `og:image` (segment openGraph replaced the root one); restored. Root layout no longer duplicates the file-based OG image; twitter creator fixed to @TanmayEquity; theme-color per color scheme; canonical URLs.
- [x] Fraunces font was referenced (footer, education) but never loaded; now loaded via next/font (not preloaded).
- [x] Contact form: client-side validation with per-field errors (server `issues` mapped too), `aria-invalid`/`aria-describedby`, status region, validation errors no longer rendered as a mailto link, copy confirmation uses a check icon, timers cleaned up, Email link no longer opens a blank tab, subject whitespace collapsed server-side. Limits shared in `src/lib/contact-form.ts`.
- [x] Reduced motion: About, Education, Contact/More work/Stack headings now use `Reveal` (they ignored `prefers-reduced-motion`).
- [x] Custom 404 and error pages; robots disallows `/api/`; sitemap no longer claims a fake `lastModified`; site URL centralised (`NEXT_PUBLIC_SITE_URL` override).
- [x] Removed dead code: `src/lib/hooks.ts`, `src/data/now.json`.
- [x] `.env.example`, `typecheck` script + CI step, `.gitignore` deduplicated, SECURITY.md/setup docs de-staled (LeetCode route, `/contact` path, three-mesh-bvh override).

## Round 5 (2026-12-28 visual redesign)
- [x] Mobile menu opened as a 67px strip once the page was scrolled (nav `backdrop-filter` contained the fixed sheet); sheet moved outside `<nav>`.
- [x] `border` / `border-strong` were never defined in Tailwind, so dividers rendered light grey in dark mode. Dark `--text-2`/`--text-3` were inverted. Both fixed.
- [x] Homepage: project screenshots and diagrams, look-ahead bias demo, About/Education/Now merged, one container width.
- [x] Framer Motion removed; reveals are CSS only and content no longer depends on JS to be visible.
- [ ] BLOCKED (owner): Vercel still has no env vars, so the contact form opens the visitor's email app instead of sending.
- [x] GatePass scanner and dashboard screenshots replace the sign-in page (round 6).

## Round 6 (2026-12-28 colour, type and copy)
- [x] Navy and pale blue palette from the portrait, Mona Sans, coloured backdrops behind real product screenshots.
- [x] Copy rewritten in plain first person, using lines from Tanmay's own LinkedIn posts.
- [x] Added BlackBox HFT, GridStorm, PassagePort, StackTriage and a Flight Agent Evaluator case study; stale project facts corrected.
- [ ] Owner: resume says the TradeVed internship was remote, LinkedIn says onsite in Noida. The site now states neither.
- [x] MAET screener screenshot retaken on 2026-12-28; the old one showed "Sign-in coming soon".
