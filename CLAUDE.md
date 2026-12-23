# CLAUDE.md — Ryan Costa's portfolio

Project memory for future sessions. Read it before touching the code or the content.

This file is the full set of rules. `AGENTS.md` is a short summary of it for any coding agent: **when you change a rule here, update `AGENTS.md` in the same commit.**

## What it is

Personal site of Ryan Costa, **Senior Full Stack AI Engineer** (the formal title at Stefanini, "Senior Full Stack Developer", appears only in the career timeline). Audience: recruiters in Brazil and remote roles. Bilingual PT/EN.

- Repository: `Ryan-R-C/portfolio`. PR #1 (the whole site) was merged into `main` on 2026-12-04. **`main` is the production branch: every push/merge to it deploys by itself to ryancosta.vercel.app.** New work goes on its own branch, cut from `main`, and enters through a new PR to `main`. (The GitHub default branch is still `claude/zen-ramanujan-x0tq40`, an old work branch that is behind `main`; always branch from and target `main`.)
- Reference design (canvas on claude.ai): https://claude.ai/artifact/6A5gZWagrsayEyxVioW9b7 — desktop, mobile, dark hero, components and project-page artboards. The code is the source of truth; the canvas was kept in sync with the copy, but it still has CSS-drawn covers.
- Production: **https://ryancosta.vercel.app** (Vercel project `ryancosta`, team ryanrcs-projects; also answers at ryanrc.vercel.app and ryan-costa.vercel.app). `NEXT_PUBLIC_SITE_URL` is set in production. The `new-portfolio` and `new-portfolio-16cx` projects are the old site — do not touch them.
- The approved brief ("Contexto para o novo design", 2026-11-29) takes precedence over the audit of the old site.

## Stack and layout

Next.js 15 (App Router, static generation) on Vercel, TypeScript, global CSS with tokens (`app/globals.css`), `geist` fonts.

| Path | Role |
| --- | --- |
| `content/pt.ts`, `content/en.ts` | All site copy, one file per language (types in `content/types.ts`) |
| `content/projects/<slug>.ts` | One file per project (PT+EN); order in `content/projects/index.ts` |
| `app/[lang]/page.tsx` | Main page |
| `app/[lang]/[section]/[slug]/page.tsx` | Project page (`/pt/projetos/<slug>`, `/en/projects/<slug>`) + `loading.tsx` (skeleton) |
| `middleware.ts` | `/` → `/pt` or `/en` (`lang` cookie, otherwise `Accept-Language`) |
| `lib/og.tsx` + `opengraph-image.tsx` | 1200×630 share images (photo on the home page, cover on project pages) |
| `content/blur.json` | Blurred image previews (generated; see below) |

Slugs: `admissao-digital` (case study, featured), `evoikio`, `ensino-de-computacao`, `game-de-plataforma`, `vue-time-tracker`, `react-native-news`, `barbearia-do-parra`.

