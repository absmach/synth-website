export interface Board {
  slug: string;
  title: string;
  tagline: string;
  status: string;
  qualification: { text: string; evidence: { label: string; path: string }[] };
  qualificationRecord?: string;
  revision: string;
  mainRevision: string;
  reportBuildRevision: string;
  reviewedBy: string;
  summary: string;
  renderAlt: string;
  stats: { label: string; value: string }[];
  prompt: { summary: string; note: string };
  model: string;
  keyParts: string[];
  tools: { name: string; use: string }[];
  parts: { ref: string; name: string; role: string }[];
  checks: { label: string; value: string }[];
  limits: string[];
  source: { file: string };
  schematicAlt: string;
  layers: { id: string; label: string; file: string; alt: string; note: string }[];
  assets: { glb: string; render: string; schematic: string };
  files: { label: string; path: string; note: string }[];
}

const reviewedBy = "Steve Munene";
// Published artifacts are byte-identical to the merged Synth commit; the reports name the Synth build they came from.
const USB_REVISION = "de3613e";
const USB_MAIN_REVISION = "e6455e1";
const USB_REPORT_BUILD_REVISION = "e6455e1";
const BUCK_REVISION = "f1d3947";
const BUCK_MAIN_REVISION = "a79570c";
const BUCK_REPORT_BUILD_REVISION = "a79570c";
// The BLDC stack is on an open, unmerged Synth branch; both boards share this artifact set.
const BLDC_REVISION = "139d2185";
const BLDC_MAIN_REVISION = "067ceca";
const BLDC_REPORT_BUILD_REVISION = "139d2185";

