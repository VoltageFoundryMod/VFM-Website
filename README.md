# Voltage Foundry Modular — website

The company landing page and module catalog, built with [Hugo](https://gohugo.io)
and published to GitHub Pages at **[vfmod.com](https://vfmod.com)**. No Ruby —
just the Hugo binary and Python 3.

## How it works

```text
.
├── hugo.toml            Site-wide settings (baseURL, params, links)
├── data/
│   ├── company.yml       Landing-page copy — edit this for company info
│   ├── modules.yml       Module catalog — the single source of truth
│   ├── controllers.yml   Controllers (achene, parterre): the home page's second line
│   ├── software.yml      greenhouse: a page like a controller's, shown with them
│   ├── scripts.yml       the script showcase at /scripts/
│   ├── tools.yml         Workbench tools (greenhouse and the others)
│   └── landings/<slug>.yml  a product's landing sections (achene, parterre, Alloy Strike…)
├── layouts/
│   ├── _default/         baseof + section list templates
│   ├── modules/          a module's page (single.html) and its manual (doc.html)
│   ├── controllers/      a controller's (or greenhouse's) page, and doc.html for its documents
│   ├── docs/             the documentation hub, /docs/
│   ├── scripts/          the script showcase
│   ├── partials/         head, header, footer, doc-page.html (a document), module-shelf,
│   │                     product-feature, landing.html (the sections)
│   └── index.html        the home page: the rack, the controllers, the modules by series
├── static/              css, js, fonts (Archivo, IBM Plex Mono: OFL), logos (panels + manual images are generated)
│   ├── products/         committed pictures: controllers, alloy/ panels, achene/ screens
│   ├── js/panel-zoom.js  hover magnifier for the module-page panel image
│   ├── js/rack.js        the home page's rack row: scrolls when pointed near an end
│   └── js/landing.js     the live parts of landing sections (device screen, grid)
├── snapshots/<slug>/    committed manuals of private products (see below)
├── content/_index.md    home page stub (and scripts/, docs/: those pages')
├── tools/docs/          the PDF builder every project's manuals share (README there)
├── sync_manuals.py      fetches each module's manual + images at build time
└── Makefile             sync + serve/build helpers
```

Nothing about the public manuals is committed. They live in the module repos: the Forge
Series modules share the **ForgeSeries** monorepo (one app per `apps/<key>`
directory), and older modules are each their own repo. On every deploy CI just
runs `sync_manuals.py`, which reads `modules.yml`, fetches what it names and
generates, for each module:

- `content/modules/<slug>/index.md` — the module's page, which shows it off:
  its landing sections, or a summary from its manual (the overview's first
  paragraphs, the features list)
- `content/modules/<slug>.manual/index.md` — the manual, `/modules/<slug>/manual/`
- `static/modules/<slug>/<Images>/…` — the manual's images, under the folder name
  the module itself uses, so its relative links resolve (Pages URLs are
  case-sensitive: `images/` and `Images/` are not the same)
- `static/panels/<slug>.<ext>` — the catalog-card panel image

`modules.yml` is the **only** list of module sources — the Makefile and the
workflow have none of their own. Each module names one `src` (`<repo>` or
`<repo>/<path in it>`) and everything else follows by convention:

|                          |                        |
| ------------------------ | ---------------------- |
| `<src>/Manual.md`        | the manual             |
| `<src>/images/`          | its image folder       |
| `<src>/images/Front.png` | the catalog-card panel |

`manual` / `images` / `panel` override one of those when a repo differs. `images: ~` means the module has no image folder at all.

The cloned `modules/` dir and the generated paths are git-ignored. The script has
**no third-party dependencies**: it pulls only the handful of scalar fields it
needs out of `modules.yml`, while Hugo reads the same file for all display
metadata (tags, tagline, series, …). It needs only stock Python 3 and git.

### Controllers

`data/controllers.yml` lists the controllers (achene, parterre) the same way:
each names a `src` and gets its manual synced, but under the site root: its
page `/<slug>/` (`content/<slug>/`, with the images and PDFs in the bundle)
and its manual `/<slug>/manual/`; its picture and icon are committed in
`static/products/`. Extra fields: `org`, for a repo outside the
VoltageFoundryMod org; `private: true` (below); `omit:`, manual sections left
off the page by heading (achene's "Building one" points into its private
repo); and `pages:`, more documents beside the manual, each published under
the controller's (`Trellis.md` → `/achene/trellis/`, links to it rewritten).

A product's page shows the product and lists its documents (front matter
`docs:`, which the sync writes); each document is a page of its own with a
sidebar to switch between them, the PDFs and its sections. `/docs/` lists
them all (`layouts/docs/list.html`).

### Private products (Alloy Series, achene)

A repo that isn't public yet gets `private: true`. CI can't clone it, so its
manual and images are published from a **snapshot committed here**,
`snapshots/<slug>/`. Every sync that finds the local checkout (`../<repo>`)
refreshes that snapshot from it, so:

- `make serve` always shows the live manual from your checkout;
- `git diff snapshots/` shows exactly what would change on the site;
- committing the snapshot is what publishes it. Don't commit it when the
  manual has changes you don't want public yet.

A private module also has no synced panel and no "Source" link: its picture is
committed (`image: alloy/alloyflux.webp`, under `static/products/`). The Alloy
pictures are VCV Rack's own screenshots of the modules, at the Forge panels'
1273 px height. To refresh them, install the Alloy plugin (`make vcv-install`
in AlloyPlatform) and run Rack's screenshot mode against a user folder holding
only that plugin:

```sh
Rack -u <folder with plugins-win-x64/AlloyPlatform> -t 3.35
# then convert <folder>/screenshots/AlloyPlatform/*.png to WebP
# into static/products/alloy/ (Pillow: quality 90)
```

Alloy Strike's screen pictures (`static/products/alloy/strike/`) come from
AlloyPlatform's `make strike-ui` (`.build/strike_ui/*-font1.ppm`, the font the
module uses), with the hidden corners (radius 39 px) made transparent.

