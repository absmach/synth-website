import { reviewers } from "./showcase-review.ts";
export interface Board {
  slug: string;
  title: string;
  tagline: string;
  status: string;
  qualification: { text: string; evidence: { label: string; path: string }[] };
  revision: string;
  mainRevision: string;
  reportBuildRevision: string;
  reviewedBy: string;
  /** Two or three plain sentences: what the board does and who it is for. No jargon and no claim the page does not back. */
  whatItDoes: string;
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
  /** Shown under the schematic when the page image differs from the KiCad sheets, for example all sheets tiled on one page. */
  schematicNote?: string;
  layers: { id: string; label: string; file: string; alt: string; note: string }[];
  assets: { glb: string; render: string; schematic: string };
  files: { label: string; path: string; note: string }[];
}

const reviewedBy = reviewers;
// Published artifacts are byte-identical to the merged Synth commit; the reports name the Synth build they came from.
const USB_REVISION = "de3613e";
const USB_MAIN_REVISION = "e6455e1";
const USB_REPORT_BUILD_REVISION = "e6455e1";
const BUCK_REVISION = "f1d3947";
const BUCK_MAIN_REVISION = "a79570c";
const BUCK_REPORT_BUILD_REVISION = "a79570c";

export const boards: Board[] = [
  {
    slug: "usb-uart",
    title: "USB-C dual UART and RS-485 adapter",
    tagline: "A USB-C adapter with a TTL serial port and an RS-485 port.",
    status: `Engineering draft. Not fabricated. Not tested on hardware. Reviewed by ${reviewedBy}.`,
    qualification: {
      text: "This is an engineering draft and a showcase artifact. It is not a completed Class-B qualification result: the write-up in the Synth repository lists what was checked and what is still open, and passing the checks here is not a qualification. The write-up, the KiCad design-rule and schematic checks and the file hashes are linked below.",
      evidence: [
        { label: "Qualification write-up and open items", path: "README.md" },
        { label: "KiCad design-rule check", path: "reports/usb_uart.kicad-drc.json" },
        { label: "Schematic ERC", path: "reports/usb_uart.kicad-erc.json" },
        { label: "SHA-256 of every published file", path: "SHA256SUMS" },
      ],
    },
    revision: USB_REVISION,
    mainRevision: USB_MAIN_REVISION,
    reportBuildRevision: USB_REPORT_BUILD_REVISION,
    reviewedBy,
    whatItDoes:
      "A small adapter that gives one USB-C cable two serial ports: a 3.3 V or 5 V port for debugging microcontroller boards, and an RS-485 port for industrial gear such as Modbus sensors and meters. Built for the bench and short cables.",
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
      note: "This is the prompt file published with the board in the Synth repository, word for word. A different run will not give an identical board.",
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
      { ref: "J1", name: "USB-C receptacle", role: "HRO TYPE-C-31-M-12: power and data in" },
      { ref: "H1 to H4", name: "M2.5 mounting holes", role: "Four 2.5 mm holes, two in the top corners and two at the sides" },
      { ref: "J_VIO", name: "3-pin jumper", role: "Picks 3.3 V or 5 V for the serial I/O" },
      { ref: "D3 D4 D7", name: "Lite-On LTST-C190 LEDs", role: "Green on VIO; red TX LEDs on TXD0 and TXD1, fed from VIO, so they are dark while a line idles" },
      { ref: "J2 J3 J4", name: "3-pin headers", role: "TTL serial, flow control and the RS-485 bus" },
    ],
    checks: [
      { label: "Routing", value: "26 nets connected, 0 unconnected items in KiCad's design-rule check; 273 track segments (213 on F.Cu, 60 on B.Cu), 43 vias, 515.4 mm of copper. Counted from kicad/usb_uart.kicad_pcb." },
      { label: "KiCad design-rule check", value: "0 errors, 0 warnings, 0 unconnected items, from `kicad-cli pcb drc --severity-all --refill-zones` with the project's custom rules (copper to a board edge 0.3 mm, to a hole or an NPTH hole 0.2 mm, from the JLCPCB profile) and KiCad 10.0.8. Report: reports/usb_uart.kicad-drc.json" },
      { label: "Schematic ERC", value: "0 violations, run with the KiCad libraries installed. Report: reports/usb_uart.kicad-erc.json" },
      { label: "Fabrication note", value: "One via-in-pad: the U1 exposed-pad ground via needs filled and capped vias at the fab. Not confirmed with a fab." },
    ],
    limits: [
      "Two copper layers and no declared stackup: the exporter writes the 1.6 mm default. There is no inner reference plane, so a return current under an outer-layer track has to use the F.Cu or B.Cu ground pour.",
      "The USB pair is not impedance-controlled or coupled. A 90 Ω differential pair needs about 1.18 mm traces at 1.6 mm on two layers, so no impedance target is declared. Counted from the committed board: both lines are on F.Cu with no via, 38.63 mm (D+) and 13.52 mm (D-), 25.11 mm of skew (about 0.2 percent of a 12 Mb/s bit). Not an independent review.",
      "R_TERM (120 Ω 1 %) is permanently across A and B; there is no jumper for it. Every node on the bus is terminated whether or not it is the end node. Intended use is bench or lab, short cables, point-to-point or the last node on a bus.",
      "The RS-485 pair has no external TVS and no common-mode choke. Only the THVD1450's on-chip ±18 kV IEC contact ESD protects the bus; TI's 1 kV surge circuit is not built and the bus is not surge-tested. A surge TVS, series resistors and a selectable termination are left for a later revision.",
      "The U1 exposed-pad ground via needs filled and capped vias. Not confirmed with a fab.",
      "No VBUS bulk capacitor, fuse, or reverse and inrush protection.",
      "Part availability, JLCPCB assembly and LCSC numbers were not checked, and nothing was fabricated, powered or measured.",
      "Header pin labels (GND, TXD1, RXD1 and so on) exist only in the schematic: Synth has no silkscreen text for them.",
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
      { label: "USB-C receptacle 3D model", path: "models/USB_C_Receptacle_HRO_TYPE-C-31-M-12.step", note: "HRO TYPE-C-31-M-12 receptacle model from the absmach/synth#446 package; used for the 3D model and render only" },
      { label: "3D model (STEP)", path: "usb_uart.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work" },
      { label: "Design-rule check", path: "reports/usb_uart.kicad-drc.json", note: "KiCad 10.0.8 DRC report for the routed board, zones refilled" },
      { label: "Schematic ERC", path: "reports/usb_uart.kicad-erc.json", note: "KiCad 10.0.8 ERC report for the generated schematic" },
      { label: "Qualification write-up", path: "README.md", note: "What was checked, what was not, and what is open, from the Synth repository" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "buck",
    title: "24 V to 3.3 V buck converter",
    tagline: "A 24 V to 3.3 V converter with a power-good signal.",
    status: `Engineering draft. Not fabricated. Not tested on hardware. Reviewed by ${reviewedBy}.`,
    qualification: {
      text: "This is an engineering draft and a showcase artifact. It is not a completed Class-B qualification result: the write-up in the Synth repository lists what was checked and what is still open, and passing the checks here is not a qualification. The write-up, the KiCad design-rule and schematic checks and the file hashes are linked below.",
      evidence: [
        { label: "Qualification write-up and open items", path: "README.md" },
        { label: "KiCad design-rule check", path: "reports/buck.kicad-drc.json" },
        { label: "Schematic ERC", path: "reports/buck.kicad-erc.json" },
        { label: "SHA-256 of every published file", path: "SHA256SUMS" },
      ],
    },
    revision: BUCK_REVISION,
    mainRevision: BUCK_MAIN_REVISION,
    reportBuildRevision: BUCK_REPORT_BUILD_REVISION,
    reviewedBy,
    whatItDoes:
      "A power module that turns 24 V into 3.3 V at up to 1 A, with a power-good signal on its header. Built for a bench or prototype rail with a short input cable.",
    summary:
      "Intended use: a bench or prototype 24 V rail, with a 1 A load and a short input cable. It is not for automotive, industrial or mains-derived 24 V systems, and it is not a general-purpose module: the input has a PTC, a reverse-block Schottky and a TVS, but the board is not surge-tested and no thermal or loop-stability result exists. 24 V nominal (+10%, 26.4 V maximum) comes in on J1, and 3.3 V at 1 A comes out on J2, with power-good on pin 3. The converter is a TI LMR38010 at 800 kHz, with a 6.8 µH inductor and three 22 µF output capacitors. Feedback is taken from the output node, never from the switch node; the published negative twin takes it from SW, and the rule rejects it. Power-good is open drain with a 100 kΩ pull-up, and a green LED lights while PG is low. A second green LED shows the 3.3 V rail. A UVLO divider starts the converter at about 18.4 V and stops it at about 16.2 V.",
    renderAlt:
      "Ray-traced 3D view of a long green four-layer circuit board with a cylindrical electrolytic capacitor and a 2-pin connector on the left, an 8-pin regulator and a shielded inductor in the middle, and a 4-pin connector at the right edge",
    stats: [
      { label: "Overall size", value: "64.99 × 24.99 mm" },
      { label: "Layers", value: "4" },
      { label: "Nets routed", value: "13 of 13" },
      { label: "KiCad DRC", value: "0 errors, 25 library warnings" },
    ],
    prompt: {
      summary:
        "A 24 V to 3.3 V, 1 A buck converter with a PTC, reverse-block Schottky and TVS on the input, power-good and thermal vias in the regulator pad, where every claim must be true and measured.",
      note: "This is the prompt file published with the board in the Synth repository, word for word. A different run will not give an identical board.",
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
      { ref: "C2 C10 C11 C3", name: "3 × 10 µF and 220 nF", role: "50 V X7R ceramics at the VIN pin" },
      { ref: "C5 C6 C9", name: "3 × 22 µF", role: "25 V X5R output ceramics" },
      { ref: "R_UV_T R_UV_B", name: "1.37 MΩ and 100 kΩ", role: "UVLO divider: 18.4 V start, 16.2 V stop, typical" },
      { ref: "R_FB_T R_FB_B C7", name: "100 kΩ, 43.2 kΩ and 56 pF", role: "Feedback divider from the output node, 3.315 V typical" },
      { ref: "R_RT", name: "33 kΩ", role: "Sets the switching frequency to 800 kHz" },
      { ref: "R_PG", name: "100 kΩ", role: "Open-drain power-good pull-up to 3.3 V" },
      { ref: "D3 D4", name: "Lite-On LTST-C190KGKT", role: "Green power LED and green PG-fault LED, 470 Ω each; D4 is lit while PG is low" },
      { ref: "J1 J2", name: "JST XH", role: "2-pin 24 V input and 4-pin output: 3.3 V, GND, power-good, GND" },
      { ref: "H1 H2", name: "M2.5 mounting holes", role: "Non-plated holes: one at the top middle, one at the right edge below J2" },
    ],
    checks: [
      { label: "Routing", value: "13 nets connected, 0 unconnected items in KiCad's design-rule check; 95 segments (92 on F.Cu, 3 on B.Cu), 25 vias (24 GND, 1 PG), 192.6 mm of copper. Counted from kicad/buck.kicad_pcb." },
      { label: "KiCad design-rule check", value: "0 errors, 0 unconnected items and 25 warnings, all lib_footprint_mismatch (the footprints in the board differ from the installed KiCad library's), from `kicad-cli pcb drc --severity-all --refill-zones` with the project's custom rules and KiCad 10.0.8. Report: reports/buck.kicad-drc.json" },
      { label: "Schematic ERC", value: "0 violations, run with the KiCad libraries installed. Report: reports/buck.kicad-erc.json" },
      { label: "Fabrication note", value: "Six vias in U1's exposed pad are via-in-pad. The board declares jlc-filled-via and requires filled and capped vias. Not confirmed with a fab." },
    ],
    limits: [
      "Four copper layers on KiCad's default 1.6 mm stackup, with GND pours on all four. There is no declared stackup and no controlled-impedance net.",
      "No thermal result. U1's exposed pad carries six 0.3 mm vias where TI's datasheet asks for at least a 4 × 3 array of 10 mil vias, and no junction temperature is estimated. The datasheet's RθJA is not valid for design.",
      "The six vias in U1's pad are via-in-pad. The board declares jlc-filled-via and requires filled and capped vias; no fab has confirmed it.",
      "Input transient protection is datasheet-only. The SMBJ30A clamps at 48.4 V against the regulator's 85 V absolute maximum, but nothing was surge-tested, no IEC 61000-4-5 rating is claimed, and a sustained overvoltage relies on the PTC and the 50 V capacitors.",
      "Filtering and loop stability are unverified. TI's datasheet table has no 3.3 V row, the DC-bias derating of the 10 µF and 22 µF ceramics is read from a Samsung data-sheet plot by eye, and crossover, phase margin and load-transient response were not computed or measured.",
      "Power-good behaviour is unverified. The connection, pull-up and LED are proven; the 110/112/114 % rising and 90/92/94 % falling thresholds, the 40 µs glitch filter and the 4 ms start-up delay are datasheet numbers that nothing here checks.",
      "Return paths were not analysed. Of the 25 vias, 24 are GND and one carries PG.",
      "Nothing was fabricated, powered or measured. The generic passives have no MPN and no LCSC number, availability was not checked, and no human reference layout was compared.",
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
        note: "Top copper (F.Cu) with silkscreen. 92 track segments, six GND vias in U1's pad and a ground pour.",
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
        note: "Bottom copper (B.Cu), seen from below, so it is mirrored. 3 track segments and a GND pour.",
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
      { label: "Fuse 3D model", path: "models/Fuse_1812_4532Metric.step", note: "Simplified 1812 fuse body that KiCad's library lacks; used for the 3D model and render only" },
      { label: "3D model (STEP)", path: "buck.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work" },
      { label: "Design-rule check", path: "reports/buck.kicad-drc.json", note: "KiCad 10.0.8 DRC report for the routed board, zones refilled" },
      { label: "Schematic ERC", path: "reports/buck.kicad-erc.json", note: "KiCad 10.0.8 ERC report for the generated schematic" },
      { label: "Qualification write-up", path: "README.md", note: "What was checked, what was not, and what is open, from the Synth repository" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "irrigation-controller",
    title: "Two-zone irrigation controller",
    tagline: "12 V in. Two valves. Two soil probes. One flow input.",
    status:
      "Engineering draft. Not fabricated. Not tested on hardware. Reviewed by Rodney Osodo, who approved absmach/synth#270 at d4dd5043; two commits followed that approval. Two registry parts have no reviewer.",
    qualification: {
      text: "This is an engineering draft and a showcase artifact. It is not a completed Class-A qualification result: the notes are the board's own README as merged, its \"Not verified by Synth\" table lists what is open, and the independent PCB review required by #39 is still open. The KiCad checks, the reviewer state and the file hashes are linked below.",
      evidence: [
        { label: "Qualification notes and open items", path: "QUALIFICATION.md" },
        { label: "KiCad design-rule check", path: "reports/irrigation_controller.kicad-drc.json" },
        { label: "KiCad schematic ERC", path: "reports/irrigation_controller.kicad-erc.json" },
        { label: "KiCad schematic parity check", path: "reports/irrigation_controller.kicad-parity.json" },
        { label: "SHA-256 of every published file", path: "SHA256SUMS" },
      ],
    },
    revision: "7311df9f",
    mainRevision: "8123ddb9",
    reportBuildRevision: "26331a6e",
    reviewedBy: "Rodney Osodo",
    whatItDoes:
      "A controller for two irrigation zones, powered from 12 V DC. It switches two solenoid valves, takes soil probe and flow-pulse inputs, and has an I2C header for sensors. It is protected against reversed power and cable transients.",
    summary:
      "Intended use: a prototype for a 12 V DC supply (10.8 to 12.6 V) with two solenoid valves of at most 0.5 A each, two resistive soil probes, a flow-meter pulse input and an I2C sensor header. It is not for a higher supply, a surge above 14 A peak (10/1000 us) or an ambient above 40 C: the input protection is sized from datasheets and is not surge-tested. A fuse, a bidirectional TVS and an ideal-diode stage protect the input, an AP63203 buck makes 3.3 V, and an STM32G030 drives two low-side ZXMS6004DG valve switches, AC-excited soil probes, a flow input and an I2C header with a current limiter, a light sensor and an EEPROM. The board has two copper layers and is 58 x 54 mm.",
    renderAlt:
      "Ray-traced 3D view of a square green two-layer circuit board with a large electrolytic capacitor and several white connectors along the top edge, a square microcontroller and a tactile switch in the middle, a pin header at the right, and three white connectors along the lower edge",
    stats: [
      { label: "Overall size", value: "57.99 × 53.98 mm" },
      { label: "Layers", value: "2" },
      { label: "Nets", value: "43" },
      { label: "KiCad DRC", value: "0 errors, 6 warnings" },
    ],
    prompt: {
      summary:
        "A two-zone irrigation controller on a 12 V DC input, with a fuse, TVS and ideal-diode stage, an AP63203 buck, an STM32G030, self-protected valve switches and field-connector protection, where every claim must be true and measured.",
      note: "There is no single prompt: the original request is in the Synth repository and the board departs from it in five places, each with a reason in the notes. The prompt below is a cleaned, self-contained version that describes the published board (the merged absmach/synth#270). It is not the exact text that was run. A different run will not give an identical board.",
    },
    model: "Not recorded: the board package does not name the model that produced it",
    keyParts: ["STM32G030K8T6", "LM74700-Q1", "AP63203", "ZXMS6004DG"],
    tools: [
      { name: "Synth MCP", use: "the original request asks for the design through Synth's MCP server" },
      { name: "Manufacturer datasheets", use: "Texas Instruments, Diodes, STMicroelectronics, Epson, Bourns and other datasheets, cited in the notes' design figures and sourcing table" },
      { name: "KiCadRoutingTools", use: "v0.24.2 routed the board, run inside the Synth renderer image; the Gerbers and pick-and-place files in the Synth repository came from the same run" },
      { name: "Command line", use: "synth export-kicad for the package. For this page, kicad-cli 10.0.8 reran the DRC, the ERC and the schematic parity check and made the 3D model, STEP file, render and SVGs" },
    ],
    parts: [
      { ref: "U1 L1", name: "Diodes AP63203WU-7 and Bourns SRN6045TA-100M", role: "3.8 to 32 V in, 2 A, fixed 3.3 V buck with a 10 µH inductor" },
      { ref: "U2", name: "STMicroelectronics STM32G030K8T6", role: "Microcontroller in LQFP-32, HSI16 system clock" },
      { ref: "Y1", name: "Epson FC-135 32.7680KF-AG0", role: "32.768 kHz LSE crystal, 7 pF load, with two 4.3 pF capacitors" },
      { ref: "U_IDEAL Q1", name: "TI LM74700-Q1 and Diodes DMT6007LFG", role: "Ideal-diode reverse-polarity stage, 60 V, 8.5 mΩ maximum" },
      { ref: "F1", name: "Bourns MF-MSMF160/24X", role: "Resettable fuse, 24 V, 1.6 A hold at 23 °C and 1.31 A at 40 °C; no LCSC listing, so it is consigned" },
      { ref: "D_TVS D_TVS_V", name: "SMAJ13CA", role: "Bidirectional TVS, 13.0 V standoff, 21.5 V clamp at 18.6 A: one on the input, one on the valve rail" },
      { ref: "Q_V1 Q_V2", name: "Diodes ZXMS6004DG", role: "Self-protected low-side valve switches: 0.7 A minimum current limit, thermal shutdown, no shunt" },
      { ref: "D_FLY1 D_FLY2", name: "Diodes 1N5819HW", role: "Flyback diodes across the valves" },
      { ref: "U_I2C", name: "TI TPS2553", role: "Current limiter on the I2C connector 3.3 V, 180 kΩ set resistor" },
      { ref: "U4 U5", name: "Lite-On LTR-303ALS-01 and Microchip 24LC256", role: "I2C ambient light sensor (0x29) and EEPROM" },
      { ref: "D_ESD_S1 D_ESD_S2 D_ESD_I2C D_ESD_FL", name: "PRTR5V0U2X and SMAJ15A", role: "ESD arrays at the soil and I2C connectors and a TVS on the flow input" },
      { ref: "J1 J_SOIL J_FLOW J_I2C", name: "JST PH", role: "2.0 mm connectors: 2-pin supply, 3-pin soil probes and flow, 4-pin I2C" },
      { ref: "J_VALVE1 J_VALVE2", name: "JST XH 2-pin", role: "2.5 mm valve connectors, so the supply cannot mate with them" },
      { ref: "TP_*", name: "14 test points", role: "All on the bottom side" },
      { ref: "H1 H2 H3 H4", name: "M2.5 mounting holes", role: "One in each corner, 4.0 mm from both edges" },
    ],
    checks: [
      { label: "KiCad design-rule check", value: "0 errors, 0 unconnected items, 6 warnings (all silk_over_copper), from `kicad-cli pcb drc --severity-all --refill-zones` 10.0.8 on the published board with its custom rules beside it. The numbers match the board's README. Report: reports/irrigation_controller.kicad-drc.json" },
      { label: "Schematic ERC", value: "0 violations, from `kicad-cli sch erc --severity-all` 10.0.8 with the KiCad libraries installed. Report: reports/irrigation_controller.kicad-erc.json" },
      { label: "Schematic parity", value: "0 errors and 17 warnings, all net_conflict on pads that the board leaves without a net while the schematic names them unconnected: unused pins of U2, J_SWD, U4 and U_I2C. Report: reports/irrigation_controller.kicad-parity.json" },
      { label: "Routing", value: "672 track segments and 110 vias (109 at 0.6/0.2 mm, one at 0.46/0.2 mm), 1338.7 mm of copper, counted from the board file. GND pours on both layers and four keepouts at the mounting-hole screw heads." },
      { label: "Bill of materials", value: "94 lines in kicad/bom.csv: 75 sourced parts, one consigned part (F1) and 18 board features (four mounting holes and 14 test points). Six datasheets are marked not opened or not found in the notes' sourcing table." },
      { label: "Review state", value: "Rodney Osodo approved the merged pull request. The registry parts tps2553_sot23_6 and mf_msmf160_24x have no reviewer, so the export is marked UNTRUSTED / NOT FOR FABRICATION until a person reviews them. The independent PCB review required by #39 is open." },
      { label: "Published files", value: "Board, schematic, source, layout and bill of materials are copied from absmach/synth#270 as merged, revision 7311df9f (qualification/class-a/irrigation-controller/). The checks, 3D model, STEP file, render, copper-layer SVGs and schematic SVGs were regenerated from that board with KiCad 10.0.8. There is no Synth routing or release report for this board. A stand-in body was added for the light sensor (U4), so the 3D model, STEP file and render show it; the board file is unchanged. Mounting holes have no body." },
      { label: "Synth build", value: "The board package was built on Synth main 26331a6e, as stated in the notes. The merged pull request is 8123ddb9." },
    ],
    limits: [
      "Nothing was fabricated, powered or measured. Every figure is calculated from datasheets and listings, and no firmware has run on the board.",
      "The export is UNTRUSTED / NOT FOR FABRICATION: two registry parts have no reviewer, tps2553_sot23_6 and mf_msmf160_24x (F1, authored from the Bourns datasheet). A person has to review them first.",
      "F1 has no LCSC listing and is consigned. 75 of the 76 BOM parts are sourced; the L1 stock was not read; six datasheets are marked not opened or not found. No JLCPCB DFM, BOM-matching or quote run is recorded.",
      "L1 is 9.72 mm from the U1 switch pin against a 2.38 mm courtyard floor, and Y1 is 6.66 mm from the U2 OSC_IN pin against a 1.80 mm floor. A search found no free legal position closer, because the top side is 51.6 % full.",
      "The buck input capacitors are not within 1 mm of U1: C_IN2 is 1.82 mm and C_IN1 2.09 mm from the VIN pin, with floors of 1.48 and 1.57 mm. C_OUT1 and C_OUT2 are 4.94 and 6.13 mm from L1 against a 2.28 mm floor.",
      "The ESD arrays are above their floors: the soil arrays are 3.25 mm from their connectors (floor 2.45 mm), D_ESD_FL is 3.82 mm (floor 3.35 mm) and D_ESD_I2C is 7.94 mm (floor 2.45 mm).",
      "Input protection holds only for a 12 V +/-5 % supply and a surge of at most 14 A peak (10/1000 us). Nothing was surge-tested, and the clamp was not tested with a surge generator. The long track to J_VALVE1 is not clamped locally.",
      "The F1 hold current derates with temperature, so the board is specified to 40 °C ambient. At 13.0 V the 1.25 A load is 95 % of the 1.31 A hold current at 40 °C.",
      "The valve current is a stated 0.5 A assumption. The ZXMS6004DG datasheet gives its 0.7 A minimum current limit at 25 °C only, so the margin at 85 °C is not stated.",
      "The LSE crystal figures use an assumed 5 pF stray capacitance and the crystal's typical 70 kΩ ESR. Firmware must set LSEDRV to medium high. No oscillator start-up was measured.",
      "Return paths are not analysed: the export lists 74 return-via advisories (W-SYNTH-DRC-016). Synth cannot hold a net to a minimum width or a length: NRST is 83 mm, I2C_SCL 70 mm, I2C_SDA 94 mm and FLOW_PULSE 32 mm, all at 0.2 mm.",
      "Synth's DFM check lists 5 through-hole-to-SMD dangers, 17 silk-to-hole and 22 silk-to-pad dangers. None has been run through JLCDFM.",
      "J_FLOW is a 3-pin PH connector like the soil connectors, so it can be cross-mated. Its pin order keeps 12 V off every soil signal pin, but it was not tested with a real cable.",
      "The I2C bus is specified for 100 kHz. 400 kHz holds only while the breakout and its cable add no more than 75 pF.",
      "The supply is 12 V DC only. The 31 µF derated buck output capacitance is an assumption, and no loop-stability or load-transient result exists.",
      "The 3D model, copper SVGs and schematic SVGs show the committed board. The schematic image tiles the top sheet and the ten sheets on one page without their notes; each sheet with its notes is in the schematic folder.",
    ],
    source: { file: "irrigation_controller.synth" },
    schematicAlt:
      "One-page schematic of the irrigation controller: the power input with fuse, TVS and buck stage on the top sheet, then the buck, MCU, two valve drivers, two soil probes, flow input, I2C sensors, LEDs and test points, each sheet in its own labelled block",
    schematicNote: "All sheets are tiled on one page; long sheet notes are left out. The full sheets are in the KiCad files.",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper layer with silkscreen: the valve connectors and bulk capacitor along the top edge, the buck and microcontroller in the middle and the soil, flow and I2C connectors along the lower edge, over a ground pour",
        note: "Top copper (F.Cu) with silkscreen. Every part except the test points is on this side.",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below: routed tracks, the 14 test point pads and a ground pour",
        note: "Bottom copper (B.Cu), seen from below, so it is mirrored. It holds the 14 test points.",
      },
    ],
    assets: {
      glb: "irrigation_controller.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "irrigation_controller.synth", note: "The .synth file Synth compiles" },
      { label: "Placement layout", path: "irrigation_controller.placement.layout.toml", note: "Where each part sits on the board, in board millimetres" },
      { label: "KiCad PCB", path: "kicad/irrigation_controller.kicad_pcb", note: "Routed board" },
      { label: "KiCad schematic (top sheet)", path: "kicad/irrigation_controller.kicad_sch", note: "Top sheet with the ten sheet boxes" },
      { label: "KiCad schematic sheets", path: "kicad/irrigation_controller_MCU.kicad_sch", note: "One example of the ten sheet files in kicad/ (MCU); the others sit beside it" },
      { label: "KiCad symbols", path: "kicad/irrigation_controller.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/irrigation_controller.kicad_pro", note: "Project settings" },
      { label: "KiCad custom rules", path: "kicad/irrigation_controller.kicad_dru", note: "Copper-to-edge and hole rules from the manufacturer profile, plus per-net voltage clearances" },
      { label: "Bill of materials", path: "kicad/bom.csv", note: "Reference, value, manufacturer, part number, rating, distributor, order number and status for 94 lines" },
      { label: "Symbol library table", path: "kicad/sym-lib-table", note: "The symbol library the generated schematic uses" },
      { label: "Fuse 3D model", path: "models/Fuse_1812_4532Metric.step", note: "Simplified body that KiCad's library lacks; the board file refers to it" },
      { label: "Test point 3D model", path: "models/TestPoint_Pad_D1.5mm.step", note: "Test point model that the board file refers to" },
      { label: "3D model", path: "irrigation_controller.glb", note: "Binary glTF, as shown in the viewer" },
      { label: "Light sensor 3D model (stand-in)", path: "models/DFN-6-1EP_2x2mm_P0.65mm_EP1x1.6mm.step", note: "KiCad's 2 x 2 mm DFN-6 body, used for U4; the Lite-On LTR-303ALS-01 is 2.0 x 2.0 x 0.7 mm and its pads differ" },
      { label: "3D model (STEP)", path: "irrigation_controller.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work" },
      { label: "Schematic sheet: MCU", path: "schematic/sheet-mcu.svg", note: "STM32G030, reset, debug header and crystal" },
      { label: "Schematic sheet: 3.3 V buck", path: "schematic/sheet-buck-3v3.svg", note: "AP63203 buck, inductor and capacitors" },
      { label: "Schematic sheet: valve 1", path: "schematic/sheet-valve-1.svg", note: "Connector, ZXMS6004DG switch and flyback diode" },
      { label: "Schematic sheet: valve 2", path: "schematic/sheet-valve-2.svg", note: "Connector, ZXMS6004DG switch and flyback diode" },
      { label: "Schematic sheet: soil 1", path: "schematic/sheet-soil-1.svg", note: "Probe connector, AC excitation and filters" },
      { label: "Schematic sheet: soil 2", path: "schematic/sheet-soil-2.svg", note: "Probe connector, AC excitation and filters" },
      { label: "Schematic sheet: flow", path: "schematic/sheet-flow.svg", note: "Flow-pulse input and clamp" },
      { label: "Schematic sheet: I2C sensors", path: "schematic/sheet-i2c-sensors.svg", note: "Header, current limiter, light sensor and EEPROM" },
      { label: "Schematic sheet: LEDs", path: "schematic/sheet-leds.svg", note: "Power, valve and 12 V indicators" },
      { label: "Schematic sheet: test points and mounting", path: "schematic/sheet-test-points-and-mounting.svg", note: "Test points and mounting holes" },
      { label: "Design-rule check", path: "reports/irrigation_controller.kicad-drc.json", note: "KiCad 10.0.8 DRC report for the board" },
      { label: "Schematic ERC", path: "reports/irrigation_controller.kicad-erc.json", note: "KiCad 10.0.8 ERC report for the schematic" },
      { label: "Schematic parity check", path: "reports/irrigation_controller.kicad-parity.json", note: "KiCad 10.0.8 DRC with the schematic parity check" },
      { label: "Qualification notes", path: "QUALIFICATION.md", note: "The board's README as merged: parts, layout distances, checks, design figures and what is not verified" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "A cleaned version you can run yourself" },
    ],
  },
];
