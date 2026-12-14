#!/usr/bin/env python3
"""Fetch each module's manual + images and sync them into the Hugo site.

`data/modules.yml` is the single source of truth. Every module names one `src`:

    src: ForgeSeries/apps/clk     <repo>/<path within it>
    src: IRONMix                  a repo whose root *is* the module

From that, everything else follows by convention:

    <src>/Manual.md               the manual body
    <src>/images/                 its image folder
    <src>/images/Front.png        the catalog-card panel

so a well-behaved module needs exactly one line. `manual` / `images` / `panel`
override a default when a repo does something different (IRONMix capitalises
`Images/`); `images: ~` means the module has no image folder at all.

This script also *acquires* the sources, so the repo list lives in one place
instead of being mirrored in the Makefile and the CI workflow. Per repo it
picks, in order:

  1. a sibling working copy at ../<repo> — so editing a manual in the module
     repo and running `make serve` here shows it immediately, no commit needed;
  2. an existing clone in modules/<repo>, refreshed with a pull;
  3. a fresh shallow, sparse clone into modules/<repo>.

The sparse checkout matters: ForgeSeries is a ~354 MB monorepo and the site
wants four Manual.md files and their images out of it. Cone-mode sparse on each
module's image dir also picks up the files sitting next to it (Manual.md), which
is exactly the set we need and none of the firmware or the 18 MB panel SVGs.

Everything generated here is gitignored — CI reruns it on every deploy:

    content/modules/<slug>/index.md   Hugo page (front matter + manual body)
    static/modules/<slug>/<Images>/…  the manual's images (served verbatim)
    static/panels/<slug>.<ext>        the catalog-card panel image

Private products. A repo that isn't public (`private: true`) can't be cloned
by CI, so its manual and images are published from a snapshot committed here,
`snapshots/<slug>/`. Every sync that finds the local checkout (../<repo>)
refreshes that snapshot from it, so `make serve` shows the live manual and the
snapshot's git diff is exactly what would change on the site: committing it is
what publishes it. With neither a checkout nor a snapshot the page goes out
with its landing sections alone.

Three more per-entry fields shape a page:

    image: <file>       a committed card picture under static/products/, used
                        in place of a synced panel (private modules)
    manual: ~           no manual yet: the page is its landing sections alone
    omit: A; B          manual sections (by heading text) left off the page

Every product gets a page that shows it off and a page per document: a
module's manual is /modules/<slug>/manual/, a controller's /<slug>/manual/
beside its extra pages (`pages:`, /<slug>/<page>/). The product page lists
them (front matter `docs:`), and so does /docs/ (pages with `doc: true`). A
module's page also takes its summary from the manual: the overview's first
paragraphs (`intro:`) and the features list (`highlights:`).

Software (greenhouse) is synced like a controller, from data/software.yml.

PDFs. An entry with `pdf: true` keeps a books.mjs beside its manual, which
says what each Markdown file becomes in print; tools/docs/pdf.mjs (the
shared builder, Node and a Chromium) makes them. With `--pdf` the sync
builds the PDFs of the published pages (the manual, `pages:`, and books
that name one of them with `page:`) into the page bundle, and the pages
link them. A private product's PDFs go into its snapshot
(snapshots/<slug>/pdf/, with books.json) when its checkout is here, and are
published from there otherwise; without `--pdf` the snapshot's are used as
they are. CI runs `--pdf`.

CHECKOUT_<repo>=path reads a repo from another checkout than ../<repo>
(a worktree on a branch, say: CHECKOUT_achene=../achene-docs-hub).

No third-party dependencies: it extracts only the handful of scalar fields it
needs from modules.yml, so CI needs nothing but a stock Python 3 and git. All
the display metadata (tags, tagline, series, …) is read straight from the same
YAML by Hugo. Idempotent: generated directories are wiped and rebuilt each run.
"""

from __future__ import annotations

import os
import posixpath
import re
import shutil
import subprocess
import sys

