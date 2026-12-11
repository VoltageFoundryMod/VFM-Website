// The printed manuals of every Voltage Foundry Modular project (achene,
// parterre, greenhouse, ...), made from the Markdown the website publishes:
// Markdown -> a print-styled page -> Paged.js (pages, running footers,
// contents with page numbers) in a headless Chromium -> a PDF.
//
//   npm --prefix tools/docs install                      (once)
//   node tools/docs/pdf.mjs <dir>/books.mjs [Source.md ...]  (none: every book)
//   node tools/docs/pdf.mjs <dir>/books.mjs --list           (the books, as JSON)
//
// Each project keeps its manuals, and a books.mjs beside them that says what
// they become (see README.md here): its name, its colours, a cover drawing,
// and its books, Source.md -> file.pdf. The PDFs are written next to the
// Markdown, or into OUTDIR=dir; OUT=file.pdf for a single book (the usual
// file may be open, and locked, in a viewer).
//
// The Markdown stays the source: the website shows the same files, so
// nothing here may need markup GitHub or the site can't render. What the
// PDF adds is drawn from plain Markdown:
//   - the cover: the h1, an italic tagline line under it if there is one
//     (also the back cover's), and the paragraph after, over the project's
//     drawing; the picture under them opens the first page;
//   - contents from the h2s and h3s;
//   - "> **Note:** ..." (also Tip, Warning, Status) becomes a callout;
//   - an h4 followed by a lone picture becomes a card, picture beside text
//     (a screen and its parameters);
//   - pictures under images/screens/ get an OLED's black bezel;
//   - "## Foreword" is set as a letter on its own page, with its last
//     picture beside the sign-off; every book gets a back cover;
//   - "<!-- pagebreak -->" starts a new page; a heading never ends a page
//     on its own (it's kept with the block after it);
//   - "<!-- wide -->" puts the picture after it (a map, say) on a page of
//     its own, turned a quarter to be read with the book turned (Paged.js
//     prints every page at one size, so it can't be a landscape page);
//   - "<!-- include: path -->" pulls in another Markdown file (path relative
//     to the including file), its headings moved down a level. It's an HTML
//     comment, so the site and GitHub skip it: put a link beside it for them.
//     greenhouse's manual comes into achene's and parterre's this way, so
//     it's written once. "only=<heading's id>" takes just that section of
//     the file; "without=grid" leaves out what the file marks
//     "<!-- if: grid -->" ... "<!-- end if -->".
//   - a book marked `sheet` (a cheat sheet) has no cover, contents or back
//     cover: landscape pages, its h1 a title line, smaller type.
//
// Chromium: CHROMIUM=/path/to/chrome, else the newest Playwright one, else
// Chrome or Edge. PREVIEW=dir also saves each page as a PNG, for proofing.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { marked } from "marked";
import { chromium } from "playwright-core";

const here = path.dirname(fileURLToPath(import.meta.url));

const configFile = process.argv[2];
if (!configFile || !configFile.endsWith(".mjs")) {
  console.error("usage: node pdf.mjs <dir>/books.mjs [Source.md ...]");
  process.exit(1);
}
const docDir = path.dirname(path.resolve(configFile));
const project = (await import(pathToFileURL(path.resolve(configFile)).href)).default;
const BOOKS = project.books ?? {};
// --list: the books as JSON, for the website's sync (which PDF is whose page)
if (process.argv[3] === "--list") {
  const list = Object.fromEntries(
    Object.entries(BOOKS).map(([src, b]) => [src, { out: b.out, kind: b.kind, page: b.page ?? null }]),
  );
  console.log(JSON.stringify(list));
  process.exit(0);
}
const names = process.argv.slice(3);
for (const n of names)
  if (!BOOKS[n]) {
    console.error(`unknown source ${n}; one of: ${Object.keys(BOOKS).join(", ")}`);
    process.exit(1);
  }
const todo = names.length ? names : Object.keys(BOOKS);
if (process.env.OUT && todo.length > 1) {
  console.error("OUT= names one file: give one source");
  process.exit(1);
}
// the drawing on a cover: the book's, else the project's, else its picture
const drawingOf = (book) => {
  const c = book.cover ?? project.cover;
  if (typeof c === "function") return c();
  if (typeof c === "string") return c;
  return project.back ? `<img src="${project.back}" alt="">` : "";
};

