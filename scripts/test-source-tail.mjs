// Fixtures for the source-tail check: a page that ends inside a block must fail, in net-only and mixed sources.
import { pageShowsSourceTail } from "./lib/source-tail.mjs";

const netOnly = `board "b" {\n  net "VCC" {\n    U1.vdd\n    C1.1\n  }\n  net "GND" {\n    U1.vss\n    C1.2\n  }\n}\n`;
const mixed = `board "m" {\n  connect U1.tx -> J1.2\n  net "GND" {\n    U1.vss\n    C1.2\n  }\n  connect U1.rx -> J1.3\n  net "VCC" {\n    U1.vdd\n    J1.1\n  }\n}\n`;
const wrap = (text) => `<pre>${text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")}</pre>`;

const cases = [
  ["net-only, complete", netOnly, wrap(netOnly), true],
  ["net-only, cut after the last net header", netOnly, wrap(netOnly.slice(0, netOnly.indexOf('net "GND" {') + 11)), false],
  ["net-only, cut before the closing braces", netOnly, wrap(netOnly.slice(0, netOnly.indexOf("C1.2") + 4)), false],
  ["mixed, complete", mixed, wrap(mixed), true],
  ["mixed, cut after a later connect", mixed, wrap(mixed.slice(0, mixed.indexOf('net "VCC" {'))), false],
  ["mixed, cut inside the last net", mixed, wrap(mixed.slice(0, mixed.indexOf("J1.1"))), false],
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