`manual: ~` means a product has no manual yet (Alloy Strike, Alloy Expander):
its page is its landing sections alone.

### Software (greenhouse)

`data/software.yml` lists greenhouse the same way as a controller (same
fields, same sync), so it gets `/greenhouse/`, its manual and its extra
pages (`/greenhouse/blocks/`, `/greenhouse/api/`), and the home page shows it
after the controllers (and leaves it out of the workbench tools).

### PDFs

An entry with `pdf: true` keeps a `books.mjs` beside its manual (achene,
parterre and greenhouse do) saying what each Markdown file becomes in
print. `make pdf` (`sync_manuals.py --pdf`, which CI runs) builds the PDFs
of the published pages with [`tools/docs/pdf.mjs`](tools/docs/README.md),
the one builder every project shares, and each page offers its own. A
private product's PDFs land in its snapshot (`snapshots/<slug>/pdf/`, with
`books.json`): commit them to publish them, like its manual. Without
`--pdf` the sync uses the snapshot's PDFs as they are, and public products
get none (CI builds those).

To try a branch of a project before it's merged, point the sync at its
checkout: `CHECKOUT_achene=../achene-docs-hub make pdf`.

### Scripts

`/scripts/` shows `data/scripts.yml`: achene's scripts (pictured with the
panel drawings synced from its manual) and the grid scripts, ours and
other people's. A new one is a block there, which is also how someone
else's gets featured.

### Landing sections

