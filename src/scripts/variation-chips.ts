// Variation chips: each chip is a toggle. The starter prompt gains one "Also: ..." line listing the chosen variations,
// and the Copy prompt button copies whatever the prompt box shows.

export {};

const box = document.getElementById("starter-text");
const chips = [...document.querySelectorAll<HTMLButtonElement>("[data-variation]")];
const status = document.querySelector<HTMLElement>("[data-copy-status]");

if (box && chips.length > 0) {
  const base = box.dataset.base ?? box.textContent ?? "";
  const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

  const update = () => {
    const chosen = chips.filter((c) => c.getAttribute("aria-pressed") === "true").map((c) => lowerFirst(c.dataset.variation ?? ""));
    box.textContent = chosen.length > 0 ? `${base}\n\nAlso: ${chosen.join("; ")}.` : base;
    if (status) {
      status.textContent = "";
      setTimeout(() => (status.textContent = chosen.length === 0 ? "Prompt reset to the starter." : `Prompt updated with ${chosen.length} ${chosen.length === 1 ? "variation" : "variations"}.`), 50);
    }
  };

  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true"));
      update();
    }),
  );
}