# This script lives at the site root.
SITE = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(SITE, "data", "modules.yml")
# Controllers (achene, parterre): the same sync, a page at the site root.
CONTROLLERS_FILE = os.path.join(SITE, "data", "controllers.yml")
# Software (greenhouse): synced like a controller, a page at the site root.
SOFTWARE_FILE = os.path.join(SITE, "data", "software.yml")
# The shared PDF builder (tools/docs/pdf.mjs; `npm --prefix tools/docs install`).
PDF_TOOL = os.path.join(SITE, "tools", "docs", "pdf.mjs")
CLONE_DIR = os.path.join(SITE, "modules")  # gitignored; see .gitignore
# Committed copies of private products' manuals (see the docstring).
SNAPSHOT_DIR = os.path.join(SITE, "snapshots")
SIBLING_DIR = os.path.dirname(SITE)  # ../  — where local checkouts live
GITHUB_ORG = "VoltageFoundryMod"

# Layout every module is assumed to follow unless it says otherwise.
DEFAULT_MANUAL = "Manual.md"
DEFAULT_IMAGES = "images"
DEFAULT_PANEL = "images/Front.png"

# Scalar fields the sync needs from each module block in modules.yml.
FIELDS = (
    "slug", "name", "src", "manual", "images", "panel",
    "draft", "org", "private", "image", "omit", "pages", "pdf",
)


def parse_modules(path: str) -> list[dict[str, str | None]]:
    """Minimal reader for the flat 'list of modules' shape of modules.yml.

    Splits the file on top-level '- ' list items and pulls the scalar fields in
    FIELDS out of each. Deliberately not a general YAML parser — keep modules.yml
    in its documented `key: value` form and this stays reliable.

    An absent key is left out of the dict; a key written as `~` maps to None.
    The difference is load-bearing for `images` and `manual`, where `~` means
    "this module has none" and absence means "use the default one".
    """
    with open(path, encoding="utf-8") as fh:
        text = fh.read()

    # Start a new block at each top-level list item ("- slug: ...").
    blocks = re.split(r"(?m)^- ", text)
    modules: list[dict[str, str | None]] = []
    for block in blocks:
        if "slug:" not in block:
            continue  # leading comments / preamble
        block = "- " + block
        entry: dict[str, str | None] = {}
        for key in FIELDS:
            # Key may sit on the list-item line ("- slug: x") or an indented
            # continuation line ("  name: y").
            m = re.search(rf"(?m)^[ \t]*(?:-[ \t]+)?{key}:[ \t]*(.*?)[ \t]*$", block)
            if not m:
                continue
            val = m.group(1).strip().strip('"').strip("'")
            entry[key] = None if val in ("", "~") else val
        modules.append(entry)
    return modules


def die(msg: str) -> None:
    sys.stderr.write(f"  ! {msg}\n")
    sys.exit(1)


def run(cmd: list[str]) -> None:
    """Run a git command, failing loudly (its own stderr is the error message)."""
    proc = subprocess.run(cmd)
    if proc.returncode != 0:
        die(f"command failed: {' '.join(cmd)}")


def is_ancestor(parent: str, child: str) -> bool:
    """True if `parent` is `child` or contains it. Both are posix-style paths."""
    return parent == child or child.startswith(parent + "/")


# ── module records ───────────────────────────────────────────────────────────


