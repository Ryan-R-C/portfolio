# Portfolio status

Updated 2026-12-31 from GitHub. At most 30 lines; rules and confirmed facts live in `CLAUDE.md`.

## Live

- `main` is production: every merge deploys by itself to ryancosta.vercel.app.
- The whole site entered `main` through PR #1 (2026-12-04).
- The résumé links pointed to PDFs that did not exist in `public/`; PR #2 added the PDFs (without the phone number) and is merged into `main`, so the links work.
- PR #5 (2026-12-22): seven new projects (Ipsis, Trama, Extrator de Documentos, Bit a Bit, Gradus, AI Vision Pan/Tilt and Avaliação de Gamificação), each with a cover. Their texts were rewritten in the version Ryan approved on 2026-12-30: Context, What I did, Results (Ipsis) and a closing "Decisões técnicas" / "Technical decisions" section in place of the bracketed "O que aprendi".
- Galleries (PR #28, in `main` through #29 on 2026-12-30): Trama, Gradus, Bit a Bit, Extrator, AI Vision and Avaliação de Gamificação get two images each, diagrams drawn from each repository's code, with English text (Bit a Bit: light-theme golden screens). Bit a Bit's cover is now four real dark-mode screens in the browser frame, and the other six new projects use their English covers (dark window on the beige page). The generator lives outside this repository, like the covers'.
- Compact project cards on mobile (#20, 2026-12-23; 13 full cards had measured 15.6 screens) and the section title "Projetos pessoais, estudos, TCC e freelance" / "Personal projects, studies, thesis and freelance" (#22, 2026-12-24) keep the main page at 10 screens at 390 × 844: PT 8,436 px, EN 8,415 px (target ≤ 8,440).
- On 2026-12-30: browser language and theme with tests (#32; Ryan kept `en`, not `en-US`, for the English `lang`/`hreflang`), footer year from the build date (#33), browser bar color that follows the page theme (#34; #33 and #34 reached `main` through #35) and the detailed Extrator cover (#31).

Also merged on 2026-12-23: unit tests, SEO and security-header fixes (#8, #9, #11 to #18 through #19) and the English README and agent docs (#6, #7, #10). On 2026-12-24: #21 and #23 (this file), #22 and #24 (JSON-LD that describes each project and the owner, and a home meta description that matches the hero; it reached `main` through #25). CI on `main` green; with the final project texts the main page is still PT 8,436 px, EN 8,415 px on mobile. The GitHub default branch is `main` (2026-12-23). Open PRs change with every merge, so check GitHub and `.claude/MEMORY.md` before you start.

## Next step

1. Nothing left that a session can do on its own: every item now depends on Ryan.
2. Ryan: the 404 page text, a higher-resolution photo with a tighter crop, the Ensino and Evóikio covers that break the pattern, ESLint (new dependencies), the Trama spec approval (reopened by #20, #22, #32 and the agent-workflow PR, which changed the `CLAUDE.md` hash) and whether to remove the old `new-portfolio` copy on Vercel.

## Rules for any session

- Nothing goes into `main` without a PR and green CI.
- Stacked PRs: right after a PR merges, switch the next one's base to `main` (head branches are not deleted automatically, so a PR left on an old base merges there; #24, #27/#28 and #33/#34 needed rescue PRs).
- Never write Ryan's phone number in code, commits, text or PDFs.

## Trama

- Adopted on 2026-12-23 (PR #4, `trama-agent` plugin). Once the first release tag exists in trama, the owner approves the spec with `/trama-agent:approve spec docs/spec/02-rules.md`.
