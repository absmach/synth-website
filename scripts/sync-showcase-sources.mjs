// Fetch the board files that live in the Synth repository instead of keeping copies here.
// Each src/data/sources/<slug>.json names the Synth folder and, for every file, where it sits in that folder.
// Each spec selects a branch or a fixed revision for a reviewed board.
// After fetching, this script writes each board's SHA256SUMS, because the files are not committed here.
import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourcesDir = join(root, "src/data/sources");
const showcase = join(root, "public/showcase");
const sha = (buf) => createHash("sha256").update(buf).digest("hex");

let fetched = 0;
let problems = 0;
const specs = existsSync(sourcesDir) ? readdirSync(sourcesDir).filter((f) => f.endsWith(".json")).sort() : [];
for (const spec of specs) {
  const slug = spec.replace(/\.json$/, "");
  const { repo, ref, dir, files } = JSON.parse(readFileSync(join(sourcesDir, spec), "utf8"));
  for (const [rel, from] of Object.entries(files)) {
    const target = join(showcase, slug, rel);
    const url = `https://raw.githubusercontent.com/${repo}/${ref}/${dir}/${from}`;
    // GitHub's raw host drops a connection now and then: try each file up to four times.
    let res = { ok: false, status: "not tried" };
    // Some upstream assemblies omit copper. Use the reviewed KiCad rebuild
    // for the viewer, individual download, checksums and project archive.
    const model = join(root, "src/models", slug + ".glb.gz");
    let buf = rel.endsWith(".glb") && existsSync(model) ? gunzipSync(readFileSync(model)) : undefined;
    for (let attempt = 1; attempt <= 4 && !buf; attempt++) {
      try {
        res = await fetch(url);
        if (res.ok) buf = Buffer.from(await res.arrayBuffer());
      } catch (e) {
        res = { ok: false, status: String(e) };
      }
      if (!buf && attempt < 4) await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
    if (!buf) {
      console.error(`FAIL ${slug}: ${url} -> ${res.status}`);
      problems++;
      continue;
    }
    if (!existsSync(target) || sha(readFileSync(target)) !== sha(buf)) {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, buf);
      fetched++;
    }
  }
}
if (problems > 0) process.exit(1);

// SHA256SUMS lists every published file of a board except the zip and itself, as the check expects.
const walk = (d, pre = "") =>
  readdirSync(d, { withFileTypes: true })
    .filter((e) => e.name !== ".gitignore")
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((e) => (e.isDirectory() ? walk(join(d, e.name), `${pre}${e.name}/`) : [`${pre}${e.name}`]));
for (const spec of specs) {
  const slug = spec.replace(/\.json$/, "");
  const dir = join(showcase, slug);
  const lines = walk(dir)
    .filter((f) => f !== "SHA256SUMS" && f !== `${slug}-files.zip` && !f.endsWith(".kicad_prl"))
    .map((f) => `${sha(readFileSync(join(dir, f)))}  ${f}`);
  writeFileSync(join(dir, "SHA256SUMS"), `${lines.join("\n")}\n`);
}
console.log(`sync ok: ${specs.length} board(s) from Synth, ${fetched} file(s) fetched or updated`);
