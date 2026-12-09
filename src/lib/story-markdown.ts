// A small, safe renderer for the story files in src/data/stories/. It handles what those files use:
// a "# " headline, "## " section headings, paragraphs, "- " lists, **bold**, `code`, and links to
// other boards written as [text](@slug). Everything else is escaped.
const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const inline = (text: string, base: string) =>
  escape(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(@([a-z0-9-]+)\)/g, (_m, label: string, slug: string) => `<a href="${base}showcase/${slug}/">${label}</a>`);

export function renderStory(markdown: string, base: string): { headline: string; html: string } {
  const lines = markdown.replace(/\r/g, "").split("\n");
  let headline = "";
  const out: string[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  const flush = () => {
    if (paragraph.length > 0) out.push(`<p>${inline(paragraph.join(" "), base)}</p>`);
    if (list.length > 0) out.push(`<ul>${list.map((i) => `<li>${inline(i, base)}</li>`).join("")}</ul>`);
    paragraph = [];
    list = [];
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (line === "") {
      flush();
    } else if (line.startsWith("# ") && headline === "") {
      flush();
      headline = line.slice(2).trim();
    } else if (line.startsWith("## ")) {
      flush();
      out.push(`<h3>${inline(line.slice(3), base)}</h3>`);
    } else if (line.startsWith("- ")) {
      if (paragraph.length > 0) flush();
      list.push(line.slice(2));
    } else {
      if (list.length > 0) flush();
      paragraph.push(line);
    }
  }
  flush();
  return { headline, html: out.join("\n") };
}
