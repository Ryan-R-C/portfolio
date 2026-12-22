# Ryan Costa — portfolio

Personal site of Ryan Costa, Senior Full Stack AI Engineer. Next.js (App Router) with static pages per language and per project, hosted on Vercel.

Visual direction: **V1 Editorial light** — off-white, near-black ink, one accent blue, Geist + Geist Mono, automatic dark mode.

## Status

Live at **https://ryancosta.vercel.app** (Vercel project `ryancosta`). The `main` branch is production: every merge into it deploys automatically. Current state and next steps: [`docs/STATUS.md`](docs/STATUS.md).

## Stack

- Next.js 15 (App Router, static generation), React 19, TypeScript
- Global CSS with design tokens (`app/globals.css`), no CSS framework
- Geist and Geist Mono fonts (`geist` package)
- `sharp` (dev) to generate blur previews; Python + PyMuPDF for the résumé PDFs

## Running

Requires Node 22 (the version CI uses).

```bash
npm ci
```

```bash
npm run dev
```

```bash
npm run build
```

`NEXT_PUBLIC_SITE_URL` sets the domain used in `canonical`, `hreflang`, the sitemap and Open Graph; without it, the default is `https://ryancosta.vercel.app`.

## Checks

```bash
npm run lint    # tsc --noEmit
npm run build
```

CI (`.github/workflows/ci.yml`) runs `npm ci`, `npm run lint` and `npm run build` on every pull request and on every push to `main`. There is no separate test suite.

## Project layout

| Path | What it is |
| --- | --- |
| `content/pt.ts`, `content/en.ts` | All site copy, one file per language |
| `content/projects/<slug>.ts` | One file per project (PT and EN), order in `content/projects/index.ts` |
| `app/[lang]/page.tsx` | Main page: hero, numbers, highlight, projects, about, stack, contact |
| `app/[lang]/[section]/[slug]/page.tsx` | Project page (`/pt/projetos/<slug>`, `/en/projects/<slug>`) |
| `app/globals.css` | Color tokens (light/dark), typography, grid and components |
| `middleware.ts` | `/` and paths without a language → `/pt` or `/en` (`lang` cookie or `Accept-Language`) |
| `components/` | Header with mobile menu, theme, language, cards, timeline, flow diagram |
| `public/` | Photo, project covers and screenshots, résumé PDFs |
| `scripts/` | Blur preview generator and résumé PDF editor |

Text in `[brackets]` is a gap to fill: it is shown with a dashed underline so it does not go unnoticed. Just replace the text in the content file.

The Admissão Digital client is confidential: the site says only "a Stefanini client company".

## Known gaps

- [ ] Photo: `public/ryan-costa.png` is 434 × 542 px and still shows a microphone and a cup; the brief asks for a tighter crop on the face and higher resolution.

## Résumés

`public/Ryan-Costa-Curriculo.pdf` and `public/Ryan-Costa-Resume.pdf` come from the PDF exported from Google Docs via `scripts/cv-edit.py`, which removes the phone number and aligns the header, team and education with the site. It requires `pip install pymupdf` and the Caladea and Liberation Sans fonts, which the script looks for at fixed Linux paths (`/usr/share/fonts/truetype/crosextra/` and `/usr/share/fonts/truetype/liberation/`; on Debian/Ubuntu, the `fonts-crosextra-caladea` and `fonts-liberation` packages). On another machine, adjust the paths at the top of the script.

## Performance

- Images served by `next/image` in **WebP** only. AVIF is ~40% smaller, but takes 0.7–0.9 s to encode each image on an empty cache (which happens on every deploy), versus ~0.1 s for WebP.
- Blurred previews (`placeholder="blur"`) on covers, galleries and the photo, generated into `content/blur.json`. **After adding or replacing an image in `public/`, run:**

```bash
npm run blur
```

- Gallery images use `fetchPriority="low"`, so the cover arrives first (visible with HTTP/2, as on Vercel).
- CSS inlined in the HTML (`experimental.inlineCss`): removes the render-blocking request. On real 4G (Lighthouse, `devtools` throttling, median of 3), first paint dropped from ~1.6 s to ~0.9 s on the home page and project pages.
- Hero photo (LCP on mobile) with `priority` and `fetchPriority="high"`.
- `app/[lang]/[section]/[slug]/loading.tsx` shows the project page skeleton right on click when the page has not been prefetched yet.

## SEO

- `title`, `description`, `canonical` and `hreflang` (pt-BR, en, x-default) on every page; sitemap with language alternates; `robots.txt`.
- Complete Open Graph and Twitter tags (site_name, locale, locale:alternate), a 1200 × 630 image per page with alt text in the page's language.
- JSON-LD `Person` on the home page. Favicon, icon and apple-touch-icon in `app/` (RC monogram, Geist).
- Lighthouse (mobile, simulated): SEO 100, accessibility 100, best practices 100, performance 93–97.

## Accessibility and quality

- AA contrast across the palette; visible focus (2 px `accent` ring) on every interactive element.
- "Skip to content" link, one `h1` per page, correct `lang` per language.
- Mobile menu with focus trap, Esc to close and focus return.
- Theme applied before first paint (no flash); respects `prefers-reduced-motion`.
- No horizontal scroll from 320 to 1920 px.

## Docs

- [`CLAUDE.md`](CLAUDE.md) — full project rules and confirmed facts (for people and agents)
- [`AGENTS.md`](AGENTS.md) — short guide for coding agents
- [`docs/STATUS.md`](docs/STATUS.md) — what is live, open work, next step

## License

The **source code** is licensed under the [MIT License](LICENSE), Copyright (c) 2026 Ryan Costa. That covers `app/` (except the icon files below), `components/`, `lib/`, `scripts/`, `middleware.ts`, the config and CI files, `content/types.ts`, the code in `content/index.ts` and `content/projects/index.ts`, and the developer docs.

The site's **content is not covered by the MIT License**. It is © Ryan Costa, all rights reserved:

- written content — site copy, case studies and project descriptions in `content/pt.ts`, `content/en.ts` and `content/projects/*.ts`;
- résumés — `public/Ryan-Costa-Curriculo.pdf`, `public/Ryan-Costa-Resume.pdf`;
- images, photos and logos — `public/ryan-costa.png`, everything in `public/projects/`, the RC monogram (`app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`) and `content/blur.json`;
- personal information about Ryan Costa (name, likeness, career history, contact details) wherever it appears.

If you reuse the code, replace that content with your own.

Third-party material keeps its own license: Geist and Geist Mono (SIL Open Font License 1.1, © Vercel with basement.studio), the GitHub glyph in `components/Icons.tsx` (from Feather Icons, MIT, © Cole Bemis), the Caladea and Liberation Sans subsets embedded in the résumé PDFs (SIL OFL 1.1), and the npm dependencies. Product names and logos are trademarks of their owners. Details in [`NOTICE.md`](NOTICE.md).
