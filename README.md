# Ezhilselvan Haridoss — Portfolio

The personal portfolio of **Ezhilselvan Haridoss**, an Economics undergraduate (with Data Science as a minor) at Shiv Nadar University Chennai. The site presents research and internship work as a **working journal**: numbered entries, each organised around a question, with explicit contribution ledgers and stated limits.

> **Live:** https://ezhilselvan-haridoss.vercel.app (launched 3 December 2026).

## Highlights

- **Editorial design system:** paper palette, Newsreader / Hanken Grotesk / IBM Plex Mono, numbered entries, contribution ledgers and "What this can't tell us" notes.
- **Fully static:** every route is prerendered at build time. No server code, no database, no analytics, no environment secrets.
- **Content integrity by construction:**
  - Every fact lives in `content/` with a publication `status` and a `source`.
  - Rendering throws on unpublishable items.
  - A content guard blocks the build on inflated wording, withheld facts, phone numbers or non-image files in `public/`.
- **Accessible and tested:**
  - WCAG 2.2 AA target: axe-clean on every route.
  - Keyboard, touch and hover parity; reduced-motion support.
  - 55 Playwright tests.
- **CSS-only interactions:** one shared hover/focus/press system, scroll-driven reading progress and a staggered hero, with no animation library.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Server Components, static generation) |
| UI | React 19, TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` tokens) and a small layered stylesheet |
| Long-form content | MDX via `@next/mdx` |
| Fonts | `next/font` (self-hosted at build time, latin subset) |
| Images | `next/image` (AVIF/WebP); derivatives produced by `sharp` with metadata stripped |
| Social cards | `next/og` (generated per page at build time) |
| Testing | Playwright, `@axe-core/playwright`, Lighthouse (manual) |
| Package manager | pnpm 10 (lockfile committed) |
| Hosting | Vercel |

Runtime dependencies: `next`, `react`, `react-dom`, `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`. Everything else is dev-only.

## Architecture

```
content/  (typed facts + MDX, each with status & source)
   │
   ├─▶ scripts/content-guard.ts ── fails the build on any rule violation
   │
   ▼
app/  (routes, Server Components)  ◀── components/ (layout, journal, ui, brand)
   │        only 4 small client components: nav menu, contents rail, copy-email, reveal
   ▼
next build ─▶ 16 prerendered routes + social cards + sitemap + robots
   │
   ▼
Vercel CDN (static assets, image optimisation, security headers from next.config.ts)
```

## Deployment architecture

- **Vercel project** `ezhilselvan-haridoss`, with the root directory set to this folder. Next.js and pnpm are auto-detected, and the build runs `pnpm build` (content guard + `next build`).
- **Review deployments** are protected by Vercel Authentication; only signed-in team members can open them.
- **Production** is the default domain `https://ezhilselvan-haridoss.vercel.app`. That is also the default `SITE_URL` used for canonical URLs, the sitemap, JSON-LD and social cards. Override it with the `SITE_URL` environment variable if the domain changes.
- **Security headers** (`nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy`, HSTS) are set in `next.config.ts`. `X-Powered-By` is disabled.
- **Upload hygiene:** `.vercelignore` keeps `node_modules`, `.next`, test output and env files out of uploads. `.gitignore` excludes env files, keys, credentials and the `.vercel` link folder.
- **CI/CD:** when this repository is connected to Vercel through GitHub, pushes to non-production branches create preview deployments, and only the production branch deploys to the public domain. Until then, deployments are made with the Vercel CLI (§9).

---

## 1. Run locally

Requirements: **Node.js ≥ 20.9** (built and tested with Node 26.14 LTS) and **pnpm** (this repo uses `pnpm-lock.yaml`).

```bash
cd portfolio-site
pnpm install
pnpm dev            # http://localhost:3000
```

If port 3000 is busy (another project), pick another port and keep it local-only:

```bash
pnpm dev -H 127.0.0.1 -p 3001     # http://127.0.0.1:3001 (not reachable from the network)
```

Production build and preview:

```bash
pnpm build          # runs the content guard, then `next build`
pnpm start          # serves the production build on :3000
```

