"""Prepare the résumé PDFs for the site from Ryan's Google Docs export.

usage: python scripts/cv-edit.py pt|en ORIGINAL.pdf public/Ryan-Costa-Curriculo.pdf

Removes the phone number from the header, points the header link to the new
site, sets the headline, rewrites the current-team sentence and the degree
years. Needs PyMuPDF (pip install pymupdf) and the Caladea and Liberation Sans
fonts. Text is rewritten with Caladea (metric-compatible with Cambria) because
the embedded font subsets have no usable cmap; spacing follows the original.
Each edit asserts it found its target, so a new export that already carries a
fix fails loudly: drop that step instead.
"""
import sys
import pymupdf as fitz

LANG, SRC, DST = sys.argv[1:4]
FONTS = {
    "Cambria": "/usr/share/fonts/truetype/crosextra/Caladea-Regular.ttf",
    "Cambria-Bold": "/usr/share/fonts/truetype/crosextra/Caladea-Bold.ttf",
    "Cambria-Italic": "/usr/share/fonts/truetype/crosextra/Caladea-Italic.ttf",
    "ArialMT": "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    "NotoSansSymbols": "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
}
_font_cache = {}


def font(name):
    if name not in _font_cache:
        _font_cache[name] = fitz.Font(fontfile=FONTS[name])
    return _font_cache[name]


def rgb(c):
    return tuple(((c >> s) & 255) / 255 for s in (16, 8, 0))


def find_line(page, needle, exact=False):
    """Return (line_bbox, spans) of the single line whose text contains (or is) needle."""
    hits = []
    for b in page.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            t = "".join(s["text"] for s in l["spans"])
            if (t.strip() == needle.strip()) if exact else (needle in t):
                hits.append((fitz.Rect(l["bbox"]), l["spans"]))
    assert len(hits) == 1, (needle, len(hits))
    return hits[0]


# Per-character advances (per 1 pt of size) measured in the original PDF, so
# rewritten text keeps the original spacing even though the glyphs are Caladea.
ADV = {}


def learn_advances(doc):
    from statistics import median
    acc = {}
    for pg in doc:
        for b in pg.get_text("rawdict")["blocks"]:
            for l in b.get("lines", []):
                for s in l["spans"]:
                    ch = s["chars"]
                    for a, b2 in zip(ch, ch[1:]):
                        d = b2["origin"][0] - a["origin"][0]
                        # skip tab jumps and zero-width marks; they aren't glyph advances
                        if a["c"] in "\u200b\t" or b2["c"] in "\u200b\t":
                            continue
                        if 0 < d < 1.2 * s["size"]:
                            acc.setdefault((s["font"], a["c"]), []).append(d / s["size"])
    for k, v in acc.items():
        ADV[k] = median(v)


def adv(f, ch, sz):
    if ch == "\u00a0":
        ch = " "
    # Cambria's figures are tabular and wider; Caladea's own digit widths avoid
    # gaps that text extractors (and ATS parsers) would read as spaces.
    if (f, ch) in ADV and not ch.isdigit():
        return ADV[(f, ch)] * sz
    return font(f).text_length(ch, fontsize=sz) * (1.045 if f.startswith("Cambria") and not ch.isdigit() else 1.0)


def text_len(t, f, sz):
    return sum(adv(f, ch, sz) for ch in t)


def width(runs):
    return sum(text_len(t, f, sz) for t, f, sz, c in runs)


def draw(page, runs, x, y):
    """Write runs left to right from x on baseline y; return list of (run, x0, x1)."""
    placed = []
    for t, f, sz, c in runs:
        x0 = x
        for ch in t:
            if ch not in " \u00a0":
                page.insert_text((x, y), ch, fontname="F" + f.replace("-", ""), fontfile=FONTS[f], fontsize=sz, color=rgb(c))
            x += adv(f, ch, sz)
        placed.append(((t, f, sz, c), x0, x))
    return placed