function findChromium() {
  if (process.env.CHROMIUM) return process.env.CHROMIUM;
  const caches = [
    path.join(os.homedir(), ".cache/ms-playwright"),
    path.join(process.env.LOCALAPPDATA ?? "", "ms-playwright"),
    path.join(os.homedir(), "Library/Caches/ms-playwright"),
  ];
  const inBuild = [
    "chrome-win64/chrome.exe",
    "chrome-win/chrome.exe",
    "chrome-linux/chrome",
    "chrome-mac/Chromium.app/Contents/MacOS/Chromium",
  ];
  for (const cache of caches) {
    if (!fs.existsSync(cache)) continue;
    const builds = fs
      .readdirSync(cache)
      .filter((d) => /^chromium-\d+$/.test(d))
      .sort((a, b) => Number(b.split("-")[1]) - Number(a.split("-")[1]));
    for (const b of builds)
      for (const exe of inBuild)
        if (fs.existsSync(path.join(cache, b, exe)))
          return path.join(cache, b, exe);
  }
  const system = [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/chromium",
    "/usr/bin/google-chrome",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ];
  const found = system.find((p) => fs.existsSync(p));
  if (found) return found;
  throw new Error(
    "no Chromium found: set CHROMIUM=/path/to/chrome (or: npx playwright install chromium)",
  );
}