class Module:
    """One entry from modules.yml, with the convention already applied."""

    def __init__(self, entry: dict[str, str | None], controller: bool = False,
                 software: bool = False) -> None:
        self.slug = entry.get("slug")
        self.name = entry.get("name") or self.slug
        self.draft = (entry.get("draft") or "").lower() == "true"
        # A controller's page is /<slug>/ with its images beside it in the
        # page bundle; a module's is /modules/<slug>/ with a catalog panel.
        self.controller = controller or software
        # Software (greenhouse): a controller's page, from data/software.yml.
        self.software = software
        # A books.mjs beside the manual: its PDFs are built and offered.
        self.pdf = (entry.get("pdf") or "").lower() == "true"
        # Repos outside the VoltageFoundryMod org name their owner.
        self.org = entry.get("org") or GITHUB_ORG
        # Not public yet: a local checkout or the committed snapshot.
        self.private = (entry.get("private") or "").lower() == "true"

        src = entry.get("src")
        if not src:
            die(f"module '{self.slug}' has no `src:`")
        src = src.strip("/")
        # "ForgeSeries/apps/clk" -> repo "ForgeSeries", sub "apps/clk".
        # "IRONMix"              -> repo "IRONMix",     sub "".
        self.repo, _, self.sub = src.partition("/")

        # Paths below are relative to the module's own directory, not the repo.
        # Absent -> the convention; explicit `~` -> there is none.
        self.manual = entry.get("manual", DEFAULT_MANUAL)
        self.panel = entry.get("panel") or DEFAULT_PANEL
        self.images = entry.get("images", DEFAULT_IMAGES)
        # A committed card picture (static/products/) in place of the panel.
        self.image = entry.get("image")
        # Manual sections to leave off the page, by heading text.
        self.omit = [s.strip() for s in (entry.get("omit") or "").split(";") if s.strip()]
        # More manuals beside the main one (controllers): each becomes a page
        # under the controller's, e.g. Trellis.md -> /achene/trellis/.
        self.pages = [s.strip() for s in (entry.get("pages") or "").split(";") if s.strip()]

    def rel(self, path: str) -> str:
        """A module-relative path, made relative to the repo root."""
        return posixpath.join(self.sub, path) if self.sub else path

    @property
    def needs_panel(self) -> bool:
        """Whether the sync copies a catalog panel out of the repo."""
        return not self.controller and not self.image

    def sparse_dirs(self) -> list[str]:
        """Cone-mode sparse dirs that cover this module's files.

        Cone mode checks out each named directory recursively *plus* the plain
        files sitting in its ancestors. That second half is what keeps this
        cheap: asking for `apps/clk/images` also yields `apps/clk/Manual.md`
        without dragging in `apps/clk/src`, `lib` and `vcv-plugin`.

        So the asset dirs are listed, and the manual's directory only when it
        isn't already an ancestor of one of them — naming it unconditionally
        would ask for `apps/clk`, i.e. the entire module.
        """
        dirs = {posixpath.dirname(self.rel(self.panel))} if self.needs_panel else set()
        if self.images:
            dirs.add(self.rel(self.images).rstrip("/"))
        dirs.discard("")

        manual_dir = posixpath.dirname(self.rel(self.manual)) if self.manual else ""
        if manual_dir and not any(is_ancestor(manual_dir, d) for d in dirs):
            dirs.add(manual_dir)
        # printing reads books.mjs and what it points at beside the manual's
        # folder (docs/brand/, say): its parent comes too
        if self.pdf and manual_dir:
            dirs = {d for d in dirs if not is_ancestor(posixpath.dirname(manual_dir), d)}
            dirs.add(posixpath.dirname(manual_dir) or manual_dir)
        return sorted(dirs)


# ── acquiring the sources ────────────────────────────────────────────────────


def clone_url(repo: str, org: str = GITHUB_ORG) -> str:
    return f"https://github.com/{org}/{repo}.git"


def repo_root(repo: str, mods: list[Module]) -> str | None:
    """Return a checkout of `repo`, cloning or updating one if needed.

    None for a private repo with no local checkout: it can't be cloned (CI),
    so its pages come from their committed snapshots.
    """
    override = os.environ.get(f"CHECKOUT_{repo}")
    if override:
        path = os.path.abspath(override)
        if not os.path.exists(os.path.join(path, ".git")):
            die(f"CHECKOUT_{repo}={override}: not a checkout")
        print(f"== {repo}: using {override} (CHECKOUT_{repo})")
        return path
    sibling = os.path.join(SIBLING_DIR, repo)
    if os.path.isdir(os.path.join(sibling, ".git")):
        print(f"== {repo}: using local checkout at ../{repo}")
        return sibling

    if any(m.private for m in mods):
        print(f"== {repo}: private and no checkout at ../{repo}, so from snapshots/")
        return None

    dest = os.path.join(CLONE_DIR, repo)
    url = clone_url(repo, mods[0].org)

    if os.path.isdir(os.path.join(dest, ".git")):
        print(f"== {repo}: updating modules/{repo}")
        run(["git", "-C", dest, "pull", "--ff-only"])
        return dest

    print(f"== {repo}: cloning {url}")
    os.makedirs(CLONE_DIR, exist_ok=True)
    # Shallow + blobless + sparse: we want a handful of markdown files and
    # images, not the repo's history or its firmware sources.
    run(["git", "clone", "--depth", "1", "--filter=blob:none", "--sparse", url, dest])

    # A module that *is* the repo root has nothing to narrow down to.
    dirs = sorted({d for m in mods for d in m.sparse_dirs()})
    if dirs:
        print(f"   sparse-checkout: {' '.join(dirs)}")
        run(["git", "-C", dest, "sparse-checkout", "set", *dirs])
    else:
        run(["git", "-C", dest, "sparse-checkout", "disable"])
    return dest


