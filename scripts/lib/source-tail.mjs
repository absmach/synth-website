// Is the end of a board's source on the page? The page must show the source's last statements in source order,
// closing braces included, so a page cut off inside a `net "GND" {` block fails whatever syntax the source mixes.
const TAIL_LINES = 6;

const strip = (s) => s.replace(/<[^>]*>/g, "");
const decode = (s) =>
  s
    .replace(/&#(?:39|x27);|&apos;/g, "'")
    .replace(/&gt;|&#62;/g, ">")
    .replace(/&lt;|&#60;/g, "<")
    .replace(/&quot;|&#34;/g, '"')
    .replace(/&amp;|&#38;/g, "&");
const squash = (s) => s.replace(/\s+/g, " ").trim();
const isComment = (line) => line.startsWith("//") || line.startsWith("#");

/**
 * The last meaningful lines of a source, in source order, braces included. Trailing blank and comment
 * lines are dropped, but comments and blank lines between the remaining lines are kept: they are on the
 * page too, so a complete page must match them.
 */
export function sourceTail(source, count = TAIL_LINES) {
  const lines = source.split("\n").map((l) => l.trim());
  let end = lines.length;
  while (end > 0 && (lines[end - 1] === "" || isComment(lines[end - 1]))) end--;
  return lines.slice(Math.max(0, end - count), end);
}

/** True when the page shows the source's tail as one contiguous block. */
export function pageShowsSourceTail(source, page) {
  const tail = sourceTail(source);
  if (tail.length === 0) return false;
  return squash(decode(strip(page))).includes(squash(tail.join(" ")));
}
