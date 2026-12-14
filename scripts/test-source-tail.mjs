// Fixtures for the source-tail check: a page that ends inside a block must fail, in net-only and mixed sources.
import { pageShowsSourceTail } from "./lib/source-tail.mjs";

const netOnly = `board "b" {\n net "VCC" {\n U1.vdd\n C1.1\n }\n net "GND" {\n U1.vss\n C1.2\n }\n}\n`;
const mixed = `board "m" {\n connect U1.tx -> J1.2\n net "GND" {\n U1.vss\n C1.2\n }\n connect U1.rx -> J1.3\n net "VCC" {\n U1.vdd\n J1.1\n }\n}\n`;
// A comment between the last statements is on the page too, so a complete page must still pass.
const commented = `board "c" {\n connect U1.tx -> J1.2\n // keep the pair short\n net "GND" {\n U1.vss\n C1.2\n }\n}\n// trailing note\n`;
// Astro escapes an apostrophe as &#39;; the page still shows the same source.
const quoted = `board "q" {\n net "GND" {\n U1.vss\n note "U1's pad"\n }\n}\n`;
const wrap = (text) =>
  `<pre>${text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")}</pre>`;
const cutAfter = (source, marker) => wrap(source.slice(0, source.indexOf(marker) + marker.length));

const cases = [
  ["net-only, complete", netOnly, wrap(netOnly), true],
  ["net-only, cut after the last net header", netOnly, cutAfter(netOnly, 'net "GND" {'), false],
  ["net-only, cut before the closing braces", netOnly, wrap(netOnly.slice(0, netOnly.indexOf("C1.2") + 4)), false],
  ["mixed, complete", mixed, wrap(mixed), true],
  ["mixed, cut after a later connect", mixed, wrap(mixed.slice(0, mixed.indexOf('net "VCC" {'))), false],
  ["mixed, cut inside the last net", mixed, wrap(mixed.slice(0, mixed.indexOf("J1.1"))), false],
  ["commented, complete", commented, wrap(commented), true],
  ["commented, cut before the closing braces", commented, cutAfter(commented, 'net "GND" {'), false],
  ["quoted, complete with an escaped apostrophe", quoted, wrap(quoted), true],
  ["quoted, cut before the closing braces", quoted, wrap(quoted.slice(0, quoted.indexOf("U1's pad") + 8)), false],
];

let failed = 0;
for (const [name, source, page, want] of cases) {
  const got = pageShowsSourceTail(source, page);
  if (got !== want) {
    console.error(`FAIL ${name}: expected ${want}, got ${got}`);
    failed++;
  }
}
if (failed) process.exit(1);
console.log(`source-tail fixtures ok: ${cases.length} cases`);
