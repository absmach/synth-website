// Checks the built site, not the source: run `pnpm build` first.
// Usage: node scripts/check-showcase.mjs
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { renderVersion } from "../src/data/render-version.mjs";

const root = new URL("..", import.meta.url).pathname;
const failures = [];
const fail = (msg) => failures.push(msg);

const { stories } = await import(join(root, "src/data/showcase-stories.ts")).catch(() => ({ stories: {} }));
const { facts } = await import(join(root, "src/data/showcase-facts.ts")).catch(() => ({ facts: {} }));
const { extras } = await import(join(root, "src/data/showcase-extras.ts")).catch(() => ({ extras: {} }));
const { statuses } = await import(join(root, "src/data/showcase-status.ts")).catch(() => ({ statuses: {} }));
const { boards, boardPhoto, topView } = await import(join(root, "src/data/showcase.ts")).catch((e) => {
  fail(`src/data/showcase.ts could not be loaded: ${e.code ?? e.message}`);
  return { boards: [] };
});
if (boards.length === 0) fail("no showcase boards are defined");

const text = (v) => typeof v === "string" && v.trim().length > 0;
const list = (v) => Array.isArray(v) && v.length > 0;
const read = (p) => (existsSync(p) ? readFileSync(p, "utf8") : null);

function currentRender(url) {
  const { pathname, searchParams } = new URL(url, "https://synth.absmach.eu");
  const file = join(root, "dist", pathname);
  if (!existsSync(file)) return false;
  return searchParams.get("v") === renderVersion(file);
}

const gallery = read(join(root, "dist/showcase/index.html"));
if (!gallery) fail("Missing board showcase");
const home = read(join(root, "dist/index.html"));
for (const path of home?.matchAll(/src="(\/images\/renders\/[^"]+)"/g) ?? []) {
  if (!currentRender(path[1])) fail(`Missing homepage render: ${path[1]}`);
}
if (home && !home.includes('href="/showcase/"')) fail("Homepage must link to the showcase");
if (home === null) fail("dist/index.html missing: run `pnpm build` first");
else if (!home.includes('class="menu-toggle"') || !home.includes('aria-controls="primary-nav"')) fail("home page has no mobile menu toggle");