def sources(m: Module, root: str | None) -> tuple[str | None, str | None, dict[str, str]]:
    """(manual file, images dir, {extra page: file}) to build the page from.
    Any of them may be missing.

    A public module reads straight from its checkout. A private one reads from
    its committed snapshot, which is first refreshed from the checkout when
    there is one. Extra pages (`pages:`) sit beside the manual.
    """
    if not m.private:
        if not root:
            return None, None, {}
        manual = os.path.join(root, m.rel(m.manual).replace("/", os.sep)) if m.manual else None
        images = os.path.join(root, m.rel(m.images).replace("/", os.sep)) if m.images else None
        base = os.path.dirname(manual) if manual else os.path.join(root, m.sub)
        return manual, images, {p: os.path.join(base, p) for p in m.pages}

    snap = os.path.join(SNAPSHOT_DIR, m.slug)
    snap_manual = os.path.join(snap, "Manual.md")
    snap_images = os.path.join(snap, m.images.rstrip("/")) if m.images else None
    if root:
        # Everything first: a checkout missing a file (one on another branch,
        # say) stops here, before the snapshot is touched.
        if m.manual:
            src = os.path.join(root, m.rel(m.manual).replace("/", os.sep))
            missing = [f for f in [src, *(os.path.join(os.path.dirname(src), p) for p in m.pages)]
                       if not os.path.isfile(f)]
            if m.images and not os.path.isdir(os.path.join(root, m.rel(m.images).replace("/", os.sep))):
                missing.append(m.rel(m.images))
            if missing:
                die(f"{m.slug}: not in the checkout at {root}: {', '.join(missing)} "
                    f"(snapshots/{m.slug}/ left as it was; CHECKOUT_{m.repo}=path for another checkout)")
        # Refresh the snapshot so it holds exactly what the checkout has
        # (its PDFs, pdf/, stay: only a --pdf sync remakes them).
        if os.path.isdir(snap):
            for name in os.listdir(snap):
                if name == "pdf":
                    continue
                full = os.path.join(snap, name)
                if os.path.isdir(full):
                    shutil.rmtree(full)
                else:
                    os.remove(full)
        if m.manual:
            src = os.path.join(root, m.rel(m.manual).replace("/", os.sep))
            if not os.path.isfile(src):
                die(f"{m.slug}: manual not found: {src}")
            os.makedirs(snap, exist_ok=True)
            shutil.copy(src, snap_manual)
            for p in m.pages:
                extra = os.path.join(os.path.dirname(src), p)
                if not os.path.isfile(extra):
                    die(f"{m.slug}: page not found: {extra}")
                shutil.copy(extra, os.path.join(snap, p))
            if m.images:
                img = os.path.join(root, m.rel(m.images).replace("/", os.sep))
                if not os.path.isdir(img):
                    die(f"{m.slug}: images dir not found: {img}")
                shutil.copytree(img, snap_images)
            print(f"   snapshot refreshed: snapshots/{m.slug}/")
    manual = snap_manual if os.path.isfile(snap_manual) else None
    images = snap_images if snap_images and os.path.isdir(snap_images) else None
    pages = {p: os.path.join(snap, p) for p in m.pages if os.path.isfile(os.path.join(snap, p))}
    return manual, images, pages


def page_slug(name: str) -> str:
    """Trellis.md -> trellis: the extra page's URL segment."""
    return re.sub(r"[^a-z0-9]+", "-", os.path.splitext(name)[0].lower()).strip("-")


# ── syncing into the site ────────────────────────────────────────────────────


def read_manual(m: Module, path: str | None) -> str:
    """The manual's markdown, minus any `omit:` sections; "" when there's none."""
    if not path:
        return ""
    if not os.path.isfile(path):
        die(f"{m.slug}: manual not found: {path}")
    with open(path, encoding="utf-8") as fh:
        body = fh.read()
    for title in m.omit:
        body = omit_section(body, title)
    return body


