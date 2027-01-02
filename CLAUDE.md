# CLAUDE.md — Ryan Costa's portfolio

Project rules for future sessions. Read it, then `.claude/MEMORY.md` (where the last session stopped), before touching the code or the content.

This file is the full set of rules. `AGENTS.md` is a short summary of it for any coding agent: **when you change a rule here, update `AGENTS.md` in the same commit.**

## What it is

Ryan Costa's personal site, **Senior Full Stack AI Engineer** ("Engenheiro de IA Full Stack Sênior"; the formal title at Stefanini, "Desenvolvedor Full Stack Sênior", appears only in the career history). Audience: recruiters in Brazil and remote roles. Bilingual PT/EN.

- Repository: `Ryan-R-C/portfolio`. PR #1 (the whole site) was merged into `main` on 2026-12-04. **`main` is the production branch: every push/merge to it deploys by itself to ryancosta.vercel.app.** New work enters through PRs, stacked as "Sessions and agents" describes; the first branch of a stack is cut from `main`. The GitHub default branch is `main`.
- Reference design (canvas on claude.ai): https://claude.ai/artifact/6A5gZWagrsayEyxVioW9b7 — desktop, mobile, dark hero, component and project page artboards. The code is the source of truth; the canvas was kept in sync with the texts, but still has covers drawn in CSS.
- Production: **https://ryancosta.vercel.app** (Vercel project `ryancosta`, team ryanrcs-projects; also answers at ryanrc.vercel.app and ryan-costa.vercel.app). `NEXT_PUBLIC_SITE_URL` is set in production. The `new-portfolio` and `new-portfolio-16cx` projects are the old site — do not touch them.
- The approved briefing ("Contexto para o novo design", 2026-11-29) prevails over the audit of the old site.

## Stack and structure

Next.js 15 (App Router, static generation) on Vercel, TypeScript, global CSS with tokens (`app/globals.css`), `geist` fonts.

| Path | Role |
| --- | --- |
| `content/pt.ts`, `content/en.ts` | All texts, one file per language (types in `content/types.ts`) |
| `content/projects/<slug>.ts` | One file per project (PT+EN); order in `content/projects/index.ts` |
| `app/[lang]/page.tsx` | Main page |
| `app/[lang]/[section]/[slug]/page.tsx` | Project page (`/pt/projetos/<slug>`, `/en/projects/<slug>`) + `loading.tsx` (skeleton) |
| `middleware.ts` | `/` → `/pt` or `/en` (`lang` cookie, otherwise `Accept-Language`) |
| `lib/og.tsx` + `opengraph-image.tsx` | 1200×630 sharing images (photo on the home page, cover on the project page) |
| `content/blur.json` | Blurred image previews (generated; see below) |

Slugs: `admissao-digital` (case study, featured), `ipsis`, `trama`, `extrator-de-documentos`, `bit-a-bit`, `gradus`, `ai-vision-pan-tilt`, `avaliacao-de-gamificacao`, `evoikio`, `ensino-de-computacao`, `game-de-plataforma`, `vue-time-tracker`, `react-native-news`, `barbearia-do-parra`.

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