for (const b of boards) {
  const where = `board "${b.slug}"`;
  for (const k of ["slug", "title", "tagline", "whatItDoes", "summary", "model", "renderAlt", "schematicAlt"]) {
    if (!text(b[k])) fail(`${where}: "${k}" is empty`);
  }
  const storyPath = join(root, "src/data/stories", `${b.slug}.md`);
  const storyText = existsSync(storyPath) ? readFileSync(storyPath, "utf8") : "";
  if (!storyText.startsWith("# ")) fail(`${where}: src/data/stories/${b.slug}.md is missing or does not start with a "# " headline`);
  if (/editorial|I'd |I would /.test(storyText)) fail(`${where}: the story file reads like an editor's note, not page copy`);
  if (!text(facts[b.slug]?.use)) fail(`${where}: no "built for / good to know" text (use) in src/data/showcase-facts.ts`);
  // The generated files (3D model, SVGs, render) were made from one version of the board. The board files come from the Synth
  // default branch, so a change there means those generated files, and the numbers the page quotes, are out of date.
  {
    const spec = existsSync(join(root, "src/data/sources", `${b.slug}.json`)) ? JSON.parse(readFileSync(join(root, "src/data/sources", `${b.slug}.json`), "utf8")) : null;
    for (const [rel, want] of Object.entries(spec?.derived_from ?? {})) {
      const f = join(root, "public/showcase", b.slug, rel);
      if (!existsSync(f)) fail(`${where}: ${rel} is missing, so the generated files cannot be checked against it`);
      else if (createHash("sha256").update(readFileSync(f)).digest("hex") !== want) fail(`${where}: ${rel} changed in the Synth repository since this page's 3D model, SVGs and numbers were made from it. Regenerate them, check the page's claims, then update derived_from in src/data/sources/${b.slug}.json`);
    }
  }
  if (!extras[b.slug]) fail(`${where}: no category, source excerpt and findings in src/data/showcase-extras.ts`);
  if (!list(facts[b.slug]?.glance)) fail(`${where}: no "at a glance" facts in src/data/showcase-facts.ts`);
  for (const bd of facts[b.slug]?.budgets ?? []) {
    for (const row of bd.rows) if (!(Number.isFinite(row.value) && Number.isFinite(row.limit) && row.limit > 0)) fail(`${where}: budget row "${row.label}" needs a number and a positive limit`);
  }
  
  if (!text(stories[b.slug]?.starter) || !list(stories[b.slug]?.variations)) fail(`${where}: no story (starting prompt and variations) in src/data/showcase-stories.ts`);
  if (!Array.isArray(b.layers) || b.layers.length < 1) fail(`${where}: expected at least one copper layer`);
  for (const l of b.layers ?? []) {
    for (const k of ["id", "label", "file", "alt", "note"]) if (!text(l[k])) fail(`${where}: layer "${l.id}" has an empty "${k}"`);
  }
  for (const k of ["stats", "tools", "files", "parts"]) {
    if (!list(b[k])) fail(`${where}: "${k}" is empty`);
  }
  if (text(b.whatItDoes) && b.whatItDoes.length > 400) fail(`${where}: "whatItDoes" is ${b.whatItDoes.length} characters; keep it to a few plain sentences (400 at most)`);
  if (!text(b.prompt?.summary) || !text(b.prompt?.note)) fail(`${where}: prompt summary/note missing`);

  const dir = join(root, "public/showcase", b.slug);
  const sourceText = read(join(dir, b.source?.file ?? "\0")) ?? "";
  const declaredLayers = Number(sourceText.match(/^\s*layers\s+(\d+)\b/m)?.[1]);
  if (Number.isInteger(declaredLayers) && declaredLayers !== (b.layers ?? []).length) {
    fail(`${where}: ${b.layers?.length ?? 0} layer entries but the source declares ${declaredLayers} copper layers`);
  }
  const need = [b.assets?.glb, b.assets?.render, b.assets?.schematic, ...(b.layers ?? []).map((l) => l.file), ...(b.files ?? []).map((f) => f.path)];
  for (const f of need) {
    if (!text(f) || !existsSync(join(dir, f))) fail(`${where}: file missing under public/showcase/${b.slug}/: ${f}`);
  }

  const glb = existsSync(join(dir, b.assets?.glb ?? "\0")) ? readFileSync(join(dir, b.assets.glb)) : null;
  if (glb !== null) {
    const { materials = [], meshes = [], nodes = [] } = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)).toString("utf8"));
    for (const layer of ["copper", "pad"]) {
      if (![...meshes, ...nodes].some((item) => item.name?.endsWith("_" + layer))) {
        fail(`${where}: GLB is missing ${layer} geometry`);
      }
    }
    if (!materials.some((m) => m.alphaMode === "BLEND")) fail(`${where}: GLB has no solder mask (export with --include-soldermask)`);
  }

  // The prompt must be runnable by someone else: no author-specific plumbing.
  const prompt = read(join(dir, "prompt.md"));
  if (prompt === null) {
    fail(`${where}: public/showcase/${b.slug}/prompt.md is missing`);
  } else {
    const plumbing = /\b(commit|worktree|co-authored|pull request|firecrawl|toolsearch|sub-?agents?|token budget)\b|\bPR\b|\/home\/|\/tmp\/|\bgit\b/gi;
    const found = [...new Set(prompt.match(plumbing) ?? [])];
    if (found.length > 0) fail(`${where}: prompt.md has author-specific plumbing: ${found.join(", ")}`);
    if (!list(b.keyParts)) fail(`${where}: "keyParts" is empty`);
    for (const part of b.keyParts ?? []) if (!prompt.includes(part)) fail(`${where}: prompt.md does not name ${part}`);
  }

  // The zip is built from everything in the board folder: it must contain all of it.
  const zipName = `${b.slug}-files.zip`;
  const zipPath = join(root, "dist/showcase", b.slug, zipName);
  if (!existsSync(zipPath)) {
    fail(`${where}: ${zipName} was not built (run pnpm build)`);
  } else {
    const zip = readFileSync(zipPath);
    const eocd = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
    const names = [];
    for (let n = zip.readUInt16LE(eocd + 10), at = zip.readUInt32LE(eocd + 16); n > 0; n--) {
      const len = zip.readUInt16LE(at + 28);
      names.push(zip.subarray(at + 46, at + 46 + len).toString("utf8"));
      at += 46 + len + zip.readUInt16LE(at + 30) + zip.readUInt16LE(at + 32);
    }
    const walk = (d, pre = "") => readdirSync(join(d), { withFileTypes: true }).filter((e) => e.name !== ".gitignore").flatMap((e) => (e.isDirectory() ? walk(join(d, e.name), `${pre}${e.name}/`) : [`${pre}${e.name}`]));
    // KiCad writes this local editor state when the board is opened; it is not a published artifact.
    const expected = [...walk(dir).filter((f) => f !== zipName && !f.endsWith(".kicad_prl")), "LICENSE"].map((f) => `${b.slug}/${f}`);
    const missing = expected.filter((f) => !names.includes(f));
    if (missing.length > 0) fail(`${where}: ${zipName} is missing: ${missing.join(", ")}`);
  }
  const licenseNotes = read(join(dir, "LICENSE-NOTES.md"));

  // The write-up, when the board has one, may only cite reports that are published.
  const qual = read(join(dir, "QUALIFICATION.md")) ?? "";
  for (const cited of new Set(qual.match(/reports\/[\w.-]+\.json/g) ?? [])) {
    if (!existsSync(join(dir, cited))) fail(`${where}: QUALIFICATION.md cites ${cited}, which is not published`);
  }
  // SHA256SUMS lists every published file except the zip and itself, and each hash is right.
  const sums = read(join(dir, "SHA256SUMS"));
  if (sums === null) {
    fail(`${where}: SHA256SUMS is missing`);
  } else {
    const listed = new Map(sums.split("\n").filter(Boolean).map((l) => [l.slice(66), l.slice(0, 64)]));
    const files = (d, pre = "") => readdirSync(d, { withFileTypes: true }).filter((e) => e.name !== ".gitignore").flatMap((e) => (e.isDirectory() ? files(join(d, e.name), `${pre}${e.name}/`) : [`${pre}${e.name}`]));
    for (const f of files(dir).filter((f) => f !== "SHA256SUMS" && f !== `${b.slug}-files.zip` && !f.endsWith(".kicad_prl"))) {
      if (!listed.has(f)) fail(`${where}: SHA256SUMS does not list ${f}`);
      else if (listed.get(f) !== createHash("sha256").update(readFileSync(join(dir, f))).digest("hex")) fail(`${where}: SHA256SUMS has the wrong hash for ${f}`);
    }
    for (const f of listed.keys()) if (!existsSync(join(dir, f))) fail(`${where}: SHA256SUMS lists ${f}, which is not in the folder`);
  }
  // Protection wording must not imply tested surge protection.
  for (const [k, v] of [["summary", b.summary], ["prompt.summary", b.prompt?.summary ?? ""]]) {
    if (/surge/i.test(v) && !/not surge-tested/i.test(v)) fail(`${where}: ${k} mentions surge protection without saying it is not surge-tested`);
  }

  const page = read(join(root, "dist/showcase", b.slug, "index.html"));
  if (page === null) {
    fail(`${where}: dist/showcase/${b.slug}/index.html was not built`);
  } else {
    // "More boards made with Synth" shows two other boards (one when only two boards exist).
    const wantMore = Math.min(2, boards.length - 1);
    const shown = (page.match(/class="sc-card"/g) ?? []).length;
    if (shown !== wantMore) fail(`${where}: "More boards" shows ${shown} cards, expected ${wantMore}`);
    for (const id of ["story", "board", "schematic", "files", "try"]) {
      if (!page.includes(`id="${id}"`)) fail(`${where}: page has no section id="${id}"`);
    }
    const preview = boardPhoto(b);
    const fallback = page.match(/<a [^>]*data-viewer-fallback[^>]*>\s*<img[^>]*>/)?.[0];
    if (!currentRender(preview) || !fallback?.includes(`src="${preview}"`)) {
      fail(`${where}: missing Blender fallback`);
    }
    const finishFile = `/images/renders/${b.slug}-finish.json`;
    const finishes = JSON.parse(read(join(root, "dist", finishFile)) ?? "null");
    if (!page.includes(`data-finishes="${finishFile}"`) ||
        !Number.isFinite(finishes?.surface) ||
        !Array.isArray(finishes?.joints) ||
        !Array.isArray(finishes?.labels)) {
      fail(`${where}: missing interactive board finishes`);
    }
    const thumbnail = topView(b);
    if (!currentRender(thumbnail) || !gallery?.includes(`srcset="${thumbnail} 960w, ${preview} 1600w"`)) {
      fail(`${where}: missing Blender thumbnail`);
    }
    if (page.includes('id="board-render"')) fail(`${where}: obsolete photo tab`);
    if (!page.includes("data-board-viewer")) fail(`${where}: page has no 3D viewer hook`);
    if (!page.includes('class="menu-toggle"') || !page.includes('aria-controls="primary-nav"')) fail(`${where}: page has no mobile menu toggle`);
    if (!/data-spin[^>]*aria-pressed="false"/.test(page)) fail(`${where}: Auto-rotate is not off by default`);
    if (!/data-view="top"[^>]*aria-pressed="true"/.test(page)) fail(`${where}: Top view is not selected by default`);
    if (!page.includes(b.assets?.glb ?? "\0")) fail(`${where}: page does not reference the GLB`);
    if (!page.includes("data-lightbox")) fail(`${where}: page has no image lightbox`);
    if (!page.includes('id="prompt-text"')) fail(`${where}: page does not show the prompt`);
    {
      const st = statuses[b.slug];
      const shown = page.replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&quot;|&#34;/g, '"').replace(/&amp;|&#38;/g, "&");
      if (!st) fail(`${where}: no status in src/data/showcase-status.ts`);
      else {
        if (!shown.includes(st.status.slice(0, 40))) fail(`${where}: page does not show the board status`);
        for (const t of [...st.checked, ...st.open]) if (!shown.includes(t.slice(0, 30))) fail(`${where}: page does not show "${t.slice(0, 30)}..."`);
        if (!page.includes(`Class ${st.cls}.`)) fail(`${where}: page does not show the board's Synth class`);
        if (st.open.length < 1 || st.checked.length < 1) fail(`${where}: status needs checked and open items`);
        for (const t of [st.label, st.status, ...st.checked, ...st.open]) if (/\bcase[- ]?\d|#\d{2,}/i.test(t)) fail(`${where}: status text carries an internal label: "${t.slice(0, 40)}"`);
      }
    }
    if (!page.includes("Sammy Oina and Rodney Osodo")) fail(`${where}: page does not name the reviewers`);
    if (!/What we asked Synth/.test(page)) fail(`${where}: page has no "What we asked Synth" block`);
    if (/^\s*group "/m.test(read(join(dir, b.source.file)) ?? "") && !/The source behind one box of the schematic/.test(page)) fail(`${where}: page has no source excerpt (check the group name in src/data/showcase-extras.ts)`);
    if (!new RegExp(`<a [^>]*href="[^"]*${b.slug}-files\\.zip"[^>]*\\bdownload\\b`).test(page)) fail(`${where}: no download link for the zip`);
    for (const para of (licenseNotes ?? "").split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)) {
      if (!page.includes(para.slice(0, 40))) fail(`${where}: page does not show the license note: "${para.slice(0, 40)}..."`);
    }
    for (const l of b.layers ?? []) {
      if (!new RegExp(`<a [^>]*href="[^"]*${l.file}"[^>]*\\bdata-layer="${l.id}"`).test(page)) fail(`${where}: no tab link for layer ${l.id} that works without JavaScript`);
      if (!page.includes(l.alt.slice(0, 40))) fail(`${where}: layer ${l.id} alt text is not on the page`);
    }
    if (!/role="tablist"/.test(page)) fail(`${where}: layer tabs need role="tablist"`);
    if (/<a [^>]*data-layer="[^"]*"[^>]*tabindex="-1"/.test(page) || /<a [^>]*tabindex="-1"[^>]*data-layer=/.test(page)) fail(`${where}: layer tabs must be keyboard-reachable without JavaScript (no tabindex="-1" in the HTML)`);
    if (!/role="tabpanel"/.test(page) || !/aria-controls="layer-panel"/.test(page)) fail(`${where}: layer tabs need a tabpanel that the tabs control`);
    for (const f of [b.assets?.schematic, b.layers?.[0]?.file]) {
      if (!new RegExp(`<a [^>]*(?=[^>]*\\bhref="[^"]*${f}")[^>]*\\bdata-zoom="[^"]*${f}"`).test(page)) fail(`${where}: Zoom for ${f} must be a link that works without JavaScript`);
      if (!new RegExp(`<a [^>]*href="[^"]*${f}"[^>]*\\bdownload\\b`).test(page)) fail(`${where}: no Download link for ${f}`);
    }
    if ((page.match(/<button[^>]*\sdata-copy(?=[\s>=])/g) ?? []).length < 2) fail(`${where}: source and brief blocks need Copy buttons`);
  }
  if (gallery !== null && !gallery.includes(`href="/showcase/${b.slug}/"`)) {
    fail(`${where}: showcase has no card linking to /showcase/${b.slug}/`);
  }
}

if (failures.length > 0) {
  console.error(failures.map((f) => `FAIL ${f}`).join("\n"));
  process.exit(1);
}
console.log(`showcase ok: ${boards.length} board(s)`);