## Commands

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run blur
```

`npm run blur` regenerates `content/blur.json`; **run it every time you add or replace an image in `public/`**. `npm run lint` runs `tsc --noEmit`.

CI (`.github/workflows/ci.yml`) runs `npm ci`, `npm run lint` and `npm run build` on every PR and on every push to `main`. Do not merge while it is red.

## Where we are

Today's state (what is live, open PRs and next step) lives in `docs/STATUS.md`, at most 30 lines. Read it before any task and update it in the same PR that changes the state. This file keeps rules and confirmed facts, not a diary.

## Design rules (V1 Editorial light)

- Tokens as CSS variables in `:root` and `[data-theme='dark']`, with a `prefers-color-scheme` fallback. Theme applied before first paint (`components/ThemeScript.tsx`).
- Geist (body/headings) + Geist Mono (labels, dates, tags, numbers). A single blue (`--accent`) per block.
- Buttons 44 px, 8 px corners; cards 12 px corners, no shadow; mono chips 12 px with 6 px corners.
- A section opens with "NN — Name" in mono, a large heading and a thin rule. Space between sections 128 px (72 px on mobile).
- Motion: only reveal on scroll (8 px, 200 ms, once) and 150 ms hover. **No continuous animation**, no parallax; respect `prefers-reduced-motion`.
- Accessibility: visible focus (2 px accent ring), one `h1` per page, "Skip to content" link, mobile menu with focus trap and Esc.
- No quotes/testimonials, no "Getting Personal" column, no portfolio filters, no project modal, no flags in the language switcher, no AngularJS/jQuery/Heroku/WordPress.

## Content: facts confirmed by Ryan

- Numbers strip: **5+ years · 7 people (devs, support and QA) · +50%**. The "500+/month" was removed from the strip on request; it stays in the Admissão Digital highlight.
- Current team: 5 mid-level devs, 1 support, 1 QA (with a PO and a Tech Lead). Ryan followed the 5 from junior to mid-level.
- Dates: Stefanini Aug 2025 – present; Facilita Jurídico Aug 2024 – Aug 2025; 42 Dias / Symtropy Nov 2021 – Aug 2024; freelancer Apr 2021; "Hello World" Jul 2019.
- Education: **does not appear on the site** (removed from the timeline at Ryan's request). Do not add it back. On the résumé: Software Engineering, UNINTER, 2022–2027 (in progress).
- Availability (hero and contact blocks, same text): "Aberto a vagas no Brasil e no exterior" · "Brasil (UTC−3) · remoto" / "Open to roles in Brazil and internationally" · "Brazil (UTC−3) · remote".
- TypeScript: since 2020 (same date as JavaScript).
- Python: first language (2019), still used when it is the right tool; card in "Principais" (3 × 2 grid).
- **Admissão Digital — confidential client.** The site says only "empresa cliente da Stefanini" ("a Stefanini client company"). Never name the client in code, commits, PRs or public text. Stack: n8n, WhatsApp, OCR, OpenAI TTS (audio flow for people who cannot read), generative AI.
- Admission flow: keep the basic version (5 steps, without detailing each step).
- AI agents (+50%): Codex and Claude Code, Markdown documentation per layer; simple tasks went from 3 to 1.5 days.
- Project links point to the **source code** (GitHub); Evóikio points to Figma. Ensino de Computação has two repositories (front end and back end).
- Do not invent numbers, companies or results. Text in `[brackets]` is a gap and is shown with a dashed underline.

## Images

- In `public/projects/<slug>/` (`cover.png` 16:10 + gallery screens) and `public/ryan-costa.png` (4:5 photo, 434×542).
- When receiving images: max width 1600 px, save without an alpha channel if fully opaque, alt text in PT and EN (descriptive; on cards the cover is decorative, `alt=""`), check both themes, then `npm run blur`.
- `originais/` folders from uploaded zips are reference only: they do not go into the repository.
- Barbearia do Parra: `screen.png` is a screenshot of the published site (ryan-r-c.github.io/Barbershop-Client) at 1280 × 800 × 1.25; the cover reuses the browser frame from the previous cover (screen at x 201–1398, y 141–889). The session's "portfolio" environment allows ryan-r-c.github.io and i.ibb.co to retake the screenshot.
- After replacing an image under the same name, delete `.next/cache/images` before checking locally: the Next optimizer serves the old version from cache.
- CSS inlined in the HTML (`experimental.inlineCss` in `next.config.ts`): ~0.7 s faster first paint on 4G. Do not remove without measuring.
- A project's `stack` accepts `{ pt, en }` for items that need translation (e.g. generative AI); render with `stackOf(project, locale)`.
- `next/image` in WebP only (AVIF cost 0.7–0.9 s of cold encoding per image). Gallery with `fetchPriority="low"`; 3 columns when the total is a multiple of 3, otherwise 2.

## Known gaps

- Photo: only 434 px wide and still shows a microphone and a cup (the brief asks for a tighter crop and higher resolution).
- The Ensino (blue background) and Evóikio (navy) covers break the pattern of the others (neutral background, centered screen).
- Résumés: `public/Ryan-Costa-Curriculo.pdf` and `public/Ryan-Costa-Resume.pdf` (7 pages) are generated by `scripts/cv-edit.py` from the PDF exported from Google Docs: **without the phone number** (at Ryan's request; never write the number in code, commits or text), link to ryancosta.vercel.app, title "Engenheiro de IA Full Stack Sênior" / "Senior Full Stack AI Engineer", team "5 devs plenos (que ele acompanhou de júnior a pleno), 1 suporte e 1 QA" and education 2022–2027. Ryan's Google Doc still has the old text; for a new version, run the script again (steps that already come fixed fail on purpose — remove that step).
- Main page on mobile: 9,472 px at 390 × 844 = 11.2 screens (brief target: 10, i.e. ≤ 8,440 px). Largest blocks: projects 4,478 px (6 cards of ~450 px), stack 1,982 px, highlight 1,371 px. Fine-tuning saves ~600 px; reaching 10 requires changing a pattern on mobile (e.g. project cards as a horizontal carousel or a compact version) — Ryan's decision.

## Workflow

- Verify visual changes with `next build` + `next start` and Playwright screenshots at 1440 and 390 px (also 320 px for horizontal scroll), light and dark themes.
- Commits, PR titles and bodies, and new docs in English (Conventional Commits, e.g. `docs: …`, `fix: …`); the site text stays in both languages (`content/pt.ts` and `content/en.ts`). Commits carry the environment's attribution lines; push to the task's branch and open a PR to `main` (only when Ryan asks). Manual Vercel deploy (`create_deployment` with `target: production` from the branch) only in an emergency — the normal path is the merge into `main`.
- Before declaring something done: `npx tsc --noEmit`, `npm run build` and the link sweep (every page 200, one `h1`, images with `alt`, PDFs 200).
- Licensing: code is MIT; the site's written content, images, photos, logos and résumés are © Ryan Costa, all rights reserved (see `LICENSE`, `NOTICE.md` and the README). Keep that split when adding files.
