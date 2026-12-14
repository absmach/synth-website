// Marks the board page's "On this page" link for the section being read.
// Without scripts the menu still works as plain anchor links.
const nav = document.querySelector<HTMLElement>(".sc-lineage");
const links = nav ? [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')] : [];
const sections = links
  .map((a) => document.getElementById(a.hash.slice(1)))
  .filter((el): el is HTMLElement => el !== null);

if (nav && sections.length > 0) {
  const visible = new Set<HTMLElement>();
  const mark = () => {
    // The first section, in page order, that is on screen.
    const current = sections.find((s) => visible.has(s));
    for (const a of links) {
      if (current && a.hash === `#${current.id}`) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    }
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target as HTMLElement);
        else visible.delete(e.target as HTMLElement);
      }
      mark();
    },
    // Count a section as read once it reaches the band below the sticky menu.
    { rootMargin: "-80px 0px -55% 0px" },
  );
  for (const s of sections) observer.observe(s);
}
