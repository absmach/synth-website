// Fetch the board files that live in the Synth repository, at the pinned commit, instead of keeping copies here.
// Each src/data/sources/<slug>.json lists the files, their folder in absmach/synth and their SHA-256.
// A file that is already on disk and matches its hash is left alone. A file that does not match is downloaded again,
// and the build fails if the download does not match either.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourcesDir = join(root, "src/data/sources");
const sha = (buf) => createHash("sha256").update(buf).digest("hex");

let fetched = 0;
let problems = 0;
const specs = existsSync(sourcesDir) ? readdirSync(sourcesDir).filter((f) => f.endsWith(".json")).sort() : [];
for (const spec of specs) {
  const slug = spec.replace(/\.json$/, "");
  const { repo, commit, dir, files } = JSON.parse(readFileSync(join(sourcesDir, spec), "utf8"));
  for (const [rel, entry] of Object.entries(files)) {
    // A plain string is the SHA-256 of the file at the same path. An object names a different path in the Synth repository.
    const want = typeof entry === "string" ? entry : entry.sha256;
    const from = typeof entry === "string" ? rel : entry.from;
    const target = join(root, "public/showcase", slug, rel);
    if (existsSync(target) && sha(readFileSync(target)) === want) continue;
    const url = `https://raw.githubusercontent.com/${repo}/${commit}/${dir}/${from}`;
    // GitHub's raw host drops a connection now and then: try each file up to four times.
    let res = { ok: false, status: "not tried" };
    for (let attempt = 1; attempt <= 4 && !res.ok; attempt++) {
      res = await fetch(url).catch((e) => ({ ok: false, status: String(e) }));
      if (!res.ok && attempt < 4) await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
    if (!res.ok) {
      console.error(`FAIL ${slug}: ${url} -> ${res.status}`);
      problems++;
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    if (sha(buf) !== want) {
      console.error(`FAIL ${slug}: ${rel} from ${repo}@${commit.slice(0, 9)} does not match its recorded SHA-256`);
      problems++;
      continue;
    }
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, buf);
    fetched++;
  }
}
if (problems > 0) process.exit(1);
console.log(`sync ok: ${specs.length} board(s) pinned to Synth, ${fetched} file(s) fetched`);