`npm test` runs the unit tests (`tests/*.test.ts`, Node's test runner). `npm run blur` regenerates `content/blur.json`; **run it whenever you add or replace an image in `public/`**. `npm run lint` runs `tsc --noEmit`.

CI (`.github/workflows/ci.yml`) runs `npm ci`, `npm test`, `npm run lint`, `npm run build` and `npm run check:site` (a scan of the built pages) on every PR and every push to `main`. Do not merge with it red.

## Where we are

Today's state (what is live, open PRs and next step) lives in `docs/STATUS.md`, up to 30 lines. Read it before any task and update it in the same PR that changes the state. This file keeps rules and confirmed facts, not a diary.

## Design rules (V1 Editorial, light)

- Tokens as CSS variables in `:root` and `[data-theme='dark']`, with a `prefers-color-scheme` fallback. Theme applied before the first paint by the inline script in `lib/theme-script.ts` (rendered by `components/ThemeScript.tsx`).
- The site opens in the browser's language and theme, and a manual choice wins. Language: `middleware.ts` sends `/` and paths without a language to `/pt` or `/en` — the `lang` cookie (set by the language switcher) first, otherwise `Accept-Language` (any `pt*` → `pt`, anything else or none, like search bots, → `en`); a link with an explicit language is never redirected. Theme: `localStorage` `theme` (set by the theme toggle) first, otherwise `prefers-color-scheme`, followed live while nothing is saved. Tests: `tests/middleware.test.ts`, `tests/theme-script.test.ts`.
- Geist (body/headings) + Geist Mono (labels, dates, tags, numbers). A single blue (`--accent`) per block.
- Buttons 44 px, 8 px corners; cards 12 px corners, no shadow; mono chips 12 px with 6 px corners.
- A section opens with "NN — Nome" in mono, a large heading and a thin rule. Space between sections 128 px (72 px on mobile).
- Motion: only an entrance on scroll (8 px, 200 ms, once) and a 150 ms hover. **No continuous animation**, no parallax; respect `prefers-reduced-motion`.
- Mobile (≤ 760 px): project cards are compact — a 96 px cover thumbnail (80 px at ≤ 360 px) beside the label, title and a two-line summary; no stack chips and no "View project" line (the whole card is the link; the stack stays on the project page). With 13 projects and the two-line section title ("Projetos pessoais, estudos, TCC e freelance") the main page is 8,436 px (PT) / 8,415 px (EN) at 390 × 844, just inside the brief's 10 screens (≤ 8,440 px); each new project adds ~125 px, so the next one needs another trim (the mobile grid gap is already down to 8 px). A card without a cover image would show the CSS mock squeezed into the thumbnail: give every card project a `coverImage`.
- Accessibility: visible focus (2 px accent ring), one `h1` per page, a "Pular para o conteúdo" (skip to content) link, mobile menu with trapped focus and Esc.
- No quotes, no "Getting Personal" column, no portfolio filters, no project modal, no flags in the language switcher, no AngularJS/jQuery/Heroku/WordPress.

## Content: facts confirmed by Ryan

- Numbers strip: **5+ years · 7 people (devs, support and QA) · +50%**. The "500+/month" was removed from the strip on request; it stays in the Admissão Digital highlight.
- Current team: 5 mid-level devs, 1 support, 1 QA (with a PO and a Tech Lead). Ryan followed the 5 from junior to mid-level.
- Dates: Stefanini Aug 2025 – present; Facilita Jurídico Aug 2024 – Aug 2025; 42 Dias / Symtropy Nov 2021 – Aug 2024; freelancer Apr 2021; "Hello World" Jul 2019.
- Education: **does not appear on the site** (removed from the career history at Ryan's request). Do not add it back. On the resume: Software Engineering, UNINTER, 2022–2027 (in progress).
- Availability (hero and contact blocks, same text): "Aberto a vagas no Brasil e no exterior" · "Brasil (UTC−3) · remoto" / "Open to roles in Brazil and internationally" · "Brazil (UTC−3) · remote".
- TypeScript: since 2020 (same date as JavaScript).
- Python: first language (2019), still used when it is the right tool; a card in "Principais" (3 × 2 grid).
- **Admissão Digital — confidential client.** The site says only "empresa cliente da Stefanini" (a Stefanini client company). Never name the client in code, commits, PRs or public text. Stack: n8n, WhatsApp, OCR, OpenAI TTS (audio flow for people who cannot read), generative AI.
- Admission flow: keep the basic version (5 steps, without detailing each step).
- AI agents (+50%): Codex and Claude Code, Markdown documentation per layer; simple tasks from 3 days to 1.5.
- Project links point to the **source code** (GitHub); Evóikio points to Figma. Ensino de Computação has two repositories (front end and back end).
- Do not invent numbers, companies or results. Text in `[brackets]` is a gap and shows dashed.

## Images

- In `public/projects/<slug>/` (`cover.png` 16:10 + gallery screens) and `public/ryan-costa.png` (4:5 photo, 434×542).
- The covers of the seven projects added on 22/12/2026 (Ipsis to Avaliação de Gamificação) use the same browser frame as the other covers (background #ECEAE4, 1200 × 780 window at x 200, y 110). They come from a script outside this repository, built from real screens, outputs and diagrams of each project.
- When you receive images: maximum width 1600 px, save without an alpha channel if it is fully opaque, alt text in PT and EN (descriptive; on the cards the cover is decorative, `alt=""`), check both themes, then `npm run blur`.
- `originais/` folders from the zips you receive are reference only: they do not go into the repository.
- Barbearia do Parra: `screen.png` is a screenshot of the published site (ryan-r-c.github.io/Barbershop-Client) at 1280 × 800 × 1.25; the cover reuses the browser frame of the previous cover (screen at x 201–1398, y 141–889). The session's "portfolio" environment allows ryan-r-c.github.io and i.ibb.co to retake the screenshot.
- After replacing an image under the same name, delete `.next/cache/images` before checking locally: the Next optimizer serves the old version from the cache.
- CSS inlined in the HTML (`experimental.inlineCss` in `next.config.ts`): ~0.7 s less to first paint on 4G. Do not remove it without measuring.
- A project's `stack` accepts `{ pt, en }` for items that need translation (e.g. generative AI); render with `stackOf(project, locale)`.
- `next/image` only in WebP (AVIF cost 0.7–0.9 s of cold encoding per image). Gallery with `fetchPriority="low"`; 3 columns when the total is a multiple of 3, otherwise 2.

## Known pending items

- Photo: only 434 px wide and still shows a microphone and a glass (the brief asks for a tighter crop and more resolution).
- The Ensino (blue background) and Evóikio (navy) covers break the pattern of the others (neutral background, centered screen).
- Resumes: `public/Ryan-Costa-Curriculo.pdf` and `public/Ryan-Costa-Resume.pdf` (7 pages) are generated by `scripts/cv-edit.py` from the PDF exported from Google Docs: **without the phone number** (at Ryan's request; never write the number in code, commits or text), a link to ryancosta.vercel.app, the title "Engenheiro de IA Full Stack Sênior" / "Senior Full Stack AI Engineer", the team "5 devs plenos (que ele acompanhou de júnior a pleno), 1 suporte e 1 QA" and education 2022–2027. Ryan's Google Doc still has the old text; for a new version, run the script again (steps that already come corrected fail on purpose — remove the step).

## Workflow

- Check visual changes with `next build` + `next start` and Playwright screenshots at 1440 and 390 px (also 320 px for horizontal scrolling), light and dark themes.
- Language: this file, new docs, commit messages (Conventional Commits, e.g. `docs: …`, `fix: …`) and PR titles and bodies are in English. The site text stays in both languages (`content/pt.ts` and `content/en.ts`), and docs that already exist in Portuguese stay that way until someone translates them on purpose.
- Commits carry the environment's attribution lines; push to the work branch and open a PR (see "Sessions and agents" for stacking). A manual Vercel deploy (`create_deployment` with `target: production` from the branch) only in an emergency — the normal path is the merge into `main`.
- Before calling something done: `npx tsc --noEmit`, `npm run build` and the link sweep (every page 200, one `h1`, images with `alt`, PDFs 200).
- Licensing: code is MIT; the site's written content, images, photos, logos and résumés are © Ryan Costa, all rights reserved (see `LICENSE`, `NOTICE.md` and the README). Keep that split when adding files.

## Sessions and agents

How every session works here (the owner's plan of 2026-12-31). Talk to the owner in Portuguese; code, docs, commits and PRs stay in English.

- **Memory:** `.claude/MEMORY.md` (plain text, committed: a cloud session loses whatever is not in the repository). It holds the current step of the plan, the next step, the open PRs with their merge order, the owner's decisions and the ones still pending. Read it at the start of every session; update it at the end of every step, in the same PR. `docs/STATUS.md` stays the public summary of what is live.
- **Stacked PRs:** one branch and one PR per task. The first branches from `main`; each next one branches from the previous still-open PR and targets its branch. Every PR description starts with its place in the stack and the merge order. Never merge, and ask for a merge only with green CI and no conflict with the base. Head branches are not deleted automatically, so right after a PR merges, switch the next one's base to `main` (and recheck CI and conflicts); a PR left on an old base merges there and needs a rescue PR.
- **Swarm:** the session is the orchestrator: it plans, delegates and reviews. Each task goes to an implementer subagent in its own git worktree (the Agent tool with `isolation: "worktree"`; one worktree and one branch per task, stacked as above), then a separate reviewer subagent reads the diff before the PR is presented. At most two subagents at a time. The orchestrator checks the result itself (tests, build, screenshots) and does not take a subagent's report as proof.
- **Compaction:** when a step ends (PR open, CI green, `.claude/MEMORY.md` updated), compact the session (`/compact` with a summary focused on the next step) before starting the next one.

## Trama (trama-agent plugin)

This repository adopted Trama in `ADOPTION` mode (`.trama/config.toml`). With the `trama-agent` plugin, the entry skill `using-trama` runs at the start of each session, reads the state and calls the skill for the current step.

- **Install:** when you trust the folder, Claude Code offers the plugin declared in `.claude/settings.json`. By hand: `/plugin marketplace add Ryan-R-C/trama#trama-agent-v0.1.0` (the same ref as `.claude/settings.json`; Claude Code refuses another one) and `/plugin install trama-agent@trama`. The skills call `uv run trama`, so the CLI must be on the PATH: `uv tool install "git+https://github.com/Ryan-R-C/trama@trama-agent-v0.1.0#subdirectory=tools/trama"`, the same version as the plugin. It only works once the tag `trama-agent-v0.1.0`, which pins the plugin version, exists in the trama repository.
- **Gates:** only the owner types `/trama-agent:approve spec docs/spec/02-rules.md` and `/trama-agent:approve plan <plan>`. No session runs `trama approve` or edits `.trama/approvals/`.
- **Sources:** rules in `CLAUDE.md`, indexed with its hash in `docs/spec/02-rules.md`. Plan: the "Next step" section of `docs/STATUS.md`. Changed a rule? Update its hash in the same commit; that reopens the spec gate.
- **Plan:** when Trama calls `trama-agent:plan`, turn only the next piece of the project plan into tasks in `docs/plans/`. Do not replan the project.
- **Implement:** a task, or a card in Approved or In Progress, is implemented as "Workflow" and "Sessions and agents" above say: one branch per task, stacked PR without merge, CI green. A new fact about the owner only with his confirmation, and never the phone number. Do not use `trama-agent:implement`, which generates Python skeletons in the Trama scaffold format.
- **Architecture:** ADR `docs/adr/0001` points to the decisions that already exist; do not call `trama-agent:architecture` to redesign.
- **Without the CLI:** if `uv run trama` fails (CLI not installed), follow this `CLAUDE.md` as before and tell the owner. Never treat a gate as approved.
- **Review:** `npm run lint && npm run build` and the PR's CI; then `trama-agent:review <ID>` writes `docs/reviews/<ID>.md`.

## Branch names

- Name every branch in English, as `<type>/<short-description>` in lowercase kebab-case: `feat/spec-index`, `fix/lost-queue-reservation`, `docs/rule-traceability`.
- Types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `ci`, `style`, and `swarm` for parallel swarm tasks.
- A stage or roadmap task goes in the description, after the type: `feat/stage-04-presidio-anonymizer`, `feat/t-11-trama-plan`.
- No Portuguese words, no generated names such as `claude/modest-shannon-m98ybh`, and no bare numbers such as `pr-8`. If a tool creates a branch with such a name, rename it before the first push (`git branch -m <new-name>`).
