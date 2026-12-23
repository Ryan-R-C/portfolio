# Portfolio status

Updated 2026-12-23. At most 30 lines; rules and confirmed facts live in `CLAUDE.md`.

## Live

- `main` is production: every merge deploys by itself to ryancosta.vercel.app.
- The whole site entered `main` through PR #1 (2026-12-04).
- The résumé links pointed to PDFs that did not exist in `public/`; PR #2 added the PDFs (without the phone number) and is merged into `main`, so the links work.
- PR #5 (2026-12-22): seven new projects (Ipsis, Trama, Extrator de Documentos, Bit a Bit, Gradus, AI Vision Pan/Tilt and Avaliação de Gamificação), each with a cover. Their "O que aprendi" section is in brackets until Ryan writes it.
- The GitHub default branch is `main` (switched on 2026-12-23).
- Compact project cards on mobile bring the main page to 10 screens at 390 × 844 (PT 8,429 px, EN 8,439 px; target ≤ 8,440). With 13 full cards it measured 13,146 px, 15.6 screens.

Open PRs change with every merge: check GitHub before you start.

## Next step

1. Section title "Estudos, TCC e freelance" / "Studies, thesis and freelance", which no longer covers the personal projects (a small PR after the mobile cards).
2. The gaps that depend on Ryan: the "O que aprendi" text of the seven new projects, the 404 page text, a higher-resolution photo with a tighter crop and the Ensino and Evóikio covers that break the pattern.

## Rules for any session

- Nothing goes into `main` without a PR and green CI.
- Never write Ryan's phone number in code, commits, text or PDFs.

## Trama

- Adopted on 2026-12-18 (PR #4, `trama-agent` plugin). Once the tag `trama-agent-v0.1.0` exists in trama, the owner approves the spec with `/trama-agent:approve spec docs/spec/02-rules.md`.