def omit_section(body: str, title: str) -> str:
    """Drop the section headed `title`, up to the next heading of its level or
    higher. Headings inside fenced code blocks are not headings."""
    lines = body.split("\n")
    out: list[str] = []
    skipping = 0  # level of the heading being dropped, 0 when keeping
    fence = False
    for line in lines:
        if line.lstrip().startswith("```"):
            fence = not fence
        hm = None if fence else re.match(r"^(#{1,6})\s+(.*?)\s*#*\s*$", line)
        if hm:
            level = len(hm.group(1))
            if skipping and level <= skipping:
                skipping = 0
            if not skipping and hm.group(2) == title:
                skipping = level
                continue
        if not skipping:
            out.append(line)
    if len(out) == len(lines):
        print(f"   ? omit: no section headed '{title}'")
    return "\n".join(out)


# ── PDFs ─────────────────────────────────────────────────────────────────────

BUILD_PDF = "--pdf" in sys.argv


def published_books(books: dict[str, dict], m: Module) -> dict[str, dict]:
    """The books whose PDFs the site offers: the manual's, each extra page's,
    and those that name one of those pages (`page:`)."""
    pages = {m.manual, *m.pages} if m.manual else set(m.pages)
    return {src: b for src, b in books.items() if src in pages or b.get("page") in pages}


def node_json(args: list[str]) -> object:
    import json
    out = subprocess.run(["node", PDF_TOOL, *args], capture_output=True, text=True)
    if out.returncode != 0:
        die(f"pdf.mjs {' '.join(args)}: {out.stderr.strip()}")
    return json.loads(out.stdout)


def pdfs(m: Module, root: str | None, bundle: str) -> dict[str, list[dict[str, str]]]:
    """Put the entry's PDFs in its page bundle; return {page source: [{file,
    kind}]}, the links each page shows. Empty when it has none to offer."""
    import json
    if not m.pdf or not m.manual:
        return {}
    snap_pdf = os.path.join(SNAPSHOT_DIR, m.slug, "pdf")
    books = None
    src_dir = None
    if root:
        manual = os.path.join(root, m.rel(m.manual).replace("/", os.sep))
        books_file = os.path.join(os.path.dirname(manual), "books.mjs")
        if os.path.isfile(books_file):
            src_dir = os.path.dirname(manual)
    if BUILD_PDF and src_dir:
        if not os.path.isdir(os.path.join(SITE, "tools", "docs", "node_modules")):
            die("PDFs need the builder: npm --prefix tools/docs install")
        books = published_books(node_json([os.path.join(src_dir, "books.mjs"), "--list"]), m)
        out_dir = snap_pdf if m.private else bundle
        if m.private:
            shutil.rmtree(snap_pdf, ignore_errors=True)
        os.makedirs(out_dir, exist_ok=True)
        env = dict(os.environ, OUTDIR=out_dir)
        print(f"   printing {len(books)} PDF(s)")
        proc = subprocess.run(["node", PDF_TOOL, os.path.join(src_dir, "books.mjs"), *books], env=env)
        if proc.returncode != 0:
            die(f"{m.slug}: the PDFs failed")
        if m.private:
            with open(os.path.join(snap_pdf, "books.json"), "w", encoding="utf-8") as fh:
                json.dump(books, fh, indent=1)
    elif m.private and os.path.isfile(os.path.join(snap_pdf, "books.json")):
        with open(os.path.join(snap_pdf, "books.json"), encoding="utf-8") as fh:
            books = json.load(fh)
    if not books:
        return {}
    if m.private:
        for b in books.values():
            f = os.path.join(snap_pdf, b["out"])
            if os.path.isfile(f):
                shutil.copy(f, os.path.join(bundle, b["out"]))
    links: dict[str, list[dict[str, str]]] = {}
    for src, b in books.items():
        if not os.path.isfile(os.path.join(bundle, b["out"])):
            continue
        links.setdefault(b.get("page") or src, []).append(
            {"file": f"/{m.slug}/{b['out']}", "kind": b["kind"]})
    return links


def pdf_front(links: list[dict[str, str]]) -> str:
    """The front matter lines that list a page's PDFs."""
    import json
    if not links:
        return ""
    return "pdfs:\n" + "".join(
        f"  - {{file: {json.dumps(l['file'])}, kind: {json.dumps(l['kind'])}}}\n" for l in links)


def page_title(path: str, name: str) -> str:
    """An extra page's title: its h1, else its file's name."""
    with open(path, encoding="utf-8") as fh:
        h1 = re.search(r"(?m)^#\s+(.+)$", fh.read())
    return (h1.group(1).strip() if h1 else page_slug(name)).replace('"', "'")


