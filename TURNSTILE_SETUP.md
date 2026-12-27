# Cloudflare Turnstile setup (contact form)

The contact form in the home page's `#contact` section can be protected by Cloudflare Turnstile
— a privacy-first CAPTCHA that doesn't sell user data and doesn't
present a challenge for most legitimate users. The site is fully
functional **without** these env vars; Turnstile is purely additive
spam defense.

## 1. Create a Turnstile widget

1. Sign up at https://dash.cloudflare.com (free tier is unlimited).
2. Go to **Turnstile → Add widget**.
3. Widget name: `tanmay-portfolio` (or whatever you like).
4. Hostname: `tanmay-portfolio-coral.vercel.app` — and the custom
   domain you'll use, if you bring one.
5. Widget mode: **Managed** (recommended — Cloudflare decides when
   to challenge).
6. Save. Cloudflare gives you a **Site Key** (public) and a **Secret
   Key** (private).

## 2. Add the env vars on Vercel

In your Vercel project → **Settings → Environment Variables**, add:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | The Site Key from step 1 (public — starts with `0x4AAA…`) |
| `TURNSTILE_SECRET` | The Secret Key from step 1 (private) |

Hit **Save**, then redeploy (or push to `main`).

## 3. Local dev

For local development, drop these into a `.env.local` (already in
`.gitignore`):

```
NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAA_xxxxxxxxxxxxxxxxxxxx
TURNSTILE_SECRET=0x4AAA_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## How it works

- When both `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET`
  are set, `POST /api/contact` requires a `turnstileToken` field.
  The server calls Cloudflare's `siteverify` endpoint, bound to the
  client's IP, with a 5 second timeout. A failed verification returns
  403.
- If only one Turnstile env var is set, the server returns 503 with
  the mailto fallback instead of accepting an unverified captcha or
  requiring a token the UI cannot mint.
- When `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set, the contact form
  renders the Turnstile widget. The submit button stays usable so a
  blocked captcha script can surface the email fallback instead of
  making the form look inert.
- The script is loaded on demand from
  `https://challenges.cloudflare.com/turnstile/v0/api.js`. CSP
  `script-src`, `connect-src`, and `frame-src` automatically allow
  that origin when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set — you
  don't need to edit `next.config.js`.
- When the env vars are **not** set, the form runs without captcha.
  The honeypot field, per-IP rate limit (3 req/10min), and CSRF
  origin check are still in effect.

## Removing Turnstile

Delete the two env vars on Vercel and redeploy. The widget stops
rendering and the server stops requiring the token. No code change
required.
