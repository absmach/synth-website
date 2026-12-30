import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/** @param {string} path */
export function renderVersion(path) {
  return createHash("sha256").update(readFileSync(path)).digest("hex").slice(0, 12);
}

/** @param {string} file Path relative to public/images. */
export function renderUrl(file) {
  const version = renderVersion(`public/images/${file}`);
  return `${import.meta.env?.BASE_URL ?? "/"}images/${file}?v=${version}`;
}
