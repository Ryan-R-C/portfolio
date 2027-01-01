MEMORY — where the last session stopped
=======================================

Plain text, committed. Read it at the start of every session, after CLAUDE.md.
Update it at the end of every step, in the same PR. Never write the owner's
phone number or the Admissão Digital client's name here.

Updated: 2027-01-01

CURRENT STEP
- Theme token guard tests (this PR): dark fallback = chosen dark, bar color
  = --bg, text contrast ≥ 4.5 in both themes. Audit on 2027-01-01 found
  every visible text above WCAG AA in both themes and every focusable element
  with a visible ring; the mobile menu traps focus and Esc returns it.

NEXT STEP
- Nothing left that a session can do alone: every remaining item waits on an
  owner decision (see PENDING). Check GitHub for new open PRs and merges first;
  if a stacked PR merged into an old base, open a rescue PR to main.
- The footer year comes from the build date: production showed © 2026 until
  the first merge of 2027 (this PR rebuilds it).

OPEN PRS AND MERGE ORDER
- This PR (1 of 1, on main). Nothing else open.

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
- Trama spec approval (reopened by every CLAUDE.md change, this PR included).
- Whether to remove the old new-portfolio copy on Vercel.

LAST VERIFIED STATE (main 247d13e, after #37)
- CI green; npm test 84 pass; check:site 30 pages OK.
- Mobile main page at 390 x 844: PT 8,436 px, EN 8,415 px (limit 8,440).