A module or controller with a `data/landings/<slug>.yml` gets a landing page:
sections under its header, above its documents, rendered by
[`layouts/partials/landing.html`](layouts/partials/landing.html), which documents
each kind: `device` (a product picture with its screen cycling live), `features`,
`split`, `screens` (OLED or LCD screens in a bezel), `gallery`, `table`, `grid`
(parterre's live 16×8 grid) and `cta`. The copy lives in the YAML; the
pictures under `static/products/`.

### Wording

Not every product is open source (the Alloy Series and achene may not be at
launch), so site-wide copy says what's open product by product. Don't write
"every module is open hardware" anywhere shared.

### How the sources are fetched

Per repo, `sync_manuals.py` picks the first of:

1. **a sibling checkout** at `../<repo>` — so if you have `ForgeSeries` cloned
   next to this repo, `make serve` shows your uncommitted manual edits directly,
   with no commit or push;
2. an existing clone in `modules/<repo>`, refreshed with a pull;
3. a fresh clone into `modules/<repo>`.

CI has no siblings, so it always lands on the clone. That clone is shallow,
blobless and **sparse** — it matters, because ForgeSeries is a ~354 MB monorepo
and the site wants four `Manual.md` files and their images out of it. The sparse
set is derived from the same `src` paths: cone-mode on each module's image
directory, which also picks up the files sitting beside it (`Manual.md`) without
pulling any firmware or the 18 MB panel SVGs.

## Editing content

- **Company info / hero copy** → [`data/company.yml`](data/company.yml)
- **The module catalog** → [`data/modules.yml`](data/modules.yml)
- **Colors / layout** → [`static/css/style.css`](static/css/style.css)

On a module page, hovering the panel image opens a large zoom pane floating over
the page, showing the slice of the panel under the cursor, while a marker on the
panel itself highlights which slice that is — silkscreen and jack labels stay
readable without leaving the page. Magnification follows the image's own
resolution (the panels are ~4× the size they render at), so it never blurs;
`ZOOM_MIN` / `ZOOM_MAX` / `PANE_W` at the top of
[`static/js/panel-zoom.js`](static/js/panel-zoom.js) bound it. The whole thing is
skipped on touch devices and other coarse pointers.

### Adding a module

Add one block to [`data/modules.yml`](data/modules.yml) — that's the whole job.
Set `slug`, `name`, `tagline`, `tags` and `src`; a module that follows the
convention above needs nothing else:

```yaml
- slug: gravityforge
  name: Gravity Forge
  tagline: Dual physics-based generative sequencer — notes fall out of bouncing balls.
  series: Forge Series
  hp: 6HP
  src: ForgeSeries/apps/gen
  tags: [Sequencer, Random, Dual, Digital, Hardware clone, 6HP]
```

That single block feeds the card, the generated manual page, the GitHub source
link and what the sync fetches. No other file, template or code change.

A module whose repo is still private gets `private: true` and a committed
`image:` (see [Private products](#private-products-alloy-series-achene)). One
that shouldn't be on the site at all gets `draft: true`: the site hides it and
the sync skips it entirely.

Keep `modules.yml` in its documented `key: value` form so the sync script keeps
parsing it.

A module with no VCV Rack version (a fully analog one, say) gets `vcv: false` in
its block: the site then marks it **Hardware only** on the card and the manual
page.

## Local preview

Needs [Hugo](https://gohugo.io/installation/) and Python 3 (no Ruby, no Bundler).

```sh
make serve      # fetch + sync manuals, run `hugo server`
```

Or step by step: `python3 sync_manuals.py` then `hugo server`. Use `make build`
for a production build into `public/`, and `make clean` to drop the cloned repos
and everything generated.

If you keep the module repos checked out next to this one (`../ForgeSeries`,
`../IRONMix`, …), the sync uses them as-is, so editing a manual there and
re-running `make serve` shows it immediately.

> No Hugo binary handy but have Go? `go install github.com/gohugoio/hugo@latest`.

## Publishing

Deployment is automatic via
[`.github/workflows/pages.yml`](.github/workflows/pages.yml) on every push to
`main`. The workflow installs Hugo, runs the Python sync (which fetches the
module repos itself) and builds — nothing else.

**One-time setup:** repository → **Settings → Pages → Build and deployment →
Source: “GitHub Actions,”** then set the custom domain to `vfmod.com`. DNS for
vfmod.com points at `voltagefoundrymod.github.io`.
