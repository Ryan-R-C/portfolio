# AGENTS.md — Ryan Costa's portfolio

Short guide for any coding agent. **`CLAUDE.md` holds the full rules and confirmed facts; read it before any task.** When a rule changes there, this file is updated in the same commit.

## What this repository is

The personal portfolio site of Ryan Costa (Senior Full Stack AI Engineer), bilingual PT/EN, built with Next.js 15 (App Router, static generation), React 19 and TypeScript, deployed on Vercel. `main` is production: every merge deploys to https://ryancosta.vercel.app.

## Layout

| Path | Role |
| --- | --- |
| `app/[lang]/page.tsx` | Main page |
| `app/[lang]/[section]/[slug]/` | Project pages, skeleton (`loading.tsx`) and share image |
| `app/globals.css` | Design tokens (light/dark) and all styles |
| `components/` | Header, theme and language switchers, cards, timeline, flow diagram, icons |
| `content/pt.ts`, `content/en.ts` | All site copy, one file per language (types in `content/types.ts`) |
| `content/projects/<slug>.ts` | One file per project; order in `content/projects/index.ts` |
| `content/blur.json` | Generated blur previews (`npm run blur`) |
| `lib/` | i18n helpers, blur lookup, Open Graph image layout |
| `middleware.ts` | Redirects `/` to `/pt` or `/en` (saved choice, then browser language) |
| `public/` | Photo, project images, résumé PDFs |
| `scripts/` | `generate-blur.mjs` (blur previews), `cv-edit.py` (résumé PDFs) |
| `docs/STATUS.md` | Current state, open work and next step (≤ 30 lines) |

## Commands (verified)

```bash
npm ci           # install exactly as CI does (Node 22)
npm run lint     # tsc --noEmit (type check; there is no ESLint)
npm test         # unit tests (Node's test runner, tests/*.test.ts)
npm run build    # static production build
npm run dev      # local dev server
npm run blur     # regenerate content/blur.json after adding or replacing an image in public/
```

CI (`.github/workflows/ci.yml`) runs `npm ci`, `npm test`, `npm run lint`, `npm run build` and `npm run check:site` (a scan of the built pages) on every PR and every push to `main`.

## Non-negotiables

- **Confidential client:** the Admissão Digital client is never named in code, commits, PRs or public text. The site says only "a Stefanini client company"; add no detail about the client.
- **Never write Ryan's phone number** in code, commits, text or PDFs.
- Do not invent numbers, companies or results; new facts about Ryan only with his confirmation. Text in `[brackets]` is a visible gap.
- Education does not appear on the site; do not add it back.
- Design rules (V1 Editorial light): one accent blue per block, no continuous animation or parallax, respect `prefers-reduced-motion`, visible focus, one `h1` per page. Full list in `CLAUDE.md`.
- Language and theme follow the browser on a first visit; a saved choice (`lang` cookie, `localStorage` `theme`) wins. See `CLAUDE.md` and the tests before changing `middleware.ts` or `lib/theme-script.ts`.
- New or replaced images: max 1600 px wide, PT and EN alt text, then `npm run blur`.
- Leave the Vercel projects `new-portfolio` and `new-portfolio-16cx` (the old site) alone.
- Everything committed is in English (docs, comments, commits, PR text); visitor-facing site copy stays as it is in PT and EN.
- Code is MIT; site copy, images, logos and résumés are © Ryan Costa, all rights reserved (`LICENSE`, `NOTICE.md`).

## Workflow

1. Read `CLAUDE.md`, `.claude/MEMORY.md` (where the last session stopped) and `docs/STATUS.md`. Talk to the owner in Portuguese.
2. One branch and one PR per task, stacked: the first from `main`, each next one on the previous open PR's branch, with the stack position and merge order at the top of the description. Right after a PR merges, switch the next one's base to `main`.
3. Never push to `main` and never merge; the owner merges. Ask for a merge only with green CI and no conflict.
4. Orchestrate: one implementer subagent per task in its own git worktree, then a separate reviewer subagent (at most two at a time); check the result yourself.
5. At the end of each step, update `.claude/MEMORY.md` (and `docs/STATUS.md` when what is live changes) in the same PR, then compact the session.
6. Visual changes: check with `next build` + `next start` at 1440, 390 and 320 px, light and dark themes.

## Definition of done

CI is green on the PR (`npm ci`, `npm test`, `npm run lint`, `npm run build`, `npm run check:site`) and it has no conflict with its base, plus the link sweep from `CLAUDE.md` for changes that touch pages (every page 200, one `h1`, images with `alt`, PDFs 200).
