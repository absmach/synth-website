export interface Part {
  ref: string;
  name: string;
  role: string;
}

export interface PartGroup {
  title: string;
  parts: Part[];
  collapsed: boolean;
}

const POWER = /regulator|LDO|buck|converter|load switch|ideal.diode|power switch|current limit|fuse|TVS|ESD|zener|reverse|ferrite|inductor|surge|clamp|flyback|MOSFET|PFET|valve switch|low-side/i;

/** Sort a board's parts into Core, Power and protection, Connectors, and the rest. */
export function groupParts(parts: Part[]): PartGroup[] {
  const buckets: Record<string, Part[]> = {
    Core: [],
    "Power and protection": [],
    "Connectors and controls": [],
    "Passives, LEDs, test points and mounting": [],
  };
  for (const p of parts) {
    const k = p.ref.trim().split(/[\s,]/)[0].replace(/_.*$/, "");
    const text = `${p.name} ${p.role}`;
    let g: string;
    if (/^(J|SW)/.test(k)) g = "Connectors and controls";
    else if (/^(TP|H|R|RS|RPD|C)\d*$/.test(k)) g = "Passives, LEDs, test points and mounting";
    else if (/\bLEDs?\b/.test(p.role) && !POWER.test(p.name)) g = "Passives, LEDs, test points and mounting";
    else if (/^(F|D|Q|L|FB)/.test(k) || (/^U/.test(k) && POWER.test(text) && !/microcontroller|FPGA|bridge|SDRAM|flash|sensor|EEPROM|transceiver/i.test(text))) g = "Power and protection";
    else g = "Core";
    buckets[g].push(p);
  }
  return Object.entries(buckets)
    .filter(([, v]) => v.length)
    .map(([title, v]) => ({ title, parts: v, collapsed: title.startsWith("Passives") }));
}

export interface BoardFile {
  label: string;
  note: string;
  path: string;
}

export interface FileGroup {
  title: string;
  files: BoardFile[];
}

/** Sort a board's downloadable files into Design files, 3D model and images, Reports and checks, Manufacturing, and Prompt. */
export function groupFiles(files: BoardFile[]): FileGroup[] {
  const order = ["Design files", "3D model and images", "Reports and checks", "Manufacturing files", "Prompt"];
  const buckets: Record<string, BoardFile[]> = Object.fromEntries(order.map((o) => [o, []]));
  for (const f of files) {
    const p = f.path;
    let g = "Design files";
    if (/^fab\//.test(p)) g = "Manufacturing files";
    else if (/^reports\//.test(p) || /QUALIFICATION\.md$|SHA256SUMS$/.test(p)) g = "Reports and checks";
    else if (/(^|\/)prompt\.md$|brief\.txt$/.test(p)) g = "Prompt";
    else if (/\.(glb|step|svg|png|webp)$/i.test(p)) g = "3D model and images";
    buckets[g].push(f);
  }
  return order.filter((o) => buckets[o].length).map((title) => ({ title, files: buckets[title] }));
}