def runs_of(spans):
    return [[s["text"], s["font"], s["size"], s["color"]] for s in spans]


def redact(page, rect, line_art=False):
    page.add_redact_annot(rect)
    page.apply_redactions(
        images=fitz.PDF_REDACT_IMAGE_NONE,
        graphics=fitz.PDF_REDACT_LINE_ART_REMOVE_IF_TOUCHED if line_art else fitz.PDF_REDACT_LINE_ART_NONE,
    )


def rewrite_centered(page, needle, transform, keep_links=False, exact=False):
    rect, spans = find_line(page, needle, exact)
    center = (rect.x0 + rect.x1) / 2
    y = spans[0]["origin"][1]
    links = [l for l in page.get_links() if fitz.Rect(l["from"]).intersects(rect)] if keep_links else []
    underline = [d for d in page.get_drawings() if d["rect"].height < 1 and rect.y0 - 2 < d["rect"].y0 < rect.y1 + 2]
    runs = transform(runs_of(spans))
    runs = [r for r in runs if r[0]]
    # trailing spaces don't count for centering
    while runs and not runs[-1][0].strip():
        runs.pop()
    runs[-1][0] = runs[-1][0].rstrip()
    for l in links:
        page.delete_link(l)
    redact(page, fitz.Rect(rect.x0 - 1, rect.y0 - 0.5, rect.x1 + 1, rect.y1 + 0.5), line_art=bool(underline))
    x = center - width(runs) / 2
    placed = draw(page, runs, x, y)
    return placed, underline, links


# ---------------------------------------------------------------- edits
doc = fitz.open(SRC)
p0 = doc[0]
learn_advances(doc)

# 1. Header line 2: drop the phone number and the "∙" after it.
import re
PHONE = re.compile(r"\+\d{1,3}[\d\s().-]{7,}\d")


def phone_line(page):
    for b in page.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            t = "".join(s["text"] for s in l["spans"])
            if PHONE.search(t):
                return t
    raise SystemExit("no phone number found on page 1")


def drop_phone(runs):
    text = "".join(r[0] for r in runs)
    m = PHONE.search(text)
    cut = text.index("∙", m.end()) + 1
    while cut < len(text) and text[cut] == " ":
        cut += 1
    out, pos = [], 0
    for r in runs:
        start, end = pos, pos + len(r[0])
        pos = end
        if end <= cut:
            continue
        out.append([r[0][max(cut - start, 0):], *r[1:]])
    return out

placed, _, _ = rewrite_centered(p0, phone_line(p0), drop_phone, exact=True)

# 2. Header line 3: new portfolio URL, links and underlines redrawn.
OLD_URL, NEW_URL = "new-portfolio-16cx-ryanrcs-projects.vercel.app", "ryancosta.vercel.app"
placed, underline, links = rewrite_centered(
    p0, OLD_URL, lambda runs: [[r[0].replace(OLD_URL, NEW_URL), *r[1:]] for r in runs], keep_links=True
)
ul_y = underline[0]["rect"].y0 if underline else None
ul_color = underline[0]["color"] if underline else None
ul_w = underline[0].get("width") or 0.75 if underline else None
for (t, f, sz, c), x0, x1 in placed:
    if c == 0x1155CC and t.strip():
        uri = "https://" + NEW_URL if NEW_URL in t else "http://" + t.strip() if t.startswith("linkedin") else None
        if ul_y is not None:
            p0.draw_line((x0, ul_y), (x1, ul_y), color=ul_color, width=ul_w)
        if uri:
            r0 = fitz.Rect(links[0]["from"]) if links else None
            p0.insert_link({"kind": fitz.LINK_URI, "uri": uri, "from": fitz.Rect(x0, r0.y0 if r0 else ul_y - 11, x1, r0.y1 if r0 else ul_y + 1)})