> If Node isn't on your PATH (e.g. installed to a custom prefix such as `~/.local/node/current`), add its `bin` folder to `PATH` first.

---

## 2. Where things live

```
app/                 routes (pages, metadata, sitemap, robots, social cards)
components/          layout/, journal/, content/, ui/, brand/
  journal/continue.tsx   "Continue" links at the end of pages
content/             ALL facts and copy (edit these, not the components)
  site.ts            name, degree, CGPA, email, tagline, external profiles, nav
  entries.ts         journal entries (Nº, slug, question, roles, sections, tools)
  experience.ts      internships, Veritas, School Pupil Leader, credential
  writing.ts         essays, ezhil.talks, cricket, reading
  home.ts            homepage/about copy (intro, method, questions, interests)
  work/*.mdx         long-form case studies (eight-part framework)
  types.ts           publication statuses and guards
  CHANGELOG.md       record of every fact added or changed
public/              optimised images and brand files ONLY (no documents or datasets)
scripts/             content-guard, check-links, prepare-images
tests/               Playwright smoke + axe accessibility tests
```

### Publication statuses

Every fact carries `status` and `source`:

| Status | Rendered? |
|---|---|
| `user-confirmed` | ✓ |
| `source-supported` | ✓ |
| `needs-verification` | ✗ build fails |
| `do-not-publish` | ✗ build fails |
| `todo` | ✗ build fails |

Pages call `publishable(...)`, which throws if a non-publishable item reaches them. `pnpm guard` checks the same rules, plus text rules (no "expert", no placeholders, no withheld facts) and the contents of `public/`.

---

## 3. Update profile information

Edit `content/site.ts`. Name, degree, CGPA, email, tagline and profile links are defined **once** there and used everywhere.

- Changing the **name, degree wording, CGPA or tagline** will trip the content guard on purpose (they are locked to the confirmed values). If a change is genuinely confirmed, update the expected value in `scripts/content-guard.ts` §2 as well, and log it in `content/CHANGELOG.md`.
- To add a profile link (e.g. GitHub once supplied), add it to `profiles` with `status: "user-confirmed"` and a `source`, then add it to `contactProfiles` if it should appear in the contact band. Remove the GitHub rule from the guard's banned list at the same time.
- **Changing a verified social link:** edit the `href` in `profiles` (the one place it lives), update its `source`, log it in `content/CHANGELOG.md`, then run `pnpm links`. The contact band shows the link's domain automatically.
- **Phone numbers are never published.** The guard fails the build if a mobile-number pattern appears in rendered sources. Only publish one if a dedicated public line is explicitly approved, and update the guard rule at the same time.
- The hero eyebrow is `site.kicker`; its three phrases are split on " · " and set with ✦ separators.

## 4. Add a project (journal entry)

1. Add an object to `entries` in `content/entries.ts` with the next number (`"04"`), a lowercase kebab-case `slug`, the one-sentence `question`, roles, `sections` (the eight anchors) and `status`/`source`.
2. Create `content/work/<slug>.mdx` using the same structure as the existing files: eight `<Section id="…" n="0X" title="…">` blocks, a `<ContributionLedger>` and a `<LimitsNote>`.
3. `related` is a list of internal cross-links shown at the end of the entry (e.g. the internship on `/experience`, `/writing`).
4. Run `pnpm build`. The route, sitemap entry, social card, previous/next links and contents rail are generated automatically.

Writing rules: lead with the question; keep "I did", "With my teammate" and "AI-assisted" separate; use at most 2–3 numbers; say "associated with", never "caused"; publish personal motivation only once Ezhilselvan has approved the wording.

## 5. Add an essay or an experience

- **Essay:** add to `essays` in `content/writing.ts` (title, platform, optional date, verbatim quote, URL, status, source).
- **Internship:** add to `internships` in `content/experience.ts`. Link it to an entry if there is one.
- **Leadership / credential:** edit `veritas`, `schoolLeadership` or `credential` in the same file.

## 6. Replace an image safely