export const boards: Board[] = [
  {
    slug: "usb-uart",
    title: "USB-C dual UART and RS-485 adapter",
    tagline: "One USB-C cable. Two serial ports.",
    status: `Engineering draft. Not fabricated. Not tested on hardware. Reviewed by ${reviewedBy}.`,
    qualification: {
      text: "This is an engineering draft and a showcase artifact. It is not a completed Class-B qualification result: the qualification matrix is published and its Section B lists the analysis that is still open, and Synth's release gate passing is not a qualification. The matrix, the gate result and the file hashes are linked below.",
      evidence: [
        { label: "Qualification matrix and open items", path: "QUALIFICATION.md" },
        { label: "Release gate result", path: "reports/release.json" },
        { label: "SHA-256 of every published file", path: "SHA256SUMS" },
      ],
    },
    revision: USB_REVISION,
    mainRevision: USB_MAIN_REVISION,
    reportBuildRevision: USB_REPORT_BUILD_REVISION,
    reviewedBy,
    summary:
      "Intended use: a bench or lab adapter, with short cables, point-to-point or as the last node on an RS-485 bus. It is not for industrial installs, long cable runs or a node in the middle of a multidrop bus. Port 1 is TTL serial for debugging microcontroller boards: console, flashing, logs. Port 2 is RS-485 for industrial gear such as Modbus sensors, meters and motor drives, and its direction switches by itself from the bridge's DTR0/TNOW0 pin. Power comes from USB, and a jumper picks 3.3 V or 5 V I/O. Protection is on the USB side: a PRTR5V0U2X ESD array on D+ and D-, and PTVS6V0S1UR TVS diodes on VBUS, CC1 and CC2. The RS-485 pair has no external TVS or common-mode choke, and the 120 Ω termination is always in circuit. The two TX LEDs take their current from VIO and sink it into the TX lines, so they are dark while a line idles.",
    renderAlt:
      "Ray-traced 3D view of a small green circuit board with a USB-C receptacle at the top edge, a QFN chip in the middle, an RS-485 chip on the right, four mounting holes and four pin headers along the bottom edge",
    stats: [
      { label: "Overall size", value: "40.99 × 32.23 mm" },
      { label: "Layers", value: "2" },
      { label: "Nets routed", value: "26 of 26" },
      { label: "KiCad DRC", value: "0 errors, 0 warnings" },
    ],
    prompt: {
      summary:
        "A real USB-C to dual-UART and RS-485 adapter, with USB ESD and TVS protection, where every claim must be true and measured.",
      note: "There is no single prompt: the board came from a long chat plus agent briefs. The prompt below is a cleaned, self-contained version of that brief, with our local setup removed, so you can run it yourself. It is not the exact text we ran, and it describes the published board (the merged absmach/synth#103). A different run will not give an identical board.",
    },
    model: "Claude Sonnet 5.5 (claude-sonnet-5-5), run in Claude Code",
    keyParts: ["CH342F", "THVD1450"],
    tools: [
      { name: "Synth MCP", use: "synth_language_reference and synth_validate, once each in the first design round" },
      { name: "Firecrawl MCP", use: "web search and page scrape to read manufacturer datasheets" },
      { name: "Command line", use: "synth export, kicad-cli design-rule check, 3D render and GLB export. These did not go through MCP." },
    ],
    parts: [
      { ref: "U1", name: "WCH CH342F", role: "USB to dual UART bridge" },
      { ref: "U3", name: "TI THVD1450D", role: "RS-485 transceiver, direction set automatically" },
      { ref: "D1", name: "Nexperia PRTR5V0U2X", role: "ESD array on the USB data pair" },
      { ref: "D2 D5 D6", name: "Nexperia PTVS6V0S1UR", role: "TVS diodes on VBUS, CC1 and CC2" },
      { ref: "R_TERM", name: "120 Ω resistor", role: "Bus termination, permanently across A and B; there is no jumper" },
      { ref: "U2", name: "TI LP5907", role: "3.3 V low-noise regulator" },
      { ref: "J1", name: "USB-C receptacle", role: "HRO TYPE-C-31-M-12: power and data in. KiCad's 3D model is not installed, so the viewer shows only its outline" },
      { ref: "H1 to H4", name: "M2.5 mounting holes", role: "Four 2.5 mm holes, two in the top corners and two at the sides" },
      { ref: "J_VIO", name: "3-pin jumper", role: "Picks 3.3 V or 5 V for the serial I/O" },
      { ref: "D3 D4 D7", name: "Lite-On LTST-C190 LEDs", role: "Green on VIO; red TX LEDs on TXD0 and TXD1, fed from VIO, so they are dark while a line idles" },
      { ref: "J2 J3 J4", name: "3-pin headers", role: "TTL serial, flow control and the RS-485 bus" },
    ],
    checks: [
      { label: "Routing", value: "26 nets connected, 0 open" },
      { label: "KiCad design-rule check", value: "0 errors, 0 warnings, 0 unconnected items, from `kicad-cli pcb drc --severity-all --refill-zones` with the project's custom rules (copper to a board edge 0.3 mm, to a hole or an NPTH hole 0.2 mm, from the JLCPCB profile). The ground pour is one connected cluster. Report: reports/usb_uart.drc.json" },
      { label: "Schematic ERC", value: "0 errors, 1 warning (a MODEM_IDLE label on more than one wire of the same net), run with the KiCad libraries installed. Report: reports/usb_uart.erc.json" },
      { label: "Release gate", value: "Passed: release_ready and fabrication_ready are true in Synth's records. That means Synth's own checks passed (routed, 0 open nets, KiCad DRC clean). It is not a manufacturing sign-off: nothing was fabricated or tested, and the fabrication note below applies. Records: reports/usb_uart.routing.json, reports/release.json" },
      { label: "Fabrication note", value: "One via-in-pad: the U1 exposed-pad ground via at (23.8, 17.3) mm needs filled and capped vias at the fab. Not confirmed with JLCPCB for this board." },
      { label: "Copper", value: "273 track segments, 43 vias, 515.4 mm. 213 segments on F.Cu and 60 on B.Cu; every via is a through via between the two copper layers." },
      { label: "Signal integrity", value: "23 warnings, none blocking: every one is a layer change with no ground return via within 1.53 mm, so the return current has to jump between the F.Cu and B.Cu pours. None is on the USB pair, which stays on F.Cu with no via. Nobody has judged them." },
      { label: "Time to route", value: "211 s, from the route record. The router is sensitive to placement: J3 at x 27.0 mm and J4 at x 36.1 mm split the ground pour and left DTR1 unrouted, and 0.5 mm shifts left other nets open. Three exports of the committed inputs gave a byte-identical board on one machine; another machine or FreeRouting version was not tried." },
      { label: "Router", value: "FreeRouting 2.4.1. Record: reports/usb_uart.routing.json" },
      { label: "Published files", value: `Board, schematic, source, layout and report files are byte-identical to absmach/synth#103 as merged, commit ${USB_REVISION} (qualification/class-b/usb-uart/). The 3D model, copper-layer SVGs, schematic SVG and the render are made from that board by KiCad 10.0.7 with the ground pours refilled.` },
      { label: "Synth build", value: `The routing and release reports were produced on Synth ${USB_REPORT_BUILD_REVISION}, the source_revision recorded in reports/release.json.` },
    ],
    limits: [
      "Two copper layers and no declared stackup: the exporter writes the 1.6 mm default. There is no inner reference plane, so a return current under an outer-layer track has to use the F.Cu or B.Cu ground pour.",
      "The USB pair is not impedance-controlled or coupled. A 90 Ω differential pair needs about 1.18 mm traces at 1.6 mm on two layers, so no impedance target is declared. Measured by the author on the committed board: both lines are on F.Cu with no via, 38.63 mm (D+) and 13.52 mm (D-), 25.11 mm of skew (about 0.2 percent of a 12 Mb/s bit), 91.4 percent of the length over solid B.Cu ground fill. Not an independent review.",
      "The signal-integrity pass reports 23 layer changes with no ground return via within 1.53 mm (V3, LED_TX1, RXD0, +3V3, CTS0_LOW, RXD1, TNOW0, MODEM_IDLE, DTR1 and VBUS). None is on the USB pair. Nobody has judged them.",
      "FreeRouting's escape analysis flags J1 and U1 (0.5 mm pitch): neither a minimum via nor a minimum track fits between adjacent pads, and it suggests 4 layers. The route completes, with the only via-in-pad at U1 pin 25.",
      "R_TERM (120 Ω 1 %) is permanently across A and B; the registry part for a 2-pin jumper (header_1x2) is not on this board. Every node on the bus is terminated whether or not it is the end node. Intended use is bench or lab, short cables, point-to-point or the last node on a bus.",
      "The RS-485 pair has no external TVS and no common-mode choke. Only the THVD1450's on-chip ±18 kV IEC contact ESD protects the bus; TI's 1 kV surge circuit is not built and the bus is not surge-tested. A surge TVS, series resistors and a selectable termination are left for a later revision.",
      "The U1 exposed-pad via needs filled and capped vias. JLCPCB has not been asked about this via. Its quote flow accepted the previous revision of the board on 2026-10-27 and the Gerbers were regenerated for this one, but the quote, BOM matching and DFM findings were not redone.",
      "No VBUS bulk capacitor, fuse, or reverse and inrush protection.",
      "J1 courtyard to the top board edge is 0.01 mm: the shell face sits 0.50 mm inside Edge.Cuts, and the enclosure cutout fit is not checked. The J1 connector datasheet was not read. The Lite-On LED numbers are second-hand. The CH342F exposed pad is 2.6 mm in the KiCad footprint and 2.4 mm in the supplier drawing. Part availability, JLCPCB assembly and the registry LCSC numbers were not checked.",
      "Header pin labels (GND, TXD1, RXD1 and so on) exist only in the schematic: Synth has no silkscreen text for them. Only the reference labels D7, J4, J_VIO and U1 are placed by hand in the sidecar.",
    ],
    source: { file: "usb_uart.synth" },
    schematicAlt:
      "Schematic of the board: USB-C input and protection, the CH342F bridge, the RS-485 transceiver, the regulator and the headers, each in its own colored group box",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper layer with silkscreen: tracks and pads around the USB-C connector, the CH342F bridge and the RS-485 chip, over a ground pour",
        note: "Top copper (F.Cu) with silkscreen. 213 track segments and a ground pour.",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below: a few tracks and a ground pour, with the through-hole header pads",
        note: "Bottom copper (B.Cu), seen from below, so it is mirrored. 60 track segments and a ground pour.",
      },
    ],
    assets: {
      glb: "usb-uart.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "usb_uart.synth", note: "The .synth file Synth compiles" },
      { label: "Placement layout", path: "usb_uart.placement.layout.toml", note: "Where each part sits on the board, in board millimetres" },
      { label: "KiCad PCB", path: "kicad/usb_uart.kicad_pcb", note: "Routed board" },
      { label: "KiCad schematic", path: "kicad/usb_uart.kicad_sch", note: "Generated sheet" },
      { label: "KiCad symbols", path: "kicad/usb_uart.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/usb_uart.kicad_pro", note: "Project settings" },
      { label: "KiCad custom rules", path: "kicad/usb_uart.kicad_dru", note: "Copper to a board edge 0.3 mm, to a hole or NPTH hole 0.2 mm, from the manufacturer profile" },
      { label: "Bill of materials", path: "kicad/bom.csv", note: "Reference, value, description" },
      { label: "3D model", path: "usb-uart.glb", note: "Binary glTF, as shown in the viewer" },
      { label: "3D model (STEP)", path: "usb_uart.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work. The connector has no installed model, so only its pads appear" },
      { label: "Route record", path: "reports/usb_uart.routing.json", note: "Synth's routing run: router, settings, nets, segments, vias" },
      { label: "Design-rule check", path: "reports/usb_uart.drc.json", note: "KiCad 10 DRC report for the routed board" },
      { label: "Schematic ERC", path: "reports/usb_uart.erc.json", note: "KiCad 10.0.7 ERC report for the generated schematic" },
      { label: "Qualification matrix", path: "QUALIFICATION.md", note: "What was checked, what was not, and what is open" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Release gate result", path: "reports/release.json", note: "Synth's release gate record" },
      { label: "Prompt", path: "prompt.md", note: "A cleaned version you can run yourself" },
    ],
  },
  {
    slug: "buck",
    title: "24 V to 3.3 V buck converter",
    tagline: "24 V in. 3.3 V out. Power-good on the header.",
    status: `Engineering draft. Not fabricated. Not tested on hardware. Reviewed by ${reviewedBy}.`,
    qualification: {
      text: "This is an engineering draft and a showcase artifact. It is not a completed Class-B qualification result: the qualification matrix is published and its Section B lists the analysis that is still open, and Synth's release gate passing is not a qualification. The matrix, the gate results, the reviewer state and the file hashes are linked below.",
      evidence: [
        { label: "Qualification matrix and open items", path: "QUALIFICATION.md" },
        { label: "Release gate result", path: "reports/release.json" },
        { label: "Manufacturing-package gate result", path: "reports/release-fab.json" },
        { label: "SHA-256 of every published file", path: "SHA256SUMS" },
      ],
    },
    revision: BUCK_REVISION,
    mainRevision: BUCK_MAIN_REVISION,
    reportBuildRevision: BUCK_REPORT_BUILD_REVISION,
    reviewedBy,
    summary:
      "Intended use: a bench or prototype 24 V rail, with a 1 A load and a short input cable. It is not for automotive, industrial or mains-derived 24 V systems, and it is not a general-purpose module: the input has a PTC, a reverse-block Schottky and a TVS, but the board is not surge-tested and no thermal or loop-stability result exists. 24 V nominal (+10%, 26.4 V maximum) comes in on J1, and 3.3 V at 1 A comes out on J2, with power-good on pin 3. The converter is a TI LMR38010 at 800 kHz, with a 6.8 µH inductor and three 22 µF output capacitors. Feedback is taken from the output node, never from the switch node; the published negative twin takes it from SW, and the rule rejects it. Power-good is open drain with a 100 kΩ pull-up, and a green LED lights while PG is low. A second green LED shows the 3.3 V rail. A UVLO divider starts the converter at about 18.4 V and stops it at about 16.2 V.",
    renderAlt:
      "Ray-traced 3D view of a long green four-layer circuit board with a cylindrical electrolytic capacitor and a 2-pin connector on the left, an 8-pin regulator and a shielded inductor in the middle, and a 4-pin connector at the right edge",
    stats: [
      { label: "Overall size", value: "70.99 × 33.99 mm" },
      { label: "Layers", value: "4" },
      { label: "Nets routed", value: "13 of 13" },
      { label: "KiCad DRC", value: "0 errors, 0 warnings" },
    ],
    prompt: {
      summary:
        "A 24 V to 3.3 V, 1 A buck converter with a PTC, reverse-block Schottky and TVS on the input, power-good and thermal vias in the regulator pad, where every claim must be true and measured.",
      note: "There is no single prompt: the board came from an agent session plus hand review. The prompt below is a cleaned, self-contained version of that brief, with our local setup removed, so you can run it yourself. It is not the exact text we ran, and it describes the published board (the merged absmach/synth#110). A different run will not give an identical board.",
    },
    model: "Claude Sonnet 5.5 (claude-sonnet-5-5), run in Claude Code",
    keyParts: ["LMR38010", "SMBJ30A"],
    tools: [
      { name: "Synth MCP", use: "placement review and validation during the design; the placement review was not rerun on the final hand-pinned board" },
      { name: "Manufacturer datasheets", use: "TI, Vishay, Bourns, JST, Lite-On and Honor Elec datasheets, read from the web and cited in the qualification matrix" },
      { name: "Command line", use: "synth validate, synth registry qualify and synth export-kicad, then kicad-cli DRC, ERC, Gerber, drill, 3D render and GLB/STEP export. These did not go through MCP." },
    ],
    parts: [
      { ref: "U1", name: "TI LMR38010SDDAR", role: "24 V to 3.3 V synchronous buck, 1 A, 800 kHz, exposed pad on GND" },
      { ref: "L1", name: "Bourns SRN6045TA", role: "6.8 µH shielded inductor from SW to the output node" },
      { ref: "D1", name: "Vishay SS36", role: "3 A 60 V Schottky in series, reverse-polarity block" },
      { ref: "D2", name: "Vishay SMBJ30A", role: "600 W transient suppressor on the VIN node, 48.4 V clamp" },
      { ref: "F1", name: "Bourns MF-MSMF110/33X", role: "Resettable PTC, 1.1 A hold, 33 V maximum" },
      { ref: "C1", name: "Honor Elec 47 µF", role: "Input bulk electrolytic, 50 V" },
      { ref: "C2 C3", name: "10 µF and 220 nF", role: "50 V X7R ceramics at the VIN pin" },
      { ref: "C5 C6 C9", name: "3 × 22 µF", role: "25 V X7R output ceramics" },
      { ref: "R_UV_T R_UV_B", name: "1.37 MΩ and 100 kΩ", role: "UVLO divider: 18.4 V start, 16.2 V stop, typical" },
      { ref: "R_FB_T R_FB_B C7", name: "100 kΩ, 43.2 kΩ and 56 pF", role: "Feedback divider from the output node, 3.315 V typical" },
      { ref: "R_RT", name: "33 kΩ", role: "Sets the switching frequency to 800 kHz" },
      { ref: "R_PG", name: "100 kΩ", role: "Open-drain power-good pull-up to 3.3 V" },
      { ref: "D3 D4", name: "Lite-On LTST-C190KGKT", role: "Green power LED and green PG-fault LED, 470 Ω each; D4 is lit while PG is low" },
      { ref: "J1 J2", name: "JST XH", role: "2-pin 24 V input and 4-pin output: 3.3 V, GND, power-good, GND" },
      { ref: "H1 H2", name: "M2.5 mounting holes", role: "Non-plated holes in opposite corners" },
    ],
    checks: [
      { label: "Routing", value: "13 nets connected, 0 open; 97 segments, 21 vias, 200.08 mm of copper. Every segment is on F.Cu and all 21 vias are GND, six of them in U1's pad. Record: reports/buck.routing.json" },
      { label: "KiCad design-rule check", value: "0 errors, 0 warnings, 0 unconnected items, from `kicad-cli pcb drc --severity-all --refill-zones` with the project's custom rules (copper to a board edge 0.3 mm, to a hole or an NPTH hole 0.2 mm, from the JLCPCB profile). The ground pour is stored filled. Report: reports/buck.kicad-drc.json" },
      { label: "Schematic ERC", value: "0 violations, run with the KiCad libraries installed. Report: reports/buck.kicad-erc.json" },
      { label: "Release gate", value: "Passed: release_ready and fabrication_ready are true in Synth's records. That means Synth's own checks passed (routed, 0 open nets, KiCad DRC clean). It is not a manufacturing sign-off: nothing was fabricated or tested, and the fabrication note below applies. Records: reports/release.json, reports/release-fab.json, reports/buck.routing.json" },
      { label: "Fabrication note", value: "Six vias in U1's exposed pad are via-in-pad. The board declares jlc-filled-via and requires filled and capped vias. Not confirmed with a fab." },
      { label: "Manufacturing gate disagreement", value: "`synth check --fab` does not agree: that stage routes with KiCadRoutingTools, whose copper leaves 11 signal vias without a ground return via within 0.64 mm, so it fails manufacturing. The published board was routed with FreeRouting and has no W-SYNTH-DRC-016 finding. The qualification matrix keeps expect_fab = fail for that reason." },
      { label: "Part reviews", value: "Eight of the board's nine registry parts are covered by `synth registry qualify`, and all eight qualify (record: reports/registry-qualify.txt). LMR38010 and LTST-C190KGKT were reviewed on 2026-10-29, the rest of the reviewed parts on 2026-10-28. The generic passives and the mounting holes have no MPN or review record." },
      { label: "Published files", value: `Board, schematic, source, layout and report files are copied from absmach/synth#110 as merged, revision ${BUCK_REVISION} (qualification/class-b/buck/). The LMR38010 and LTST-C190KGKT reviewer-status paragraphs in QUALIFICATION.md are corrected to match the registry; the same fix is in absmach/synth#404. The 3D model, copper-layer SVGs, schematic SVG and the render are made from that board by KiCad 10.0.7 with the ground pours refilled.` },
      { label: "Synth build", value: `The routing and release reports were produced on Synth ${BUCK_REPORT_BUILD_REVISION}, the source_revision recorded in reports/buck.routing.json.` },
    ],
    limits: [
      "Four copper layers on KiCad's default 1.6 mm stackup, with GND pours on all four. There is no declared stackup and no controlled-impedance net.",
      "No thermal result. Synth's thermal-relief analysis is unsupported (the relief gap and spoke width are export defaults), U1's exposed pad carries six 0.3 mm vias where TI's datasheet asks for at least a 4 × 3 array of 10 mil vias, and no junction temperature is estimated. The datasheet's RθJA is not valid for design.",
      "The six vias in U1's pad are via-in-pad. The board declares jlc-filled-via and requires filled and capped vias; no fab has confirmed it.",
      "Input transient protection is datasheet-only. The SMBJ30A clamps at 48.4 V against the regulator's 85 V absolute maximum, but nothing was surge-tested, no IEC 61000-4-5 rating is claimed, and a sustained overvoltage relies on the PTC and the 50 V capacitors.",
      "Filtering and loop stability are unverified. TI's datasheet table has no 3.3 V row, the DC-bias derating of C2, C5, C6 and C9 is unknown, and crossover, phase margin and load-transient response were not computed or measured.",
      "Power-good behaviour is unverified. The connection, pull-up and LED are proven; the 110/112/114 % rising and 90/92/94 % falling thresholds, the 40 µs glitch filter and the 4 ms start-up delay are datasheet numbers that nothing here checks.",
      "Return-path analysis is a proximity test only. Every layer change is a GND via (all 21 vias are GND), and W-SYNTH-DRC-016 finds none within 0.64 mm, but Synth's capability descriptor still declares return-path analysis unsupported.",
      "The placement is hand-pinned and not scored. C3 is 0.82 mm and C2 1.46 mm from U1's VIN pad, and C5/C6/C9 are 0.83/2.29/0.70 mm from L1's output pad; R_PG is 22.63 mm from the PG pin and R_FB_B's ground is 11.31 mm from U1 GND, both left as they are.",
      "Synth's two gates disagree. `synth check --fab` (KiCadRoutingTools) fails manufacturing with 11 signal vias without a ground return via within 0.64 mm, while the published FreeRouting board has none; the matrix row keeps expect_fab = fail.",
      "Schematic readability is scored, not tidy: 0 overlapping text pairs, 7 texts with a wire through them and 1 wire crossing.",
      "The comment block in buck.synth still says there are no vias in U1's pad. The placement sidecar adds six, and the exported PCB and connectivity report list them.",
      "Nothing was fabricated, powered or measured. The generic passives have no MPN and no LCSC number, availability was not checked, and no human reference layout was compared.",
      "Earlier outlines were 58.0 × 32.6, 70.99 × 31.1 and 60.75 × 31.9 mm. The current 70.99 × 33.99 mm follows the pinned parts and corner holes, and the cause of the final size was not isolated.",
    ],
    source: { file: "buck.synth" },
    schematicAlt:
      "Schematic of the board: the input connector and protection, the UVLO divider, the LMR38010 buck with its inductor and output capacitors, the feedback divider, the power-good LEDs and the output connector, each in its own colored group box",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper layer with silkscreen: the input protection and connector on the left, the regulator and inductor in the middle, the output capacitors and connector on the right, over a ground pour",
        note: "Top copper (F.Cu) with silkscreen. 97 track segments, six thermal vias in U1's pad and a ground pour.",
      },
      {
        id: "inner1",
        label: "Inner 1",
        file: "layer-inner1.svg",
        alt: "Inner layer 1: a continuous ground plane with the through-hole connector pads",
        note: "Inner copper (In1.Cu), a GND pour.",
      },
      {
        id: "inner2",
        label: "Inner 2",
        file: "layer-inner2.svg",
        alt: "Inner layer 2: a second continuous ground plane with the through-hole connector pads",
        note: "Inner copper (In2.Cu), a GND pour.",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below: a ground plane with the through-hole connector pads",
        note: "Bottom copper (B.Cu), seen from below, so it is mirrored. A GND pour.",
      },
    ],
    assets: {
      glb: "buck.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "buck.synth", note: "The .synth file Synth compiles" },
      { label: "Negative twin", path: "buck_neg_fb_sw.synth", note: "The feedback-from-SW twin that must fail with E-SYNTH-POWER-011" },
      { label: "Placement layout", path: "buck.placement.layout.toml", note: "Where each part sits on the board, in board millimetres" },
      { label: "KiCad PCB", path: "kicad/buck.kicad_pcb", note: "Routed board" },
      { label: "KiCad schematic", path: "kicad/buck.kicad_sch", note: "Generated sheet" },
      { label: "KiCad symbols", path: "kicad/buck.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/buck.kicad_pro", note: "Project settings" },
      { label: "KiCad custom rules", path: "kicad/buck.kicad_dru", note: "Copper to a board edge 0.3 mm, to a hole or NPTH hole 0.2 mm, from the manufacturer profile" },
      { label: "Bill of materials", path: "kicad/bom.csv", note: "Reference, value, description" },
      { label: "Symbol library table", path: "kicad/sym-lib-table", note: "The symbol libraries the generated schematic uses" },
      { label: "3D model", path: "buck.glb", note: "Binary glTF, as shown in the viewer" },
      { label: "3D model (STEP)", path: "buck.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work" },
      { label: "Route record", path: "reports/buck.routing.json", note: "Synth's routing run: router, settings, nets, segments, vias" },
      { label: "Connectivity report", path: "reports/buck.connectivity.json", note: "Net-by-net connectivity and the via-in-pad list" },
      { label: "Registry qualification", path: "reports/registry-qualify.txt", note: "synth registry qualify output for the eight parts it covers" },
      { label: "Design-rule check", path: "reports/buck.kicad-drc.json", note: "KiCad 10 DRC report for the routed board" },
      { label: "Schematic ERC", path: "reports/buck.kicad-erc.json", note: "KiCad 10.0.7 ERC report for the generated schematic" },
      { label: "Release gate result", path: "reports/release.json", note: "Synth's source and DRC release record" },
      { label: "Manufacturing-package gate result", path: "reports/release-fab.json", note: "Synth's record for the Gerber, drill and pick-and-place package" },
      { label: "Qualification matrix", path: "QUALIFICATION.md", note: "What was checked, what was not, and what is open. Published as merged; its reproduce section and the Gerber, drill, pick-and-place and pad-gap files live in absmach/synth#110" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip. Regenerated for this folder; the matrix's hash paragraph describes the Synth repository copy" },
      { label: "Prompt", path: "prompt.md", note: "A cleaned version you can run yourself" },
    ],
  },
  {
    slug: "bldc-power",
    title: "BLDC power stage",
    tagline: "Three half bridges for a 24 V, 10 A motor.",
    status: `Draft from an open, unmerged Synth branch. Not fabricated, not powered, not hardware-tested. Reviewed by ${reviewedBy} in the registry at the part level; no independent review.`,
    qualification: {
      text: "This is an engineering draft and a showcase artifact, not a completed Class D qualification. It comes from absmach/synth#416, which is open and unmerged, so the files may change or be withdrawn. The router reports connected and DRC-clean at 0 errors, but the board has not been fabricated, powered or tested, and the shunt path, thermal, EMC and fabrication reviews are open.",
      evidence: [
        { label: "Qualification record and open items", path: "README.md" },
        { label: "Cross-board pin mapping", path: "interboard_mappings.json" },
        { label: "Fabrication package (preview, not release evidence)", path: "fab/gerbers.zip" },
        { label: "SHA-256 of every published file", path: "SHA256SUMS" },
      ],
    },
    qualificationRecord: "README.md",
    revision: BLDC_REVISION,
    mainRevision: BLDC_MAIN_REVISION,
    reportBuildRevision: BLDC_REPORT_BUILD_REVISION,
    reviewedBy,
    summary:
      "Intended use: the power stage of a two-board BLDC motor stack, for 24 V and up to 10 A. It is an unmerged draft, not a product. The 24 V input goes through an IRF4905 P-FET reverse-polarity stage, an SMBJ30A TVS and two 470 µF bulk capacitors. Three half bridges of BSC030N08NS5 FETs drive the phases, with three IR2101 gate drivers, 5 mΩ low-side shunts, MCP6022 gain-40 amplifiers, and an overcurrent comparator that drives FAULT_N and removes the gate-driver supply. An LMR38010 makes 12 V from the bus for the gate drivers and the control board. The phases leave on a 3-pin screw terminal, and a 2x10 board-to-board socket carries the gate, sense, bus, 12 V and ground signals to the control board. The board is 90.0 × 66.0 mm on four layers.",
    renderAlt:
      "Angled 3D view of a green four-layer power board with a large green three-phase screw terminal at the front-left, two blue bulk electrolytic capacitors, six power FETs and three gate-driver ICs in the middle, a 12 V buck beside them, and a 2x10 board-to-board socket at the right edge",
    stats: [
      { label: "Overall size", value: "90.0 × 66.0 mm" },
      { label: "Layers", value: "4" },
      { label: "Nets routed", value: "60 of 60" },
      { label: "KiCad DRC", value: "0 errors, 7 warnings" },
    ],
    prompt: {
      summary:
        "A 24 V, 10 A three-phase BLDC power stage with reverse protection, IR2101 gate drivers, shunt current sensing, an overcurrent flag and a 12 V buck, where every claim must be true and measured.",
      note: "There is no single prompt: the board was built by an agent and then changed by review rounds, including the auto placement and a re-export on the current tools. The prompt below is a cleaned, self-contained version of the brief, with our local setup removed, so you can run it yourself. It is not the exact text we ran, and it describes a board that is still on an open, unmerged branch.",
    },
    model: "Synth MCP agent sessions (model not recorded in the board folder), with hand review",
    keyParts: ["BSC030N08NS5", "IR2101", "MCP6022", "LMR38010"],
    tools: [
      { name: "Synth MCP", use: "the brief asked for the design through the MCP server; the published record is the source and the router result" },
      { name: "Manufacturer datasheets", use: "Infineon, TI, Vishay, Diodes, Bourns and LCSC datasheets, cited in the README's part review" },
      { name: "KiCad and KiCadRoutingTools", use: "RePlAce placement, KiCadRoutingTools routing, and kicad-cli DRC, ERC, Gerber, STEP and render export. FreeRouting was not used." },
    ],
    parts: [
      { ref: "Q_UH Q_UL Q_VH Q_VL Q_WH Q_WL", name: "Infineon BSC030N08NS5", role: "Three half bridges, 80 V 100 A SuperSO8 FETs" },
      { ref: "U_GD_U U_GD_V U_GD_W", name: "IR2101", role: "High/low-side gate drivers for the three phases" },
      { ref: "U_CS1 U_CS2", name: "TI MCP6022", role: "Gain-40 current-sense amplifiers for the three 5 mΩ shunts" },
      { ref: "U_BUCK", name: "TI LMR38010", role: "12 V buck from the 24 V bus for the gate drivers and the control board" },
      { ref: "Q_REV Q_GE", name: "Infineon IRF4905", role: "Reverse-polarity P-FET and the gate-driver supply switch" },
      { ref: "R_SH_U R_SH_V R_SH_W", name: "5 mΩ 1 % 2512", role: "Low-side phase current shunts" },
      { ref: "D_TVS", name: "SMBJ30A", role: "30 V standoff transient suppressor on the 24 V rail" },
      { ref: "C_BULK1 C_BULK2", name: "2 × 470 µF 50 V", role: "Input bulk capacitors" },
      { ref: "J_PWR", name: "2-pin terminal block", role: "24 V input" },
      { ref: "J_MOTOR", name: "3-pin terminal block", role: "Three motor phases" },
      { ref: "J_B2B", name: "2x10 board-to-board socket", role: "Gate drive, current sense, bus and 12 V to the control board" },
      { ref: "H1 to H4", name: "M2.5 non-plated holes", role: "Mounting holes in the four corners" },
    ],
    checks: [
      { label: "Routing", value: "60 nets connected, 0 open; 1794 track segments, 275 vias, 3150.6 mm of copper. Placed by RePlAce inside the declared outline and routed with KiCadRoutingTools on the four-layer JLCPCB stackup. The branch reports connected, DRC-clean and 0 blocking; no Synth routing report is published." },
      { label: "KiCad design-rule check", value: "0 errors, 7 warnings, 0 unconnected items, from `kicad-cli pcb drc --severity-all --refill-zones` on the published board: 4 silkscreen-over-copper, 2 silkscreen-over-edge and 1 dangling track end. The README's DRC-clean claim means 0 errors; the warnings include the silkscreen overlaps it names." },
      { label: "Schematic ERC", value: "0 errors, 14 warnings, all `lib_symbol_mismatch`: BSC030N08NS5 against `Transistor_FET`, MCP6022 against `Amplifier_Operational`, and 2N3904 against `Transistor_BJT`. No connectivity errors." },
      { label: "Simulation", value: "ngspice on the sub-circuits, not a full-board simulation: gate dead time, bootstrap hold-up, overcurrent trip range 11.9 to 13.8 A, and the 12 V buck ripple at 0.65 A (1.12 A p-p inductor ripple, 8.0 mV output ripple). No loop or transient result." },
      { label: "Current capacity", value: "IPC-2221 hand calculation, not a thermal measurement: 2 oz outer / 1 oz inner. A 2.0 mm outer track carries 8.9 A at 20 °C rise and 10.6 A at 30 °C, so the 10 A VBUS and PHASE tracks are about 25 °C on one layer. A 2.0 mm inner track carries 2.7 A. The shunt path check gives FET-source to shunt resistance of 14.17 mΩ on SHUNT_V and 7.04 mΩ on SHUNT_W at 10 A; both are open layout defects, and SHUNT_U could not be modelled." },
      { label: "Cross-board checks", value: "The J_B2B mapping has 20 pin pairs. Four multiboard tests pass: the good mapping 20/20, a swapped pair, a dropped pair, and 12 V placed on a 3.3 V pin. The check is structural, not an electrical simulation." },
      { label: "Part reviews", value: "The registry records a part-level review for every part used by the stack on 2026-12-07/08. The header drawings do not print a maximum voltage (only dielectric withstand), and the MCP6022 maximum current is not a datasheet limit. This is not an independent review." },
      { label: "Release state", value: "No release verdict: the board is on an open, unmerged branch. The Gerbers, BOM and CPL in fab/ are a preview exported with the current tools, not release evidence. Not fabricated, not powered, not hardware-tested." },
      { label: "Published files", value: `Source, README, KiCad project, fabrication preview, board STEP and mapping are from the #416 branch at ${BLDC_REVISION}, based on main ${BLDC_MAIN_REVISION}. The copper-layer SVGs, schematic SVG, GLB and render are made from that board with KiCad 10.0.7.` },
      { label: "Synth build", value: `The board was placed and routed on the #416 branch at ${BLDC_REVISION}, based on main ${BLDC_MAIN_REVISION}. No Synth validation report is published; the router result is the one the branch reports. KiCad 10.0.7 was used for the checks and exports.` },
    ],
    limits: [
      "Draft from absmach/synth#416, which is open and unmerged. The files may change or be withdrawn. Not fabricated, not powered and not hardware-tested.",
      "No release verdict. The fab files are a preview, not release evidence, and no fabrication review exists.",
      "The shunt path is an open layout defect: SHUNT_V and SHUNT_W measure 14.17 mΩ and 7.04 mΩ from FET source to shunt, against the shunt's own 50 mV at 10 A. The 10 A rating is marginal on the 5 mm, 1.0 mm neck-downs and needs a copper zone or a wider rule plus a thermal measurement.",
      "The two boards do not share standoffs: the power board is 90 × 66 mm and the control board 64 × 36 mm, so the mounting holes have different spans.",
      "The overcurrent comparator is not latched; firmware must latch FAULT_N. The TIM1 dead time (DTG = 45, 703 ns) exists only in the notes; the stack's PWM firmware is in the Synth branch but was not run on hardware.",
      "The README's opening sentence still says 76 × 56 mm. The source, the published PCB and this page use the current 90 × 66 mm outline; the README's own Known gaps section also says 90 × 66 mm.",
      "The IR2101 needs a 3.0 V minimum high input and the MCU drives 3.3 V. No margin or timing measurement was made.",
      "No signal-integrity, EMC or thermal measurement; no current-capacity measurement. The current numbers are IPC-2221 hand calculations.",
      "The registry's header maximum voltage is not printed in the drawings, and the MCP6022 maximum current is not a datasheet limit. Part reviews are registry records, not an independent review.",
      "The two screw terminals have no `mating_face`, so the plug-direction snapshot test skips them. The terminals' orientation was set by review, not by a check.",
      "Test points are on the front, not the back; moving them shifts the golden hashes.",
      "The silkscreen has 6 DRC warnings, the ERC has 14 library-symbol warnings, and the board has one dangling track end. None was fixed for this preview.",
      "Reproducing the route needs `SYNTH_PLACE_REPLACE=1` and a 9000 s router timeout; the default 20 minutes ends before the second net order and leaves nets open.",
    ],
    source: { file: "power.synth" },
    schematicAlt:
      "Schematic of the power stage: the 24 V input and reverse protection, the over-current flag, the three-phase bridge and gate drivers, bus and current sense, the 12 V buck, the board-to-board header and the mounting holes, each in its own group box",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper with the 24 V input and bulk capacitors at the left, the three half bridges, gate drivers and shunt amplifiers in the middle, the 12 V buck and the 2x10 socket at the right, over a ground pour",
        note: "Top copper (F.Cu) with silkscreen. Signal routing, components and a GND pour.",
      },
      {
        id: "inner1",
        label: "Inner 1",
        file: "layer-inner1.svg",
        alt: "Inner layer 1: a ground pour with signal routing and via stitching",
        note: "Inner copper (In1.Cu), a GND pour with signal routing.",
      },
      {
        id: "inner2",
        label: "Inner 2",
        file: "layer-inner2.svg",
        alt: "Inner layer 2: a ground pour with signal routing and via stitching",
        note: "Inner copper (In2.Cu), a GND pour with signal routing.",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below: a ground pour with signal routing",
        note: "Bottom copper (B.Cu), seen from below, so it is mirrored. A GND pour with signal routing.",
      },
    ],
    assets: {
      glb: "bldc_power.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "power.synth", note: "The .synth file Synth compiles" },
      { label: "Qualification record", path: "README.md", note: "What was checked, what is not verified and the open layout defects" },
      { label: "Cross-board pin mapping", path: "interboard_mappings.json", note: "The 20 J_B2B pin pairs shared with the control board" },
      { label: "KiCad PCB", path: "kicad/bldc_power.kicad_pcb", note: "Routed four-layer board" },
      { label: "KiCad schematic", path: "kicad/bldc_power.kicad_sch", note: "Generated sheet" },
      { label: "KiCad symbols", path: "kicad/bldc_power.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/bldc_power.kicad_pro", note: "Project settings" },
      { label: "KiCad custom rules", path: "kicad/bldc_power.kicad_dru", note: "The board's design rules" },
      { label: "Symbol library table", path: "kicad/sym-lib-table", note: "The symbol libraries the generated schematic uses" },
      { label: "Bill of materials", path: "fab/bom.csv", note: "The fabrication preview BOM" },
      { label: "Placement file", path: "fab/cpl.csv", note: "The fabrication preview placement" },
      { label: "Gerbers", path: "fab/gerbers.zip", note: "The fabrication preview Gerbers and drill. Not release evidence" },
      { label: "Schematic (PDF)", path: "images/schematic.pdf", note: "The one-page schematic as a vector PDF" },
      { label: "3D model", path: "bldc_power.glb", note: "Binary glTF for the viewer" },
      { label: "3D model (STEP)", path: "bldc_power.step", note: "The whole board, for CAD and enclosure work" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip. Regenerated for this folder" },
      { label: "Prompt", path: "prompt.md", note: "A cleaned version you can run yourself" },
    ],
  },
  {
    slug: "bldc-control",
    title: "BLDC control board",
    tagline: "The STM32 controller for the power stack.",
    status: `Draft from an open, unmerged Synth branch. Not fabricated, not powered, not hardware-tested. Reviewed by ${reviewedBy} in the registry at the part level; no independent review.`,
    qualification: {
      text: "This is an engineering draft and a showcase artifact, not a completed Class D qualification. It comes from absmach/synth#416, which is open and unmerged, so the files may change or be withdrawn. The router reports connected and DRC-clean at 0 errors, but the board has not been fabricated, powered or tested, and the thermal, EMC, firmware and fabrication reviews are open.",
      evidence: [
        { label: "Qualification record and open items", path: "README.md" },
        { label: "Cross-board pin mapping", path: "interboard_mappings.json" },
        { label: "Fabrication package (preview, not release evidence)", path: "fab/gerbers.zip" },
        { label: "SHA-256 of every published file", path: "SHA256SUMS" },
      ],
    },
    qualificationRecord: "README.md",
    revision: BLDC_REVISION,
    mainRevision: BLDC_MAIN_REVISION,
    reportBuildRevision: BLDC_REPORT_BUILD_REVISION,
    reviewedBy,
    summary:
      "Intended use: the control board of a two-board BLDC motor stack. It is an unmerged draft, not a product. It stacks on the power board through a 2x10 header and carries an STM32G030K8T6 in LQFP-32 with six complementary TIM1 gate-drive outputs, hardware dead time and FAULT_N on the break input. It has three Hall inputs, an encoder header, four ADC channels for phase current, bus and 12 V sense, and USART1 on a half-duplex THVD1450D RS-485 transceiver with ESD. A LMR38010 makes 3.3 V from the 12 V rail, with an SWD header and a BOOT button. The board is 64.0 × 36.0 mm on six layers.",
    renderAlt:
      "Angled 3D view of a small green six-layer control board with a 2x10 header along the back edge, an STM32 LQFP in the middle, a 3.3 V buck and its inductor at the front-left, several small headers along the front and left edges, and a BOOT button",
    stats: [
      { label: "Overall size", value: "64.0 × 36.0 mm" },
      { label: "Layers", value: "6" },
      { label: "Nets routed", value: "44 of 44" },
      { label: "KiCad DRC", value: "0 errors, 4 warnings" },
    ],
    prompt: {
      summary:
        "A six-layer STM32G030 BLDC control board that stacks on the power stage through a 2x10 header, with six complementary PWM outputs, Hall and encoder inputs, current sense, RS-485 and a 3.3 V buck, where every claim must be true and measured.",
      note: "There is no single prompt: the board was built by an agent and then changed by review rounds, including the auto placement and a re-export on the current tools. The prompt below is a cleaned, self-contained version of the brief, with our local setup removed, so you can run it yourself. It is not the exact text we ran, and it describes a board that is still on an open, unmerged branch.",
    },
    model: "Synth MCP agent sessions (model not recorded in the board folder), with hand review",
    keyParts: ["STM32G030K8T6", "THVD1450D", "LMR38010"],
    tools: [
      { name: "Synth MCP", use: "the brief asked for the design through the MCP server; the published record is the source and the router result" },
      { name: "Manufacturer datasheets", use: "ST, TI, Bourns, Lite-On and LCSC datasheets, cited in the README's part review" },
      { name: "KiCad and KiCadRoutingTools", use: "RePlAce placement, KiCadRoutingTools routing, and kicad-cli DRC, ERC, Gerber, STEP and render export. FreeRouting was not used." },
    ],
    parts: [
      { ref: "U1", name: "ST STM32G030K8T6", role: "LQFP-32 MCU: six complementary TIM1 outputs, Hall, ADC, USART1" },
      { ref: "U_BUCK", name: "TI LMR38010", role: "12 V to 3.3 V buck for the control board" },
      { ref: "U_RS485", name: "TI THVD1450D", role: "Half-duplex RS-485 transceiver with ESD diodes" },
      { ref: "J_B2B", name: "2x10 board-to-board header", role: "Gate drive, current sense, bus and 12 V from the power board" },
      { ref: "J_HALL_U J_HALL_V J_HALL_W", name: "Three 1x3 headers", role: "Hall inputs with 10 k pull-ups and 1 k series resistors" },
      { ref: "J_ENC", name: "1x4 header", role: "Encoder input on TIM3" },
      { ref: "J_RS485", name: "1x3 header", role: "RS-485 A/B/GND with 120 Ω termination" },
      { ref: "J_SWD", name: "1x4 header", role: "SWD debug" },
      { ref: "SW_BOOT", name: "Tactile switch", role: "BOOT0 button" },
      { ref: "D_LED_STATUS D_LED_FAULT", name: "Lite-On LTST-C190 LEDs", role: "Status and FAULT indicators" },
      { ref: "H1 to H4", name: "M2.5 non-plated holes", role: "Mounting holes in the four corners" },
    ],
    checks: [
      { label: "Routing", value: "44 nets connected, 0 open; 613 track segments, 156 vias, 1615.6 mm of copper. Placed by RePlAce inside the declared outline and routed with KiCadRoutingTools on the six-layer JLCPCB stackup, with `escape { off }` on the LQFP-32. The branch reports connected, DRC-clean and 0 blocking; no Synth routing report is published." },
      { label: "KiCad design-rule check", value: "0 errors, 4 warnings, 0 unconnected items, from `kicad-cli pcb drc --severity-all --refill-zones` on the published board: all four are silkscreen-over-copper. The README's DRC-clean claim means 0 errors; the silkscreen warnings are the ones it names." },
      { label: "Schematic ERC", value: "0 errors, 6 warnings: four `isolated_pin_label` and two `no_connect_connected`. No connectivity errors; the no-connect warnings are pins that are connected in the schematic." },
      { label: "Cross-board checks", value: "The J_B2B mapping has 20 pin pairs. Four multiboard tests pass: the good mapping 20/20, a swapped pair, a dropped pair, and 12 V placed on a 3.3 V pin. The check is structural, not an electrical simulation." },
      { label: "Part reviews", value: "The registry records a part-level review for every part used by the stack on 2026-12-07/08. The header drawings do not print a maximum voltage, and the MCP6022 maximum current is not a datasheet limit. This is not an independent review." },
      { label: "Firmware", value: "The stack's PWM firmware and its test are in the Synth branch, not in this download, and were not run on hardware. The TIM1 dead time (DTG = 45, 703 ns) exists only in the notes." },
      { label: "Release state", value: "No release verdict: the board is on an open, unmerged branch. The Gerbers, BOM and CPL in fab/ are a preview exported with the current tools, not release evidence. Not fabricated, not powered, not hardware-tested." },
      { label: "Published files", value: `Source, README, KiCad project, fabrication preview, board STEP and mapping are from the #416 branch at ${BLDC_REVISION}, based on main ${BLDC_MAIN_REVISION}. The copper-layer SVGs, schematic SVG, GLB and render are made from that board with KiCad 10.0.7.` },
      { label: "Synth build", value: `The board was placed and routed on the #416 branch at ${BLDC_REVISION}, based on main ${BLDC_MAIN_REVISION}. No Synth validation report is published; the router result is the one the branch reports. KiCad 10.0.7 was used for the checks and exports.` },
    ],
    limits: [
      "Draft from absmach/synth#416, which is open and unmerged. The files may change or be withdrawn. Not fabricated, not powered and not hardware-tested.",
      "No release verdict. The fab files are a preview, not release evidence, and no fabrication review exists.",
      "The two boards do not share standoffs: the power board is 90 × 66 mm and the control board 64 × 36 mm, so the mounting holes have different spans.",
      "The overcurrent comparator is not latched; firmware must latch FAULT_N. The TIM1 dead time (DTG = 45, 703 ns) exists only in the notes because the repo has no firmware run on hardware.",
      "The IR2101 on the power board needs a 3.0 V minimum high input and this MCU drives 3.3 V. No margin or timing measurement was made.",
      "No firmware was run on hardware; the stack's PWM firmware and its test are not in this download. Hall, encoder, RS-485, SWD and the ADC channels were not exercised.",
      "No signal-integrity, EMC or thermal measurement.",
      "The registry's header maximum voltage is not printed in the drawings, and the MCP6022 maximum current is not a datasheet limit. Part reviews are registry records, not an independent review.",
      "The silkscreen has 4 DRC warnings, the ERC has 6 warnings (four isolated labels and two no-connect pins), and neither is clean.",
      "Test points are on the front, not the back; moving them shifts the golden hashes.",
      "Reproducing the route needs `SYNTH_PLACE_REPLACE=1` and a 9000 s router timeout; the default 20 minutes can end before the via-in-pad retry finishes.",
    ],
    source: { file: "control.synth" },
    schematicAlt:
      "Schematic of the control board: the board-to-board header, the 3.3 V buck, the STM32 MCU, RS-485, status LEDs, Hall inputs, debug, encoder, sense and mounting holes, each in its own group box",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper with the 2x10 header at the back edge, the STM32 and its decoupling in the middle, the 3.3 V buck at the front-left, the headers on the edges and the LEDs, over a ground pour",
        note: "Top copper (F.Cu) with silkscreen. Signal routing, components and a GND pour.",
      },
      {
        id: "inner1",
        label: "Inner 1",
        file: "layer-inner1.svg",
        alt: "Inner layer 1: a ground pour with signal routing and via stitching",
        note: "Inner copper (In1.Cu), a GND pour with signal routing.",
      },
      {
        id: "inner2",
        label: "Inner 2",
        file: "layer-inner2.svg",
        alt: "Inner layer 2: a ground pour with signal routing and via stitching",
        note: "Inner copper (In2.Cu), a GND pour with signal routing.",
      },
      {
        id: "inner3",
        label: "Inner 3",
        file: "layer-inner3.svg",
        alt: "Inner layer 3: a ground pour with signal routing and via stitching",
        note: "Inner copper (In3.Cu), a GND pour with signal routing.",
      },
      {
        id: "inner4",
        label: "Inner 4",
        file: "layer-inner4.svg",
        alt: "Inner layer 4: a ground pour with signal routing and via stitching",
        note: "Inner copper (In4.Cu), a GND pour with signal routing.",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below: a ground pour with signal routing",
        note: "Bottom copper (B.Cu), seen from below, so it is mirrored. A GND pour with signal routing.",
      },
    ],
    assets: {
      glb: "bldc_control.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "control.synth", note: "The .synth file Synth compiles" },
      { label: "Qualification record", path: "README.md", note: "What was checked, what is not verified and the open items" },
      { label: "Cross-board pin mapping", path: "interboard_mappings.json", note: "The 20 J_B2B pin pairs shared with the power board" },
      { label: "KiCad PCB", path: "kicad/bldc_control.kicad_pcb", note: "Routed six-layer board" },
      { label: "KiCad schematic", path: "kicad/bldc_control.kicad_sch", note: "Generated sheet" },
      { label: "KiCad symbols", path: "kicad/bldc_control.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/bldc_control.kicad_pro", note: "Project settings" },
      { label: "KiCad custom rules", path: "kicad/bldc_control.kicad_dru", note: "The board's design rules" },
      { label: "Symbol library table", path: "kicad/sym-lib-table", note: "The symbol libraries the generated schematic uses" },
      { label: "Bill of materials", path: "fab/bom.csv", note: "The fabrication preview BOM" },
      { label: "Placement file", path: "fab/cpl.csv", note: "The fabrication preview placement" },
      { label: "Gerbers", path: "fab/gerbers.zip", note: "The fabrication preview Gerbers and drill. Not release evidence" },
      { label: "Schematic (PDF)", path: "images/schematic.pdf", note: "The one-page schematic as a vector PDF" },
      { label: "3D model", path: "bldc_control.glb", note: "Binary glTF for the viewer" },
      { label: "3D model (STEP)", path: "bldc_control.step", note: "The whole board, for CAD and enclosure work" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip. Regenerated for this folder" },
      { label: "Prompt", path: "prompt.md", note: "A cleaned version you can run yourself" },
    ],
  },
];