# 3. Headline under the name.
TITLE = {"pt": "Engenheiro de IA Full Stack Sênior", "en": "Senior Full Stack AI Engineer"}[LANG]
rewrite_centered(p0, "Full Stack Developer", lambda runs: [[TITLE, *runs[0][1:]]], exact=True)

# 4. Current team (Stefanini bullet), reflowed inside the bullet.
if LANG == "pt":
    START = "Exerço liderança técnica"
    OLD = "coordenando 1 desenvolvedor pleno, 2 desenvolvedores juniores, 2 QAs e 1 designer."
    NEW = "coordenando 5 desenvolvedores plenos, que acompanhei na evolução de júnior para pleno, 1 suporte e 1 QA."
else:
    START = "Provide technical leadership alongside"
    OLD = "coordinating 1 Mid-level Developer, 2 Junior Developers, 2 QA Engineers, and 1 UI/UX Designer."
    NEW = "coordinating 5 mid-level developers, whom I mentored from junior to mid-level, 1 support analyst, and 1 QA engineer."

blocks = [l for b in p0.get_text("dict")["blocks"] for l in b.get("lines", [])]
i = next(k for k, l in enumerate(blocks) if START in "".join(s["text"] for s in l["spans"]))
first = blocks[i]
text_spans = [s for s in first["spans"] if s["font"] != "ArialMT" and s["text"].strip()]
x_text = text_spans[0]["bbox"][0]
para = [first]
for l in blocks[i + 1:]:
    t = "".join(s["text"] for s in l["spans"])
    if t.lstrip().startswith("●") or abs(l["bbox"][0] - x_text) > 2 or l["bbox"][1] - para[-1]["bbox"][3] > 12:
        break
    para.append(l)
lines_text = ["".join(s["text"] for s in (text_spans if k == 0 else l["spans"])) for k, l in enumerate(para)]
full = " ".join(t.strip() for t in lines_text)
assert OLD in full, (OLD, full)
import re
full = full.replace(OLD, re.sub(r"(?<=\b\d) ", "\u00a0", NEW))
baselines = [l["spans"][-1]["origin"][1] for l in para]
size = text_spans[0]["size"]
RIGHT = 540.0
words, out, cur = full.split(" "), [], ""
for w in words:
    cand = (cur + " " + w).strip()
    if x_text + text_len(cand, "Cambria", size) <= RIGHT:
        cur = cand
    else:
        out.append(cur)
        cur = w
out.append(cur)
assert len(out) <= len(para), f"team paragraph needs {len(out)} lines, has {len(para)}: {out}"
area = fitz.Rect(x_text - 0.5, para[0]["bbox"][1] - 0.5, 545, para[-1]["bbox"][3] + 0.5)
redact(p0, area)
for t, y in zip(out, baselines):
    draw(p0, [(t, "Cambria", size, 0)], x_text, y)

# 5. Degree years.
for pg in doc:
    for old, new in (("2021 a 2025", "2022 a 2027"), ("2021 - 2025", "2022 - 2027")):
        if pg.search_for(old):
            rect, spans = find_line(pg, old)
            runs = runs_of(spans)
            runs = [[r[0].replace(old, new), *r[1:]] for r in runs]
            x0, y = spans[0]["bbox"][0], spans[0]["origin"][1]
            redact(pg, fitz.Rect(rect.x0 - 0.5, rect.y0 - 0.5, rect.x1 + 0.5, rect.y1 + 0.5))
            draw(pg, [tuple(r) for r in runs], x0, y)

for pg in doc:
    t = pg.get_text()
    assert not PHONE.search(t) and OLD_URL not in t
m = doc.metadata
m["title"] = {"pt": "Ryan Costa — Currículo", "en": "Ryan Costa — Résumé"}[LANG]
doc.set_metadata(m)
doc.subset_fonts()
doc.save(DST, garbage=4, deflate=True)
print("ok", DST, "| team lines:", out)