// "<!-- include: ../../greenhouse/docs/manual/Manual.md -->": the file's
// Markdown, headings one level down per include (its h1 is a chapter here), its relative
// pictures and links pointing at their real place. A missing file is a
// warning, not an error: the include is optional until that manual exists.
//
// "without=grid" (or "without=grid,other") leaves out what the included
// file marks as another device's: the lines from "<!-- if: grid -->" to
// "<!-- end if -->", in files it includes too.
function expandIncludes(md, fromDir, depth = 0, without = []) {
  const re = /^<!--\s*include:\s*(\S+)((?:\s+\w+=[\w,-]+)*)\s*-->\s*$/gm;
  return md.replace(re, (_, rel, opts) => {
    const opt = (k) => new RegExp(`\\b${k}=([\\w,-]+)`).exec(opts)?.[1];
    const skip = opt("without");
    const only = opt("only");
    const file = path.resolve(fromDir, rel);
    if (depth > 3 || !fs.existsSync(file)) {
      console.warn(`include skipped (not found): ${rel}`);
      return "";
    }
    const drop = [...without, ...(skip ? skip.split(",") : [])];
    const dir = path.dirname(file);
    let inFence = false;
    let dropping = false;
    let lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
    if (only) {
      // just one section: its heading (by GitHub's id) and what's under it
      const id = (t) => t.trim().toLowerCase().replace(/[^\w\- ]+/g, "").replace(/ /g, "-");
      const start = lines.findIndex((l) => /^#{1,6} /.test(l) && id(l.replace(/^#+ /, "")) === only);
      if (start < 0) {
        console.warn(`include: no section ${only} in ${rel}`);
        lines = [];
      } else {
        const level = /^(#+)/.exec(lines[start])[1].length;
        let end = start + 1;
        while (end < lines.length && !(/^(#+) /.test(lines[end]) && /^(#+)/.exec(lines[end])[1].length <= level)) end++;
        lines = lines.slice(start, end);
      }
    }
    const body = lines
      .filter((line) => {
        const m = /^<!--\s*(if:\s*([\w-]+)|end if)\s*-->\s*$/.exec(line);
        if (m) {
          if (m[2]) dropping = drop.includes(m[2]);
          else dropping = false;
          return false;
        }
        return !dropping;
      })
      .map((line) => {
        if (/^(```|~~~)/.test(line)) inFence = !inFence;
        if (inFence) return line;
        // one level down per include, so a file included by an included
        // file sits inside it (capped at h6)
        const h = /^(#{1,6}) /.exec(line);
        if (h)
          line =
            "#".repeat(Math.min(6, h[1].length + depth + 1)) +
            line.slice(h[1].length);
        return line.replace(
          /(\]\()(?![a-z]+:|#|\/)([^)\s]+)/gi,
          (m, open, target) =>
            open + pathToFileURL(path.join(dir, target)).href,
        );
      })
      .join("\n");
    // a marker before a whole included manual, so it starts on a new page
    // (one section of a file, `only=`, runs on where it's included)
    const mark = depth === 0 && !only ? '\n<div class="included"></div>\n\n' : "";
    return mark + expandIncludes(body, dir, depth + 1, drop);
  });
}

// Which build this is, for the cover: the date and the commit.
function edition() {
  const date = new Date().toISOString().slice(0, 10);
  try {
    const rev = execFileSync(
      "git",
      ["-C", docDir, "describe", "--always", "--dirty"],
      {
        encoding: "utf8",
      },
    ).trim();
    return `${date} · ${rev}`;
  } catch {
    return date;
  }
}

// Runs in the page before Paged.js lays it out: the cover, the contents,
// callouts, cards and screens, all from the plain Markdown's HTML.
function shape({ kind, drawing, caption: figure, look, edition, sheet, back: backPic, what, site }) {
  const slug = (t) =>
    t
      .trim()
      .toLowerCase()
      .replace(/[^\w\- ]+/g, "")
      .replace(/ /g, "-");
  const used = new Map();
  for (const h of document.querySelectorAll("h1, h2, h3, h4")) {
    let id = slug(h.textContent);
    const n = used.get(id) ?? 0;
    used.set(id, n + 1);
    h.id = n ? `${id}-${n}` : id; // GitHub's ids, so links between sections work
  }
  // Paged.js looks targets up as CSS selectors, and "#1-step" isn't one: an id
  // that starts with a digit gets a prefix, and so do the links to it.
  for (const h of document.querySelectorAll("[id]")) {
    if (!/^\d/.test(h.id)) continue;
    const old = h.id;
    h.id = `s-${old}`;
    for (const a of document.querySelectorAll(`a[href="#${old}"]`))
      a.setAttribute("href", `#${h.id}`);
  }

  // The cover: a plate with the drawing, the title and the line under it.
  // The picture under them stays where it is, opening the first page. (A
  // cheat sheet has none of the book's dressing: its h1 is its title line.)
  const h1 = document.querySelector("h1");
  const book = !sheet;
  const cover = document.createElement("section");
  cover.className = look ? `cover ${look}` : "cover";
  // a title longer than a name or two: smaller, its caption out of the way
  if (h1 && h1.textContent.trim().length > 16) cover.classList.add("long");
  if (book) h1.before(cover);
  const plate = document.createElement("div");
  plate.className = "plate";
  plate.innerHTML = drawing;
  const caption = document.createElement("p");
  caption.className = "caption";
  caption.innerHTML = `fig. 1 &nbsp;${figure}`;
  const words = document.createElement("div");
  words.className = "words";
  const label = document.createElement("p");
  label.className = "kind";
  label.textContent = kind;
  if (book) words.append(label, h1);
  cover.append(plate, caption, words);
  // An italic line right under the title is the book's tagline: on the
  // cover over the description, and on the back cover.
  let n = cover.nextElementSibling;
  let tagline = "";
  if (
    book &&
    n?.tagName === "P" &&
    n.children.length === 1 &&
    n.firstElementChild.tagName === "EM" &&
    n.textContent.trim() === n.firstElementChild.textContent.trim()
  ) {
    tagline = n.textContent.trim();
    n.className = "tagline";
    words.append(n);
    n = cover.nextElementSibling;
  }
  if (book && n?.tagName === "P" && !n.querySelector("img")) {
    n.className = "subtitle";
    words.append(n);
  }
  // the photo filter's definition rides on the cover: alone at the top of
  // the page, Paged.js would give it a blank page of its own
  const defs = document.getElementById("defs");
  if (defs) cover.append(defs);

  // Contents: every h2, and the h3s under it.
  const toc = document.createElement("nav");
  toc.className = "toc";
  toc.innerHTML = "<div class='toc-title'>Contents</div>"; // not an h2: it isn't a chapter
  const list = document.createElement("ol");
  let sub = null;
  for (const h of document.querySelectorAll("h2, h3")) {
    if (h.closest(".cover") || h.classList.contains("toc-title")) continue;
    const li = document.createElement("li");
    li.className = h.tagName.toLowerCase();
    li.innerHTML = `<a href="#${h.id}"><span class="t">${h.textContent}</span></a>`;
    if (h.tagName === "H2") {
      list.append(li);
      sub = null;
    } else {
      if (!sub) {
        sub = document.createElement("ol");
        (list.lastElementChild ?? list).append(sub);
      }
      sub.append(li);
    }
  }
  toc.append(list);
  if (book) cover.after(toc);
  else cover.remove();

  // Callouts: a quote that starts with **Note:**, **Tip:**, **Warning:** or **Status...**
  for (const q of document.querySelectorAll("blockquote")) {
    const first = q.querySelector("p > strong:first-child");
    const m =
      first && /^(note|tip|warning|caution|status)\b/i.exec(first.textContent);
    if (!m) continue;
    const type =
      m[1].toLowerCase() === "caution" ? "warning" : m[1].toLowerCase();
    q.classList.add("callout", `callout-${type}`);
  }

  // The foreword: an "## Foreword" chapter becomes a page of its own, set
  // like a letter (a narrower column to the right, the cover's serif, a
  // sprig of the cover's drawing over it). A picture followed by the last
  // paragraph is the sign-off: the words left, the picture beside them,
  // toned to the book's colours.
  const fw = [...document.querySelectorAll("h2")].find((h) =>
    /^foreword$/i.test(h.textContent.trim()),
  );
  if (fw) {
    const section = document.createElement("section");
    section.className = "foreword";
    fw.before(section);
    const sprig = document.createElement("div");
    sprig.className = "sprig";
    sprig.innerHTML = drawing;
    section.append(sprig, fw);
    while (
      section.nextElementSibling &&
      section.nextElementSibling.tagName !== "H2"
    ) {
      const e = section.nextElementSibling;
      // the opening drawing and the status note belong to the manual, not
      // the letter: stop at them
      if (e.tagName === "P" && e.querySelector('img[src$=".svg"]')) break;
      if (e.tagName === "BLOCKQUOTE") break;
      section.append(e);
    }
    // a drop cap: Paged.js drops ::first-letter, so the letter gets a span
    const first = section.querySelector(":scope > p");
    const text =
      first &&
      [...first.childNodes].find((n) => n.nodeType === 3 && n.data.trim());
    if (text) {
      const at = text.data.search(/\S/);
      const cap = document.createElement("span");
      cap.className = "dropcap";
      cap.textContent = text.data[at];
      text.data = text.data.slice(at + 1);
      first.prepend(cap);
    }
    const pics = [...section.querySelectorAll(":scope > p")].filter(
      (p) =>
        p.children.length === 1 &&
        p.firstElementChild.tagName === "IMG" &&
        p.textContent.trim() === "",
    );
    const pic = pics.at(-1);
    if (pic && pic.nextElementSibling?.tagName === "P") {
      const words = pic.nextElementSibling;
      const signoff = document.createElement("div");
      signoff.className = "signoff";
      pic.before(signoff);
      signoff.append(words, pic);
    }
  }

  // The back cover: the panel drawing, the tagline (from the cover), who makes it.
  const back = document.createElement("section");
  back.className = "backcover";
  back.innerHTML = `${backPic ? `<img src="${backPic}" alt="">` : ""}
${tagline ? `<p class="tagline">${tagline}</p>` : ""}
<p class="what">${what}</p>
<footer><span>Voltage Foundry Modular / glassgarden<span style='color: #d9a441;'>.</span> · ${site}</span><span>${edition}</span></footer>`;
  if (book) document.body.append(back);

  // Short tables stay whole; long ones may split between rows.
  for (const t of document.querySelectorAll("table"))
    if (t.querySelectorAll("tbody tr").length <= 8) t.classList.add("short");

  // Raster pictures (screenshots) print at their pixel size at 150 dpi, so
  // a small one stays small; never wider than the page.
  for (const img of document.querySelectorAll("img")) {
    if (/\.svg$/i.test(img.getAttribute("src") ?? "") || !img.naturalWidth)
      continue;
    img.style.width = `${((img.naturalWidth / 150) * 25.4).toFixed(1)}mm`;
    img.style.maxHeight = "none";
  }

  // Screens: pictures of the OLED get its bezel.
  for (const img of document.querySelectorAll("img")) {
    if (/(^|\/)screens\//.test(img.getAttribute("src") ?? ""))
      img.classList.add("screen");
  }

  // Cards: an h4 and the picture that follows it, side by side, with the
  // text up to the next heading.
  const lonePicture = (e) =>
    e.tagName === "P" &&
    e.children.length === 1 &&
    e.firstElementChild.tagName === "IMG" &&
    e.textContent.trim() === "";
  for (const h4 of [...document.querySelectorAll("h4")]) {
    const pic = h4.nextElementSibling;
    if (!pic || !lonePicture(pic)) continue;
    const card = document.createElement("div");
    card.className = "card";
    const picBox = document.createElement("div");
    picBox.className = "pic";
    const text = document.createElement("div");
    text.className = "text";
    h4.before(card);
    picBox.append(pic);
    text.append(h4);
    let e = card.nextElementSibling;
    while (
      e &&
      !/^(H1|H2|H3|H4|HR)$/.test(e.tagName) &&
      !e.classList.contains("card")
    ) {
      const next = e.nextElementSibling;
      text.append(e);
      e = next;
    }
    card.append(picBox, text);
  }

  // "<!-- pagebreak -->" in the Markdown: a new page here (the site and
  // GitHub skip it, it's a comment).
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_COMMENT,
  );
  const breaks = [];
  const wides = [];
  while (walker.nextNode()) {
    if (/^\s*pagebreak\s*$/i.test(walker.currentNode.data))
      breaks.push(walker.currentNode);
    if (/^\s*wide\s*$/i.test(walker.currentNode.data))
      wides.push(walker.currentNode);
  }
  // "<!-- wide -->": the next block on a page of its own, turned
  for (const c of wides) {
    let e = c.nextSibling;
    while (e && e.nodeType !== 1) e = e.nextSibling;
    c.remove();
    if (!e) continue;
    const div = document.createElement("div");
    div.className = "wide";
    e.before(div);
    div.append(e);
  }
  for (const c of breaks) {
    const div = document.createElement("div");
    div.className = "pagebreak";
    c.replaceWith(div);
  }

  // Keep a heading with what follows it: the heading (and any headings right
  // under it) and the next block go in one box that doesn't split, so no
  // heading is left alone at the foot of a page. Paged.js doesn't keep
  // break-after: avoid on its own. Only blocks that fit a page go in: a long
  // table or list stays out (the heading may still be stranded before one).
  const isHeading = (e) => /^H[2-6]$/.test(e?.tagName ?? "");
  const fits = (e) => {
    if (!e) return false;
    if (e.tagName === "TABLE") return e.classList.contains("short");
    if (e.tagName === "UL" || e.tagName === "OL") return e.children.length <= 4;
    return (
      ["P", "PRE", "BLOCKQUOTE", "DIV"].includes(e.tagName) &&
      !e.classList.contains("pagebreak") &&
      !e.classList.contains("included")
    );
  };
  for (const h of [...document.querySelectorAll("h2, h3, h4, h5, h6")]) {
    if (h.closest(".cover, .toc, .keep, .card, .foreword")) continue;
    const group = [h];
    let n = h.nextElementSibling;
    while (isHeading(n)) {
      group.push(n);
      n = n.nextElementSibling;
    }
    if (fits(n)) group.push(n);
    if (group.length < 2) continue;
    const keep = document.createElement("div");
    keep.className = "keep";
    h.before(keep);
    keep.append(...group);
  }
}

async function build(srcName) {
  const book = BOOKS[srcName];
  const out = process.env.OUT
    ? path.resolve(process.env.OUT)
    : path.join(process.env.OUTDIR ? path.resolve(process.env.OUTDIR) : docDir, book.out);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  // the project's colours over the house ones, then its own rules
  const colours = Object.entries(project.colours ?? {})
    .map(([k, v]) => `--${k}: ${v};`)
    .join(" ");
  const extraCss = project.css ? fs.readFileSync(path.join(docDir, project.css), "utf8") : "";
  const baseCss =
    fs.readFileSync(path.join(here, "print.css"), "utf8") +
    (colours ? `\n:root { ${colours} }\n` : "") +
    extraCss;
  // (a sheet's pages are landscape: Paged.js takes the page size from the
  // first @page rule only, so it's changed there, not overridden later)
  const css = book.sheet
    ? baseCss.replace(/size: A4;\s*margin: [^;]+;/, "size: A4 landscape; margin: 10mm 12mm 12mm;")
    : baseCss;
  const md = expandIncludes(
    fs.readFileSync(path.join(docDir, srcName), "utf8"),
    docDir,
  );
  const pagedJs = pathToFileURL(
    path.join(here, "node_modules/pagedjs/dist/paged.polyfill.js"),
  ).href;

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<base href="${pathToFileURL(docDir + "/").href}">
<title>${project.name} · ${book.kind}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&family=JetBrains+Mono:wght@400;700&family=Space+Grotesk:wght@500;700&family=Fraunces:opsz,wght@9..144,300;9..144,400&display=swap">
<style>${css}</style>
<script>window.PagedConfig = { auto: false };</script>
<script src="${pagedJs}"></script>
<style>@page { @bottom-left { content: "${project.name} · ${book.kind} · " string(chapter, first); } }
@page toc { @bottom-left { content: "${project.name} · ${book.kind}"; } }
${book.sheet ? `@page { @bottom-left { content: "${project.name} · ${book.kind}"; } @bottom-right { content: "${edition()}"; } }` : ""}</style>
</head><body${book.sheet ? ' class="sheet"' : ""}>
<svg id="defs" width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="plate" color-interpolation-filters="sRGB">
  <feColorMatrix type="saturate" values="0" result="grey"/>
  <feComponentTransfer in="grey" result="tone">
    <feFuncR type="table" tableValues="0.29 0.62 0.953"/>
    <feFuncG type="table" tableValues="0.165 0.52 0.925"/>
    <feFuncB type="table" tableValues="0.314 0.56 0.847"/>
  </feComponentTransfer>
  <feComposite in="tone" in2="SourceGraphic" operator="arithmetic" k1="0" k2="0.7" k3="0.3" k4="0"/>
</filter></svg>
${marked.parse(md)}
</body></html>`;

  const tmp = path.join(here, ".print.html");
  fs.writeFileSync(tmp, html);
  const browser = await chromium.launch({ executablePath: findChromium() });
  try {
    const page = await browser.newPage();
    page.on("pageerror", (e) => console.error("page:", e.message));
    await page.goto(pathToFileURL(tmp).href, { waitUntil: "networkidle" });
    await page.evaluate(shape, {
      kind: book.kind,
      drawing: drawingOf(book),
      caption: book.caption ?? project.caption ?? project.name,
      back: project.back ?? "",
      what: project.what ?? project.name,
      site: project.site ?? "vfmod.com",
      look: book.look ?? project.look,
      edition: edition(),
      sheet: !!book.sheet,
    });
    await page.evaluate(() => document.fonts.ready);
    const pages = await page.evaluate(async () => {
      const flow = await window.PagedPolyfill.preview();
      return flow.total;
    });
    await page.pdf({
      path: out,
      preferCSSPageSize: true,
      printBackground: true,
      outline: true,
      tagged: true,
    });
    // PREVIEW=dir: each page as a PNG too, to proof without a PDF viewer
    if (process.env.PREVIEW) {
      const dir = path.resolve(process.env.PREVIEW);
      fs.mkdirSync(dir, { recursive: true });
      const sheets = await page.$$(".pagedjs_page");
      for (let i = 0; i < sheets.length; i++)
        await sheets[i].screenshot({
          path: path.join(dir, `page-${String(i + 1).padStart(2, "0")}.png`),
        });
    }
    console.log(
      `${path.relative(process.cwd(), out)}: ${pages} pages, ${Math.round(fs.statSync(out).size / 1024)} KB`,
    );
  } finally {
    await browser.close();
    fs.rmSync(tmp, { force: true });
  }
}

for (const n of todo) await build(n);