def q(s: str) -> str:
    """A YAML scalar: JSON's quoting is valid YAML."""
    import json
    return json.dumps(s, ensure_ascii=False)


def doc_front(docs: list[dict]) -> str:
    """The front matter that lists a product's documents (its manual first,
    then its other pages), for the Documentation block on its page."""
    if not docs:
        return ""
    out = "docs:\n"
    for d in docs:
        out += f"  - url: {q(d['url'])}\n    title: {q(d['title'])}\n    kind: {q(d['kind'])}\n"
        if d["pdfs"]:
            out += "    pdfs:\n" + "".join(
                f"      - {{file: {q(p['file'])}, kind: {q(p['kind'])}}}\n" for p in d["pdfs"])
    return out


def rebase_images(text: str, images: str | None) -> str:
    """A manual moved one level down (/x/ -> /x/manual/) reaches its images
    one level up: `images/…` and `./images/…` become `../images/…`."""
    if not images:
        return text
    img = images.rstrip("/")
    return re.sub(rf'(\]\(|src=["\'])(\./)?{re.escape(img)}/', rf"\g<1>../{img}/", text)


def link_sources(text: str, m: "Module") -> str:
    """A module's manual can point at files the site doesn't copy: its
    LICENSE, a developer's guide, a picture shared by the whole repo
    (../../images/). Those relative links go to GitHub instead: a picture to
    its raw file, anything else to its page. The manual's own images folder
    (copied beside the page) and links within the page stay as they are."""
    base = posixpath.dirname(m.rel(m.manual)) if m.manual else m.sub
    img = (m.images or "").rstrip("/")
    repo = f"https://github.com/{m.org}/{m.repo}"
    raw = f"https://raw.githubusercontent.com/{m.org}/{m.repo}/main"

    def target(url: str, picture: bool) -> str:
        if re.match(r"^([a-z][a-z0-9+.-]*:|#|/)", url, re.I):
            return url
        path, _, frag = url.partition("#")
        local = path[2:] if path.startswith("./") else path
        if img and (local == img or local.startswith(img + "/")):
            return url
        full = posixpath.normpath(posixpath.join(base, path))
        if full.startswith(".."):
            return url
        if picture:
            return f"{raw}/{full}"
        return f"{repo}/blob/main/{full}" + (f"#{frag}" if frag else "")

    text = re.sub(r"(!?)(\[[^\]]*\]\()([^)\s]+)",
                  lambda g: g.group(1) + g.group(2) + target(g.group(3), bool(g.group(1))), text)
    return re.sub(r"""\b(src|href)=(["'])([^"']+)\2""",
                  lambda g: f"{g.group(1)}={g.group(2)}{target(g.group(3), g.group(1) == 'src')}{g.group(2)}",
                  text)


# ── a product page's summary, from its manual ───────────────────────────────

def manual_sections(body: str) -> list[tuple[str, str]]:
    """[(## heading, its text)] of a manual, the part before the first `##`
    under the heading "". Headings inside fenced code are not headings."""
    out: list[tuple[str, list[str]]] = [("", [])]
    fence = False
    for line in body.split("\n"):
        if line.lstrip().startswith("```"):
            fence = not fence
        hm = None if fence else re.match(r"^##\s+(.*?)\s*#*\s*$", line)
        if hm:
            out.append((hm.group(1), []))
        else:
            out[-1][1].append(line)
    return [(h, "\n".join(t)) for h, t in out]


def prose(text: str, paras: int) -> str:
    """The first `paras` paragraphs of plain prose in a section: no pictures,
    HTML, headings, tables, code or rules."""
    out: list[str] = []
    for block in re.split(r"\n\s*\n", text):
        b = block.strip()
        if not b or b[0] in "<!#|`>" or re.match(r"^([-*+]\s|---|\d+\.)", b):
            continue
        out.append(re.sub(r"\s*\n\s*", " ", b))
        if len(out) == paras:
            break
    return "\n\n".join(out)


def bullets(text: str, limit: int = 8) -> list[str]:
    """A section's top-level bullet points (their first line each)."""
    items: list[str] = []
    for block in re.split(r"\n\s*\n", text):
        found = [mm.group(1) for mm in re.finditer(r"(?m)^[-*]\s+(.*\S)", block)]
        found = [f for f in found if "](#" not in f]  # a table of contents
        if found:
            items += found
        elif items:
            break  # the first list only
    return items[:limit]


