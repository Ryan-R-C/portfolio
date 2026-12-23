# Portfolio status

Updated 2026-12-22. At most 30 lines; rules and confirmed facts live in `CLAUDE.md`.

## Live

- `main` is production: every merge deploys by itself to ryancosta.vercel.app.
- The whole site entered `main` through PR #1 (2026-12-04).
- The résumé links pointed to PDFs that did not exist in `public/`; PR #2 added the PDFs (without the phone number) and is merged into `main`, so the links work.
- PR #5 (2026-12-22): seven new projects (Ipsis, Trama, Extrator de Documentos, Bit a Bit, Gradus, AI Vision Pan/Tilt and Avaliação de Gamificação), each with a cover. Their "O que aprendi" section is in brackets until Ryan writes it.

Open PRs change with every merge: check GitHub before you start.

## Next step

1. The GitHub default branch is still `claude/zen-ramanujan-x0tq40` (behind `main`); the owner may switch it to `main` so the repository page shows the current README.
2. The gaps that depend on Ryan: a higher-resolution photo with a tighter crop, the Ensino and Evóikio covers that break the pattern, and the main page on mobile at 11 screens (target: 10), which grows with the seven new cards.

## Rules for any session

- Nothing goes into `main` without a PR and green CI.
- Never write Ryan's phone number in code, commits, text or PDFs.

## Trama

- Adopted on 2026-12-18 (PR #4, `trama-agent` plugin). Once the tag `trama-agent-v0.1.0` exists in trama, the owner approves the spec with `/trama-agent:approve spec docs/spec/02-rules.md`.
