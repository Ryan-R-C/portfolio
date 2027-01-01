MEMORY — where the last session stopped
=======================================

Plain text, committed. Read it at the start of every session, after CLAUDE.md.
Update it at the end of every step, in the same PR. Never write the owner's
phone number or the Admissão Digital client's name here.

Updated: 2027-01-01

CURRENT STEP
- Sitemap and robots tests (this PR, stacked on #38): every project in both
  languages, reciprocal hreflang with x-default → en, robots points to the
  sitemap. Audit on 2027-01-01: the home HTML is 34 KB gzipped (most of it the
  App Router payload), Lighthouse had 92–100, so no performance change.
- Before: theme token guard tests (#38).

NEXT STEP
- Nothing left that a session can do alone: every remaining item waits on an
  owner decision (see PENDING). Check GitHub for new open PRs and merges first;
  if a stacked PR merged into an old base, open a rescue PR to main.
- The footer year comes from the build date: production showed © 2026 until
  the first merge of 2027 (#38 rebuilds it).

OPEN PRS AND MERGE ORDER
- #38 (1 of 2, on main), then this PR (2 of 2, on #38's branch). Merge #38
  first; then switch this PR's base to main before merging it.

OWNER DECISIONS (taken)
- 2026-12-30: keep "en" (not "en-US") for the English <html lang> and hreflang.
- 2026-12-30: final texts of the seven new projects approved (#26); the
  closing section is "Decisões técnicas" / "Technical decisions".
- 2026-12-31: every project has CLAUDE.md, this memory file, stacked PRs,
  a planner/implementer/reviewer swarm in worktrees and compaction per step.
- Standing (CLAUDE.md): never merge (the owner merges); no phone number;
  never name the Admissão Digital client; education stays off the site.
- Relayed to the sessions with the owner's approval on 2026-12-30/31: images
  carry text in English; do not touch project texts or images made by other
  work streams.

PENDING (owner decides; do not choose for him)
- 404 page text.
- Higher-resolution photo with a tighter crop.
- Ensino and Evóikio covers that break the cover pattern.
- ESLint (new dependencies).
- Trama spec approval (reopened by every CLAUDE.md change; last one #37).
- Whether to remove the old new-portfolio copy on Vercel.

LAST VERIFIED STATE (this branch: main 247d13e + #38 + this PR)
- CI green; npm test 88 pass; check:site 30 pages OK.
- Mobile main page at 390 x 844: PT 8,436 px, EN 8,415 px (limit 8,440).