def summary_front(body: str, name: str) -> str:
    """`intro:` (the overview's first paragraphs) and `highlights:` (its
    features list) for a product page with no landing of its own."""
    secs = manual_sections(body)
    intro = ""
    for h, t in secs[1:]:
        if re.match(r"(?i)(overview|introduction|what is)", h):
            intro = prose(t, 2)
            break
    if not intro:
        intro = prose(secs[0][1], 2)
    points: list[str] = []
    for h, t in secs[1:]:
        if re.match(r"(?i)features", h):
            points = bullets(t)
            break
    out = f"intro: {q(intro)}\n" if intro else ""
    if points:
        out += "highlights:\n" + "".join(f"  - {q(p)}\n" for p in points)
    return out


def write_page(path: str, front: str, body: str = "") -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(f"---\n{front}---\n\n{body}")


def sync_controller(m: Module, root: str | None) -> None:
    """A controller's (or software's) pages. content/<slug>/ is the product
    page, /<slug>/, which shows it off and lists its documents; its bundle
    holds the manual's images and the PDFs. The manual is /<slug>/manual/
    and each extra page /<slug>/<page>/, bundles of their own
    (content/<slug>.<page>/: a leaf bundle's other .md files would be
    resources, not pages) that reach the images one level up."""
    out_dir = os.path.join(SITE, "content", m.slug)
    os.makedirs(out_dir, exist_ok=True)
    manual, images, pages = sources(m, root)
    printed = pdfs(m, root, out_dir)
    data = "software" if m.software else "controllers"
    if images:
        shutil.copytree(images, os.path.join(out_dir, m.images.rstrip("/")))
    elif manual and m.images and not m.private:
        die(f"{m.slug}: images dir not found under {root}")

    # The documents, the manual first: {file name: (source path, url segment)}.
    manual_name = posixpath.basename(m.manual) if m.manual else None
    docs: dict[str, str] = {}
    if manual:
        docs[manual_name] = manual
    docs.update(pages)
    seg = {n: ("manual" if n == manual_name else page_slug(n)) for n in docs}

    # the PDFs sit in the product's bundle, one level up from a document
    outs = {posixpath.basename(l["file"]) for ls in printed.values() for l in ls}

    def relink(text: str) -> str:
        for n in docs:
            text = re.sub(rf"\]\({re.escape(n)}(#[^)]*)?\)",
                          lambda mm, n=n: f"](../{seg[n]}/{mm.group(1) or ''})", text)
        for o in outs:
            text = re.sub(rf"(\]\(|href=[\"'])(\./)?{re.escape(o)}", rf"\g<1>../{o}", text)
        return text

    listed: list[dict] = []
    for i, (name, path) in enumerate(docs.items()):
        if name == manual_name:
            text = read_manual(m, path)
            title = f"{m.name} manual"
        else:
            with open(path, encoding="utf-8") as fh:
                text = fh.read()
            title = page_title(path, name)
        text = relink(rebase_images(text, m.images))
        links = printed.get(m.manual if name == manual_name else name, [])
        kind = links[0]["kind"] if links else ("Manual" if name == manual_name else "Guide")
        url = f"/{m.slug}/{seg[name]}/"
        front = (f"title: {q(title)}\nslug: {m.slug}\ntype: controllers\nlayout: doc\n"
                 f"data: {data}\nurl: {url}\ndoc: true\nlabel: {q(kind)}\nweight: {i + 1}\n"
                 f"{pdf_front(links)}")
        write_page(os.path.join(SITE, "content", f"{m.slug}.{seg[name]}", "index.md"), front, text)
        listed.append({"url": url, "title": title, "kind": kind, "pdfs": links})
        print(f"   + page {url} from {name}")

    front = (f"title: {q(m.name)}\nslug: {m.slug}\ntype: controllers\ndata: {data}\n"
             f"url: /{m.slug}/\n{doc_front(listed)}")
    write_page(os.path.join(out_dir, "index.md"), front)


