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
and its KiCad assets from Synth EE. The schematic is a simplified KiCad
detail drawn for the tour. It shows the RP2350 QSPI pins connected to U3,
R5 and C17, with the same signal names in the PCB inspector. The tour uses
a 10 kΩ chip-select pull-up and the 208 mil SOIC-8 package from the Winbond
W25Q128JVSIQ datasheet. The visual fixture has 330 Ω and a narrow footprint.
The BOOTSEL branch and other MCU supplies are omitted. See page 11 of
[Hardware design with RP2350](https://datasheets.raspberrypi.com/rp2350/hardware-design-with-rp2350.pdf). The sourcing
demo uses a subset of 51 references, example matches and simulated pricing
for 100 boards. The stock levels are illustrative.
The Firmware and Lab captures use the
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
Python 3.11, uv and KiCad 10. The system interpreter must be able to
import `pcbnew`. If needed, use `--kicad-python` to specify its path. The script loads the same KiCad GLB as the interactive
viewer. Check the WebPs and finish JSON into `public/images/renders/` so site builds need
no Blender installation. Run one board at a time to limit peak memory.

```sh
uv run --python 3.11 --with bpy==4.5.3 --with 'numpy<2' python scripts/render-board.py multirail-compute-node --detail
uv run --python 3.11 --with bpy==4.5.3 --with 'numpy<2' python scripts/render-board.py multirail-compute-node --angled
```

Use `--detail` for every board. It produces the high-resolution render,
a downsampled gallery card and the matching data for the real-time viewer.
Each solder shape approximates reflow on a rectangular front paste pad.
Package markings show design values on flat IC bodies where space permits.
These are visual aids, not manufacturer inscriptions or assembly evidence.
The two renderers share the light positions in `src/data/studio-lights.json`.
Adaptive sampling caps each board view at 48 samples, with 128 for the hero
and 96 for each case view. Add `--bands` to denoise in smaller strips
when RAM is limited. The output dimensions stay the same.

The angled views are for
`multirail-compute-node`, `irrigation-controller` and `ice40-hdmi-node`.
Use `--output` to preview a new finish outside the public directory.
The renderer defaults to CPU. Use `--gpu ONEAPI` on a configured Intel
Cycles installation. The GPU backend and runtime must both be available.

Both renderers use `src/data/kicad-finishes.json` for component finishes.
Only listed shell colors receive the brushed texture. The HDMI-A shield
also has to match its measured dimensions because KiCad reuses the same
grey for switches. Blender uses reflection cards above the connectors.
The interactive viewer approximates the moving highlight in its shader.
The white JST housings
and their tin contacts have similar RGB values, so keep them separate.
For the unpainted 4.55 × 3.24 × 0.70 mm fuse model, both renderers approximate
the plated ends and center coating from the [MF-MSMF110/16-2 product photo](https://www.lcsc.com/product-detail/C210834.html).
This is a package illustration. The compute board also uses this shape for F1,
whose MF-MSMF110/33X ordering code needs manufacturer confirmation.
Unrecognized component materials default to nonmetallic surfaces. Review
component finishes, trace visibility and framing after updating a GLB.
The surface finish and lighting are illustrative. No copper is drawn
over the render, and the script leaves the GLB and download bundle intact.

The enclosure uses the aligned case GLB from Synth. Render both states
from the repository root with the same Python environment.

```sh
case_dir=$(mktemp -d)
gzip -dc src/models/i2c-sensor-node-case.glb.gz > "$case_dir/case.glb"
uv run --python 3.11 --with bpy==4.5.3 --with 'numpy<2' python scripts/render-board.py i2c-sensor-node --case "$case_dir/case.glb" --output public/images/boards
uv run --python 3.11 --with bpy==4.5.3 --with 'numpy<2' python scripts/render-board.py i2c-sensor-node --case "$case_dir/case.glb" --closed --output public/images/boards
```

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
