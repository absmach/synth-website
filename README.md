# Synth website

Astro product website for Synth, deployed through GitHub Pages.

## Local preview

Install dependencies and start Astro:

```bash
pnpm install
pnpm dev
```

Then visit the local URL Astro prints, usually <http://localhost:4321>.

## GitHub Pages setup

The repository includes `.github/workflows/pages.yml`. In GitHub:

1. Open **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Push to `main` or run the workflow manually.

The site is configured for root serving (`base: "/"`), including local development. Set `SITE_URL` in CI when the final production domain is ready. If this remains a GitHub project page without a custom domain, change `base` to `/synth-website/` because GitHub will serve it below that path.

## Design and content

The hero and About page use angled Blender Cycles renders. Board cards use
orthographic top views from the same scene. Detail pages use a single
Three.js viewer with studio lighting, shadows and material finishes based on
the Blender scene. The solder mask can be hidden to inspect the copper.
The 1600 × 1280 Blender render doubles as the link preview and zoomable
fallback while the model loads or when WebGL is unavailable. The default
social card uses the angled compute node on the homepage background.

- `/#agent` illustrates the Studio placement repair loop. The header example is illustrative.
- `/#features` links to Studio capabilities, including manufacturing and JLCPCB ordering.
- `/open-source/` covers local compiler features and CLI examples. `/open-source/#mcp` explains agent integration and links to the recorded MCP session.
- `/studio/` presents Board, Case, Firmware and Lab. The old `/workspace/` redirects here.
- `/showcase/` lists the board projects and supports category filters.
- `/about/` introduces Abstract Machines and the project.
- `/#faq` covers the compiler, Studio, checks and export. The old `/faq/` redirects here.
- `/beta/` accepts beta requests and links to the live app.

The case views use the I²C sensor node PCB and STEP model with the
`synth-case` CLI, default nylon, `--label SYNTH --vents`. The open view
separates the board and lid for inspection. The eight RP2350 views in `public/images/studio/` are 2× captures
of the local Studio board workspace with `visual/fixtures/showcase-job.json`
and its KiCad assets from Synth EE. The sourcing view uses the project's
components and example search results from the previous RP2350 capture.
Stock figures are historical. The Firmware and Lab captures use the
local Studio UI with demo project metadata and recorded results from
the Synth firmware service. They use the I²C sensor node PCB and the
matching Zephyr program in `synth-ee/firmware/tests/programs/i2c_sensor_node`.
The simulator ran the normal design and six fault variants. These results
describe simulations only.

The Lab example uses the circuit and sweep from Synth's
`examples/rc_filter/`. The values in `src/data/rc-gain.json` are the output
gain in dB from ngspice 47 for a 1 V AC source, 1 kΩ series resistor
and 100 nF shunt capacitor, with `ac dec 100 10 100k`. The slider reads
those 401 samples in order.

## Retired preview route

The old `/preview/` URL is retained only as a compatibility handoff to the
live application. It no longer runs a simulated builder or stores browser-only
prototype projects. The product page does not duplicate the application UI;
the live app is the source of truth for creating and editing boards.

Product claims are grounded in the sibling `synth` and `synth-ee` repositories.
The public site presents the product and verified artifacts; the live app owns
the creation and production workflow. No performance, autonomous-generation,
or manufacturing-readiness claims are inferred from screenshots or examples.

Earlier competitive research considered [Synth](https://www.absmach.eu/synth/),
[DeepPCB](https://deeppcb.ai/), [Quilter](https://www.quilter.ai/),
[Diode](https://www.diode.computer/), [Trace](https://buildwithtrace.com/),
[Flux](https://www.flux.ai/p), and [atopile](https://github.com/atopile/atopile).
The site does not claim that open-source circuit compilers or AI review are
exclusive to Synth.

## Showcase

The showcase index and the pages under `/showcase/<slug>/` come from
`src/data/showcase.ts`. Each board has a card on the showcase index and a page with a
three.js viewer, the schematic and the copper layers, the prompt, model and MCP
tools, the checks and limits, and links to the source and KiCad files.

The CM4 example uses the Synth revision matching its reviewed files. Update its
source ref together with the review, renders and derived file hashes.

To add a board:

1. Put its files in `public/showcase/<slug>/`: a GLB (`kicad-cli pcb export glb
   --subst-models --include-tracks --include-pads --include-zones
   --include-soldermask --include-silkscreen`), a 3D render
   PNG, schematic and one SVG per copper layer, the `.synth` source, the KiCad project
   files and, if you have one, the original brief as `brief.txt`.
2. Add an entry to `src/data/showcase.ts`. Every number on the page must come
   from a file or a measured run, `limits` must state what is not verified, and
   `keyParts` lists the parts the page's prompt must name.
3. Render the board card and detail view as described below. Run `pnpm build && pnpm check:showcase`. The check fails if a listed file is
   missing, a required field is empty, a page section is missing, or the
   showcase card does not link to the board.

### Rendering the board cards, detail pages and hero

After syncing a board, run the following from the repository root with
Python 3.11 and uv. The script loads the same KiCad GLB as the interactive
viewer. Check the WebPs into `public/images/renders/` so site builds need
no Blender installation. Run one board at a time to limit peak memory.

```sh
uv run --python 3.11 --with bpy==4.5.3 --with 'numpy<2' python scripts/render-board.py multirail-compute-node
uv run --python 3.11 --with bpy==4.5.3 --with 'numpy<2' python scripts/render-board.py multirail-compute-node --detail
uv run --python 3.11 --with bpy==4.5.3 --with 'numpy<2' python scripts/render-board.py multirail-compute-node --angled
```

Generate both top views for each board. The angled views are for
`multirail-compute-node`, `irrigation-controller` and `ice40-hdmi-node`.
Use `--output` to preview a new finish outside the public directory.
The renderer defaults to CPU. Use `--gpu ONEAPI` on a configured Intel
Cycles installation. The GPU backend and runtime must both be available.

The material mapping targets the current KiCad export colors. Review
component finishes, trace visibility and framing after updating a GLB.
The surface finish and lighting are illustrative. No copper is drawn
over the render, and the script leaves the GLB and download bundle intact.

### Rebuilding an assembly that lacks copper

The website keeps rebuilt GLBs compressed in `src/models/<slug>.glb.gz`.
The sync script expands them in place of the upstream GLB before generating
checksums and ZIPs. USB-UART already includes copper upstream.

To refresh a board, sync the PCB and obtain the **original copper-free GLB**
from the repository, ref and file path in `src/data/sources/<slug>.json`.
Use KiCad CLI 10, Python 3, gltfpack 1.3 and gltf-transform CLI 4.5 on PATH.

```bash
python3 scripts/build-board-model.py multirail-compute-node /path/to/original.glb
pnpm build
pnpm check:showcase
```

This preserves the original assembly, silkscreen and solder mask and adds
the outer copper, pads and vias exported from the matching KiCad PCB.
If upstream starts including copper, remove the corresponding compressed
override and verify the upstream model instead.

## Verification

```bash
pnpm check
pnpm build
pnpm check:showcase
```

With dependencies already installed, `npm run dev`, `npm run check`, and
`npm run build` work as well. Set `SITE_URL` to the public website URL before release
so canonical and social metadata identify the intended deployment.