def sync(m: Module, root: str | None) -> None:
    """A module's product page, /modules/<slug>/ (content/modules/<slug>/:
    a summary taken from its manual), and the manual, /modules/<slug>/manual/
    (content/modules/<slug>.manual/). The images go to static/, beside the
    product page, where the manual reaches them one level up."""
    out_dir = os.path.join(SITE, "content", "modules", m.slug)

    # 1. Manual body -> Hugo page. Hugo does not interpret {{ }} in content
    #    (only explicit shortcodes), so no escaping dance is needed.
    manual, images, _ = sources(m, root)
    if m.manual and not m.private and not manual:
        die(f"{m.slug}: no source for the manual")
    body = read_manual(m, manual)

    front = f"title: {q(m.name)}\nslug: {m.slug}\n"
    if body.strip():
        url = f"/modules/{m.slug}/manual/"
        front += summary_front(body, m.name)
        front += doc_front([{"url": url, "title": f"{m.name} manual", "kind": "Manual", "pdfs": []}])
        write_page(os.path.join(SITE, "content", "modules", f"{m.slug}.manual", "index.md"),
                   f"title: {q(m.name + ' manual')}\nslug: {m.slug}\ntype: modules\nlayout: doc\n"
                   f"url: {url}\ndoc: true\nlabel: \"Manual\"\nweight: 1\n",
                   rebase_images(body if m.private else link_sources(body, m), m.images))
    write_page(os.path.join(out_dir, "index.md"), front)

    # 2. Manual images. Served from static/ at the same URL the page uses, so
    #    relative refs like ./images/Front.png resolve. The source folder name
    #    is kept verbatim — modules spell it differently (images/, Images/) and
    #    Pages serves case-sensitive URLs.
    if images:
        if not os.path.isdir(images):
            die(f"{m.slug}: images dir not found: {images}")
        dest = os.path.join(SITE, "static", "modules", m.slug, m.images.rstrip("/"))
        shutil.copytree(images, dest)

    # 3. Catalog-card panel (a module with a committed `image:` has none).
    if m.needs_panel:
        if not root:
            die(f"{m.slug}: no checkout to take the panel from; give it an `image:`")
        panel_src = os.path.join(root, m.rel(m.panel).replace("/", os.sep))
        if not os.path.isfile(panel_src):
            die(f"{m.slug}: panel image not found: {panel_src}")
        ext = os.path.splitext(panel_src)[1]
        shutil.copy(panel_src, os.path.join(SITE, "static", "panels", f"{m.slug}{ext}"))


def main() -> None:
    modules = [Module(e) for e in parse_modules(DATA_FILE)]
    if os.path.isfile(CONTROLLERS_FILE):
        modules += [Module(e, controller=True) for e in parse_modules(CONTROLLERS_FILE)]
    if os.path.isfile(SOFTWARE_FILE):
        modules += [Module(e, software=True) for e in parse_modules(SOFTWARE_FILE)]
    live = [m for m in modules if not m.draft]
    for m in modules:
        if m.draft:
            # A draft's repo may not even be public yet, so don't touch it.
            print(f"-- {m.name} ({m.slug}) [draft — skipped]")

    # Group by repo so a monorepo is cloned once, with one sparse checkout
    # covering every module it holds.
    by_repo: dict[str, list[Module]] = {}
    for m in live:
        by_repo.setdefault(m.repo, []).append(m)

    roots = {repo: repo_root(repo, mods) for repo, mods in by_repo.items()}

    # Fresh start so removed modules / renamed images never linger.
    for d in ("content/modules", "static/modules", "static/panels"):
        shutil.rmtree(os.path.join(SITE, d), ignore_errors=True)
    for m in modules:
        if m.controller:
            shutil.rmtree(os.path.join(SITE, "content", m.slug), ignore_errors=True)
            # and its extra pages' bundles, content/<slug>.<page>/
            content = os.path.join(SITE, "content")
            for d in os.listdir(content) if os.path.isdir(content) else []:
                if d.startswith(m.slug + "."):
                    shutil.rmtree(os.path.join(content, d), ignore_errors=True)
    os.makedirs(os.path.join(SITE, "static", "panels"), exist_ok=True)

    for m in live:
        print(f"-> {m.name} ({m.slug}) from {m.repo}/{m.sub}".rstrip("/"))
        if m.controller:
            sync_controller(m, roots[m.repo])
        else:
            sync(m, roots[m.repo])

    print(f"Synced {len(live)} module(s) and controller(s) from {len(by_repo)} repo(s).")


if __name__ == "__main__":
    main()
