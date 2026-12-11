# tools/docs: the printed manuals

One PDF builder for every Voltage Foundry Modular project that has manuals
(achene, parterre, greenhouse). Each project keeps its Markdown, and a
`books.mjs` beside it saying what becomes a PDF and how it looks. This
builder turns them into books: Markdown, a print-styled page, Paged.js
(pages, running footers, contents with page numbers) in a headless
Chromium, then the PDF.

```sh
npm --prefix tools/docs install            # once
node tools/docs/pdf.mjs ../achene/docs/manual/books.mjs            # every book
node tools/docs/pdf.mjs ../achene/docs/manual/books.mjs Trellis.md # one
node tools/docs/pdf.mjs ../achene/docs/manual/books.mjs --list     # the books, as JSON
```

The PDFs go next to their Markdown, or into `OUTDIR=dir` (`OUT=file.pdf`
for one book). `PREVIEW=dir` also saves every page as a PNG, to proof
without a PDF viewer. `CHROMIUM=path` picks the browser; otherwise the
newest Playwright Chromium, then Chrome or Edge.

The website's sync (`sync_manuals.py --pdf`, which CI runs) builds the
PDFs of the published pages and links them from the pages. Projects run
the same file from their own checkout to proof (`make manual` in
achene), so there is one copy of it.

## books.mjs

```js
export default {
  name: "achene",                    // the footers: "achene · <kind> · <chapter>"
  what: "achene · a performance MIDI controller you program",  // the back cover
  site: "vfmod.com/achene",          // the back cover's footer
  back: "images/achene.svg",         // the back cover's picture
  cover: seedDrawing,                // the cover: an SVG string, or a function returning one
  caption: "the achene: seed, beak and pappus",
  look: "badge",                     // optional: "upright" (a drawing standing straight),
                                     // "badge" (a picture, a logo, centred)
  colours: { plum: "#1f4d3a" },      // optional: over the house colours (print.css :root)
  css: "print.css",                  // optional: the project's own print rules
  books: {
    "Manual.md": { out: "achene-manual.pdf", kind: "Player's manual" },
    "Trellis-sheet.md": { out: "trellis-cheatsheet.pdf", kind: "trellis cheat sheet",
      sheet: true,                   // landscape, no cover, contents or back cover
      page: "Trellis.md" },          // the site offers it on that page
  },
};
```

Paths are relative to `books.mjs`. A book can set its own `cover`,
`caption` and `look`. The site publishes a book's PDF on its own page (the
manual, or one of the entry's `pages:`), or on the page `page:` names; a
book on neither isn't published.

## What the PDF makes of plain Markdown

The Markdown stays the source, and the website and GitHub show the same
files, so nothing here needs markup they can't render. The full list is at
the top of `pdf.mjs`: the cover from the h1 (and an italic tagline under
it), contents from the h2s and h3s, callouts from `> **Note:**`, cards
from an h4 and a lone picture, screens under `images/screens/` with an
OLED bezel, `<!-- pagebreak -->`, `<!-- wide -->`, and
`<!-- include: path -->` to pull another file in (greenhouse's manual goes
into achene's and parterre's that way, with `without=grid` or
`without=achene` leaving out the parts it marks `<!-- if: ... -->`).
