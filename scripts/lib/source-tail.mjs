// Is the end of a board's source on the page? The page must show the source's last statements in source order,
// closing braces included, so a page cut off inside a `net "GND" {` block fails whatever syntax the source mixes.
const TAIL_LINES = 6;

const strip = (s) => s.replace(/<[^>]*>/g, "");
const decode = (s) => s.replace(/&gt;|&#62;/g, ">").replace(/&lt;|&#60;/g, "<").replace(/&quot;|&#34;/g, '"').replace(/&amp;|&#38;/g, "&");
const squash = (s) => s.replace(/\s+/g, " ").trim();

/** The last meaningful lines of a source: not blank and not a comment, in source order, braces included. */
export function sourceTail(source, count = TAIL_LINES) {
  return source
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l !== "" && !l.startsWith("//") && !l.startsWith("#"))
    .slice(-count);
}

/** True when the page shows the source's tail as one contiguous block. */
export function pageShowsSourceTail(source, page) {
  const tail = sourceTail(source);
  if (tail.length === 0) return false;
  return squash(decode(strip(page))).includes(squash(tail.join(" ")));
}
