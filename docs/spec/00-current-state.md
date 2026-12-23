# Current state (adoption)

Map of the portfolio when it adopted Trama (2026-12-18), without changing app code, as Trama's adoption mode requires. The day-to-day status stays in `docs/ESTADO.md`.

## Stack

Next.js 15 (App Router, static generation) on Vercel, TypeScript, texts in `content/`.

## Check

`npm run lint && npm run build`

## Tests

Build and CI in `.github/workflows/`; there are no unit tests.

## Sources of truth

- `CLAUDE.md`: design rules (V1 Editorial, light) and facts confirmed by the owner
- Plan: the "Próximo passo" section of `docs/ESTADO.md`.

## Project skills and hooks

None.

## Known gaps

None open at adoption: PR #2 fixed the resume links. The day-to-day status lives in `docs/ESTADO.md`.
