# Notice: what the MIT license covers

## Scope

The MIT License in `LICENSE` applies to the source code only: the TypeScript, TSX,
CSS, JavaScript and Python files and the build, CI and configuration files of
this repository, together with its developer documentation (README.md,
CLAUDE.md, AGENTS.md, docs/). In particular it covers app/ (except the icon
files listed below), components/, lib/, scripts/, middleware.ts,
next.config.ts, tsconfig.json, package.json, package-lock.json, .github/,
content/types.ts and the code (types, functions, ordering logic) in
content/index.ts and content/projects/index.ts.

The following are NOT licensed under the MIT License. They are
Copyright (c) 2026 Ryan Costa. All rights reserved. No permission is granted to
copy, modify, republish or redistribute them, except as needed to view the
site, or to fork and build this repository for evaluating the code:

1. Written content: the site copy, case studies and project descriptions in
   content/pt.ts, content/en.ts and content/projects/*.ts (the text values;
   the surrounding TypeScript structure is code under MIT).
2. Résumés / CV: public/Ryan-Costa-Curriculo.pdf and
   public/Ryan-Costa-Resume.pdf.
3. Images, photos and logos: public/ryan-costa.png, everything under
   public/projects/, the "RC" monogram icons app/icon.png, app/apple-icon.png
   and app/favicon.ico, and content/blur.json (blurred previews generated from
   those images).
4. Personal information about Ryan Costa wherever it appears in the
   repository (name and likeness, career history, contact details such as the
   contact block in content/index.ts).

If you reuse the code, replace all of the above with your own content.

## Third-party material (keeps its own license)


- Geist and Geist Mono fonts, loaded from the "geist" npm package:
  Copyright (c) 2023 Vercel, in collaboration with basement.studio.
  SIL Open Font License, Version 1.1.
- The GitHub glyph in components/Icons.tsx follows the "github" icon of
  Feather Icons (https://github.com/feathericons/feather), MIT License,
  Copyright (c) 2013-2017 Cole Bemis. The other icons in that file are simple
  line drawings made for this site and are covered by the MIT License above.
- The résumé PDFs embed subsets of the Caladea and Liberation Sans fonts
  (added by scripts/cv-edit.py), each under the SIL Open Font License,
  Version 1.1. These fonts are not stored in this repository. The PDFs also
  embed font subsets carried over from the original Google Docs export
  (Cambria, Calibri, Arial, Times New Roman, Gill Sans), which belong to their
  respective owners.
- npm dependencies (Next.js, React and others listed in package.json) are not
  part of this repository and keep their own licenses.
- Product names and logos shown in the content (for example GitHub, LinkedIn,
  Figma, Stefanini) are trademarks of their respective owners.
