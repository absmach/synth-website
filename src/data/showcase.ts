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

const SDRAM_REVISION = "26b113f";
const SDRAM_MAIN_REVISION = "f411365";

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
    slug: "ice40-sdram-node",
    title: "iCE40 FPGA and SDR SDRAM node",
    tagline: "An FPGA, 64 Mbit of SDR SDRAM and a USB-C power input on six layers.",
    status: `Engineering draft. Not fabricated. Not tested on hardware. Class C qualification was not achieved: no independent expert has signed the interface claims. Reviewed by Rodney Osodo (approved the merged board on GitHub); the board's own README lists what is not verified.`,
    qualification: {
      text: "This is an engineering draft and a showcase artifact. It is not a completed Class-C qualification result: Class C qualification was not achieved, because no independent expert has signed the memory-interface claims, and no controller or bitstream has run on the board. Case 2 is claimed for the routing of the memory lines only. The status, the KiCad reports and the open items are linked below.",
      evidence: [
        { label: "Qualification status and open items", path: "QUALIFICATION.md" },
        { label: "KiCad design-rule check", path: "reports/ice40_sdram_node.kicad-drc.json" },
        { label: "KiCad schematic ERC", path: "reports/ice40_sdram_node.kicad-erc.json" },
        { label: "SHA-256 of every published file", path: "SHA256SUMS" },
      ],
    },
    revision: SDRAM_REVISION,
    mainRevision: SDRAM_MAIN_REVISION,
    reportBuildRevision: SDRAM_MAIN_REVISION,
    reviewedBy: "Rodney Osodo",
    whatItDoes:
      "An FPGA board with a 64 Mbit SDR SDRAM, where the memory lines need controlled length and skew. It has six layers, USB-C power and an SPI boot flash. No controller has run on it yet.",
    summary:
      "A 64 Mbit single-data-rate SDRAM next to a Lattice iCE40HX4K FPGA in a 144-pin TQFP, with an SPI boot flash, a 1x6 programming header and three status LEDs. A USB-C receptacle takes 5 V from VBUS only and powers it through a 1.1 A resettable fuse, a TVS diode and a 1 ohm surge resistor (not surge-tested); an AP7361C-33E makes 3.3 V and a TLV70012 makes the 1.2 V core. A soft controller in the FPGA fabric would drive the SDRAM, which is single data rate: there is no DQS strobe, no differential pair and no DDR. Only DQ8 to DQ15 reach the FPGA and the lower byte is pulled down. The memory nets have declared net classes, length-match groups and skew budgets: the address and command skew is 57.6 mm against a 60 mm limit, and the data bus spread is 6.3 mm against 10 mm, both from the board's README. No controller or bitstream has run on the board, so no interface timing is claimed.",
    renderAlt:
      "Ray-traced 3D view of a green six-layer circuit board with a large square 144-pin FPGA in the middle, a long 54-pin memory chip on the left, an 8-pin flash on the right, a 6-pin header on the right edge and a USB-C receptacle at the bottom edge",
    stats: [
      { label: "Overall size", value: "70.0 × 61.0 mm" },
      { label: "Layers", value: "6" },
      { label: "Track segments · vias", value: "913 · 197" },
      { label: "KiCad DRC", value: "0 errors, 1 warning" },
    ],
    prompt: {
      summary:
        "A six-layer iCE40HX4K and IS42S16400J SDR SDRAM node for JLCPCB, powered from a 5 V USB-C receptacle, where every claim must be true and measured and nothing says DDR.",
      note: "There is no single prompt: the board came from an agent session using the Synth MCP server, then review. The prompt below is a cleaned, self-contained version of the brief for the published board, written from the finished board. It is not the exact text the agent ran, and a different run will not give an identical board.",
    },
    model: "An AI agent driving the Synth MCP server (the model is not recorded in the board's README)",
    keyParts: ["iCE40HX4K", "IS42S16400J"],
    tools: [
      { name: "Synth MCP", use: "design, validation and export of the board, as the board's README records" },
      { name: "Manufacturer datasheets", use: "Lattice DS1040, ISSI IS42S16400J, Diodes AP7361C, Nexperia PTVS6V0S1UR and others, cited in the board's README" },
      { name: "KiCad 10.0.8", use: "kicad-cli DRC and ERC for this page, then 3D render, GLB and SVG export from the merged board" },
    ],
    parts: [
      { ref: "U3", name: "Lattice iCE40HX4K-TQ144", role: "FPGA, 144-pin TQFP, 107 user I/O" },
      { ref: "U4", name: "ISSI IS42S16400J-7TLI", role: "64 Mbit SDR SDRAM, 143 MHz, 3.0 to 3.6 V, TSOP-II-54" },
      { ref: "U5", name: "Winbond W25Q128JVSIQ", role: "SPI boot flash, SOIC-8 208 mil" },
      { ref: "X1", name: "25 MHz oscillator", role: "Clock on global buffer input GBIN1; the iCE40HX has no internal oscillator" },
      { ref: "U1", name: "Diodes AP7361C-33E-13", role: "3.3 V low-dropout regulator, 1 A, SOT-223" },
      { ref: "U2", name: "TI TLV70012DDCR", role: "1.2 V core regulator" },
      { ref: "L1", name: "Murata BLM18AG601SN1D", role: "Ferrite bead on the PLL supply" },
      { ref: "J1", name: "Korean Hroparts TYPE-C-31-M-12", role: "USB-C receptacle, 5 V from VBUS only; D+, D- and SBU unconnected" },
      { ref: "R2 R3", name: "5.1 kΩ", role: "CC1 and CC2 pull-downs" },
      { ref: "D6 D7", name: "TPD1E10B06", role: "Bidirectional ESD diodes on the two CC lines" },
      { ref: "F1", name: "Bourns MF-MSMF110/16-2", role: "Resettable fuse, 1.1 A hold, 2.2 A trip, 16 V" },
      { ref: "D1 R_SURGE", name: "PTVS6V0S1UR and 1 Ω", role: "TVS diode and series resistor that keeps a clamp event off the regulator input" },
      { ref: "RS1 to RS6", name: "22 Ω", role: "Series resistors at the FPGA end of the command, clock and control lines" },
      { ref: "RPD1 to RPD8", name: "10 kΩ", role: "DQ0 to DQ7 each pulled to ground, so no two outputs share a net" },
      { ref: "J2", name: "1x6 header", role: "Programming header: SS_B, SCK, SDI, SDO, CRESET_B, GND" },
      { ref: "D2 D3 D4", name: "LEDs", role: "Red 3.3 V present, green CDONE (buffered by Q2), green user LED" },
      { ref: "TP1 to TP7", name: "Test points", role: "On the bottom side; TP1 to TP6 sit in a row 1.3 mm from the bottom edge" },
      { ref: "H1 H2", name: "M2.5 mounting holes", role: "Opposite corners, 4.0 mm from each edge" },
    ],
    checks: [
      { label: "KiCad design-rule check", value: "0 errors, 1 warning, 0 unconnected items, from `kicad-cli pcb drc --severity-all --refill-zones` (KiCad 10.0.8) on the published board. The warning is a via_dangling on a CRESET_B via. Report: reports/ice40_sdram_node.kicad-drc.json" },
      { label: "Schematic ERC", value: "0 errors, 18 warnings (17 lib_symbol_issues, 1 lib_symbol_mismatch), from `kicad-cli sch erc` on the published schematic. Report: reports/ice40_sdram_node.kicad-erc.json" },
      { label: "Routing", value: "913 track segments and 197 vias counted in the published board file; the README says 69 of 69 nets routed with KiCadRoutingTools. Its engine policy verdict is `rejected`, and the README's own counters differ from the delivered board." },
      { label: "Memory-line figures", value: "From the board's README, measured on the board file there: address and command skew 57.6 mm (limit 60 mm), longest net SD_RAS 68.6 mm (limit 80 mm), data bus spread 6.3 mm (limit 10 mm). SDCLK impedance 49.8 ohm is a closed-form estimate, not a field solve. These were not rerun for this page." },
      { label: "Release gate", value: "No Synth release-gate record or routing report is published for this board, so none is claimed. The board's README says the skew check E-SYNTH-DRC-019 was not run by Synth's export gate." },
      { label: "Review state", value: `The merged absmach/synth#446 was approved on GitHub by rodneyosodo on 2026-11-26 after earlier change requests. No independent PCB or signal-integrity expert has signed the interface claims, so Class C qualification was not achieved.` },
      { label: "Published files", value: `Board, schematic, source and layout files are copies of qualification/class-c/ice40-sdram-node/ from absmach/synth#446 as merged, last board commit ${SDRAM_REVISION}, read at Synth main ${SDRAM_MAIN_REVISION}. The 3D model, copper-layer SVGs, schematic SVG and render were made from that board with KiCad 10.0.8. The Gerber package and pick-and-place file stay in the Synth repository.` },
      { label: "Synth build", value: `No Synth build report is published for this board. The files are those of Synth main ${SDRAM_MAIN_REVISION}; the KiCad reports were run with KiCad 10.0.8.` },
    ],
    limits: [
      "Class C qualification was not achieved. The independent PCB review that issue #40 requires is still open, and no expert has signed the interface claims.",
      "The memory is single data rate: no DQS strobe, no differential pair and no DDR. Case 2 is claimed for the routing of the memory lines (length, skew, impedance) only.",
      "No controller or bitstream has run on the board, so setup, hold and 143 MHz operation are not claimed.",
      "Return paths: three of the four clock-group vias are farther from a ground via than the 0.8 mm fast-net window. The export lists 115 return-via advisories. The skew check E-SYNTH-DRC-019 was not run by Synth's export gate.",
      "The 3.3 V budget excludes the FPGA's dynamic current, which depends on the bitstream. The core and I/O figures are startup peaks, and the oscillator figure is for a 20 MHz part, so it is indicative for the 25 MHz one.",
      "Surge: in a sustained over-voltage the regulator input sees about 6.8 V, 0.3 V over its rating, until the fuse opens. The pulse rating of R_SURGE was not read. Nothing was surge-tested.",
      "The IS42S16400J figures were read from a mirror copy of the ISSI datasheet because the ISSI-hosted PDF could not be retrieved. Check them against ISSI's own copy.",
      "The routing engine's policy verdict is rejected, and its counters differ from the counts measured on the board.",
      "Synth validate reports W-SYNTH-THERMAL-001 on Q2: it applies a generic package rating to an LED switch, not a real load.",
      "No JLCPCB DFM or BOM-matching run is recorded for the Gerber package. 76 BOM lines are sourced, stock is not firm, and the part pages were read in 2026-11.",
      "The J1 3D model comes from a repository that states no licence. X1 is a simplified box. The full-board STEP model and the Gerbers are in the Synth repository, not on this page.",
      "Nothing was fabricated, powered or measured.",
    ],
    source: { file: "ice40_sdram_node.synth" },
    schematicAlt:
      "One-page schematic of the SDRAM node: the power input on the top sheet, then the 1.2 V core and 3.3 V rails, configuration, FPGA clock, the FPGA, SDRAM, series termination, status LEDs, test points and mechanical sheets, each in its own labelled block",
    schematicNote: "All sheets are tiled on one page; long sheet notes are left out. The full sheets are in the KiCad files.",
    layers: [
      { id: "top", label: "Top", file: "layer-top.svg", alt: "Top copper layer with silkscreen: the FPGA in the middle, the SDRAM on the left joined by parallel tracks, the flash and header on the right and the USB-C receptacle at the bottom edge", note: "Top copper (F.Cu) with silkscreen and the board outline." },
      { id: "inner1", label: "Inner 1", file: "layer-inner1.svg", alt: "Inner copper layer 1: a ground plane under the top layer with signal tracks and vias", note: "First inner copper layer (In1.Cu)." },
      { id: "inner2", label: "Inner 2", file: "layer-inner2.svg", alt: "Inner copper layer 2 with signal tracks and ground pour", note: "Second inner copper layer (In2.Cu)." },
      { id: "inner3", label: "Inner 3", file: "layer-inner3.svg", alt: "Inner copper layer 3 with signal tracks and ground pour", note: "Third inner copper layer (In3.Cu)." },
      { id: "inner4", label: "Inner 4", file: "layer-inner4.svg", alt: "Inner copper layer 4 with signal tracks and ground pour", note: "Fourth inner copper layer (In4.Cu)." },
      { id: "bottom", label: "Bottom", file: "layer-bottom.svg", alt: "Bottom copper layer with silkscreen: the row of test points along the bottom edge and a ground pour", note: "Bottom copper (B.Cu) with silkscreen, as exported by KiCad. The test points are on this side." },
    ],
    assets: { glb: "ice40_sdram_node.glb", render: "render-3d.png", schematic: "schematic.svg" },
    files: [
      { label: "Design source", path: "ice40_sdram_node.synth", note: "The .synth file Synth compiles" },
      { label: "Placement layout", path: "ice40_sdram_node.placement.layout.toml", note: "Where each part sits on the board, in board millimetres" },
      { label: "KiCad PCB", path: "kicad/ice40_sdram_node.kicad_pcb", note: "Routed board" },
      { label: "KiCad schematic (root)", path: "kicad/ice40_sdram_node.kicad_sch", note: "Root sheet; the ten sub-sheets are the other .kicad_sch files in kicad/" },
      { label: "KiCad project", path: "kicad/ice40_sdram_node.kicad_pro", note: "Project settings" },
      { label: "Bill of materials", path: "bom.csv", note: "85 lines with manufacturer, part number, LCSC number and sourcing status" },
      { label: "3D model", path: "ice40_sdram_node.glb", note: "Binary glTF with solder mask, as shown in the viewer" },
      { label: "Design-rule check", path: "reports/ice40_sdram_node.kicad-drc.json", note: "KiCad 10.0.8 DRC report with zones refilled" },
      { label: "Schematic ERC", path: "reports/ice40_sdram_node.kicad-erc.json", note: "KiCad 10.0.8 ERC report" },
      { label: "Qualification status", path: "QUALIFICATION.md", note: "What was run, what the README says, and what is not verified" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "A cleaned version you can run yourself" },
    ],
  },
];
