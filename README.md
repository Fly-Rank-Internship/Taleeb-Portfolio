# Muhammad Taleeb Raza · Portfolio

The portfolio site of Muhammad Taleeb Raza, front end developer. It is a
Next.js App Router skeleton with every screen from the brief built and routed:
a home page, a work index, an FYP Management Portal case study, an about page,
and a health check that renders live data from an API route.

The claim on the home page: **I make real web apps clear and easy to use.**

## Routes

| Route | Type | What it shows |
| --- | --- | --- |
| `/` | Server Component | Hero with the claim and proof line, selected work, about strip, email CTA |
| `/work` | Server Component | Real shipped work in order of strength: FYP lead case, FeeFlow and Beyond cards |
| `/work/fyp-management-portal` | Server Component | FYP case study: problem, decisions, real screens, outcome, next steps |
| `/about` | Server Component | Who Taleeb is, how he works with AI, photo placeholder, one design decision |
| `/health` | Server Component | Server-side fetch of `/api/health`, rendered as a list; clear error state |
| `/api/health` | Route Handler | JSON: `status`, `app`, `version`, `timestamp`, `environment`; `Cache-Control: no-store` |

`/health` is not in the main navigation. It has a small link back to home.

## Stack

- Next.js 16 (App Router) with React 19 and TypeScript
- Tailwind CSS v4 with base tokens in `app/globals.css`
- Fonts: Space Grotesk for headings and Inter for body, via `next/font/google`
- ESLint with `eslint-config-next`

### Design tokens

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#16181D` | Near-black text, outlines |
| `paper` | `#FAF9F5` | Near-white page background |
| `slate` | `#2F4B63` | Labels, quiet panels, secondary text |
| `terracotta` | `#B8532C` | Email CTA button and focus outline only |

## How to run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```

## Environment variables

Copy `.env.example` to `.env.local` if you need to set values locally.

| Name | Required | What it does |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Public base URL of the site. The `/health` page uses it to call `/api/health` on the server. |

When `NEXT_PUBLIC_SITE_URL` is not set, `/health` builds the base URL from the
request headers (`x-forwarded-host` / `host` and `x-forwarded-proto`). If there
are no headers, it falls back to `http://localhost:3000`. This makes `/health`
work on Vercel and on localhost without extra setup.

No secrets are committed. `.env` and `.env*.local` are ignored by git.

## Deployment notes

1. Import this repository in Vercel (or Netlify with the Next.js runtime).
2. Keep the default build command `npm run build` and output handled by Next.js.
3. Optional: set `NEXT_PUBLIC_SITE_URL` to the production URL in the project's
   environment variables. Preview deployments work without it because the
   health page reads the request headers.
4. Every push to `main` produces a production deployment; pull requests get
   preview deployments.

## Checks run

- `npm run build` passes with no errors.
- `npm run lint` passes with no errors or warnings.
- `npm run start` serves the production build. `/`, `/work`,
  `/work/fyp-management-portal`, `/about`, `/health` and `/api/health` return
  HTTP 200.
- `/health` renders the fetched health data at 375px and 1280px width, with no
  horizontal scroll.

## Images and credits

- `public/images/fyp-login-desktop.png` — real capture of the live FYP Portal
  sign-in screen at 1440px.
- `public/images/fyp-login-mobile.png` — real capture of the live FYP Portal
  sign-in screen at 390px.
- `public/images/hero-texture-option-b.jpg` — quiet warm-paper halftone texture
  used at low opacity behind the hero.
- `app/icon.svg` — designed TR monogram mark, used as the site icon.

All screens are real captures of the live portal. No mock screens and no
generated portraits are used. The about page has a clearly marked placeholder
for a real photo.