Original photos are kept privately outside this repository and are **never edited**. Derivatives are generated:

```bash
pnpm images     # writes public/images/portrait/*.jpg and public/brand/* (metadata stripped)
```

To change the crop or grade, edit `portraits` in `scripts/prepare-images.ts` and re-run. The originals' folder and filenames are read from `scripts/portraits.private.json` (git-ignored); without it, the committed derivatives are kept. Keep filenames lowercase. `next/image` serves AVIF/WebP automatically. Always update the `alt` text in the page that uses the image. Don't put certificates, TOEHO material, PDFs or datasets in `public/`; the guard will fail.

Current portraits: `headshot.jpg` (homepage), `about-portrait.jpg` (About, primary) and `about-portrait-alt.jpg` (About, the alternate angle from the same shoot, grade-matched). If an original is missing, the script keeps the existing derivative rather than failing.

## 7. Validation

```bash
pnpm check          # typecheck + lint + content guard
pnpm links          # external link check (LinkedIn/Medium/Coursera may need a manual check)
pnpm build          # guard + production build
pnpm exec playwright install chromium   # once
pnpm test:e2e       # smoke + axe tests against the production build
```

`tests/upgrade.spec.ts` covers the 2.0 changes: the kicker, school name, both About portraits, no phone number, whole-row click targets, keyboard lift, the mobile contents bar, the desktop rail, "Continue" links and copy-email feedback.

## 8. Interaction system (how to make something clickable)

All clickable rows and cards share one language (`app/globals.css`, utilities layer):

| Class | Put it on | Effect on hover / focus / press |
|---|---|---|
| `ix` | the row or card | lifts 3px, surface colour, stronger border |
| `ix-row` | rows without their own box | soft inset so the surface colour has room |
| `ix-link` | the **one** link inside | stretches over the whole surface (no nested links) |
| `ix-title` / `ix-no` | title / Nº or period | turn accent |
| `ix-arrow` (+ `ix-arrow-out`, `ix-arrow-back`) | the arrow | nudges → / ↗ / ← |
| `arrow-link` + `.arrow` | inline text links | arrow nudges |
| `btn` + `.arrow` | ButtonLink | arrow nudges, 1px press |

If the whole element *is* the link, put `ix` on the `<a>` itself and skip `ix-link`. Non-clickable rows get no `ix` class, so there's no fake affordance. Motion is transform and opacity only, and is disabled by `prefers-reduced-motion`.

## 9. Deploy (Vercel)

There's no analytics, no secrets and no server code; the whole site is static. `.vercelignore` keeps `node_modules`, `.next`, test output and env files out of uploads. Security headers are set in `next.config.ts`.

**Review deployment (not public):**

```bash
cd portfolio-site
pnpm dlx vercel login                                   # once; browser sign-in
pnpm dlx vercel link --yes --project ezhilselvan-haridoss
pnpm dlx vercel deploy                                  # preview, protected by Vercel Authentication
```

> **Caveat:** Vercel always assigns a *new* project's first deployment to production. For a first deploy that must stay private, use `vercel deploy --prod --skip-domain`. That creates the deployment without attaching the public domain. Later deployments are previews by default.

**Going public (only after explicit approval):**

```bash
pnpm dlx vercel promote <deployment-url>    # attach an already-reviewed deployment to the public domain, no rebuild
# or build fresh:  pnpm dlx vercel deploy --prod
```

Then re-run the link check against the live URL, test a share preview (e.g. LinkedIn Post Inspector), and keep `noindex` off.

## 10. Maintenance checklist

- Every new fact goes into `content/*` with a `status` and `source`, plus a line in `content/CHANGELOG.md`.
- Before any deploy: `pnpm check && pnpm build && pnpm test:e2e`, and `pnpm links` monthly (check LinkedIn and Medium by hand).
- Rollback: `git log` shows each release; `vercel rollback` (or "Promote" an earlier deployment in the dashboard) restores production instantly.
- Dependencies are pinned; upgrade deliberately (`pnpm outdated`), then re-run the full checks. Next.js writes `AGENTS.md` during `next dev`; it's harmless.
