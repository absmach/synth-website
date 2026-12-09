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
    slug: "ice40-hdmi-node",
    title: "iCE40 HDMI (DVI-style TMDS) node",
    tagline: "An iCE40 FPGA driving an HDMI connector. DVI-style, not HDMI-compliant.",
    status: "Engineering draft. Not fabricated. Not tested on hardware. Reviewed by rodneyosodo (GitHub approval of the merged pull request); no independent expert sign-off.",
    qualification: {
      text: "This is an engineering draft and a showcase artifact. It is not a completed Class-C qualification result: no independent expert has signed off the interface claims. Only the skew budget is met; pair spacing, coupling and impedance are not (issue #447), and no HDMI compliance is claimed. The matrix, the KiCad reports and the file hashes are linked below.",
      evidence: [
        { label: "Qualification status and open items", path: "QUALIFICATION.md" },
        { label: "KiCad design-rule check", path: "reports/ice40_hdmi_node.kicad-drc.json" },
        { label: "KiCad schematic ERC", path: "reports/ice40_hdmi_node.kicad-erc.json" },
        { label: "SHA-256 of every published file", path: "SHA256SUMS" },
      ],
    },
    revision: "6fe60b09",
    mainRevision: "f4113658",
    reportBuildRevision: "a81ec372",
    reviewedBy: "rodneyosodo",
    whatItDoes:
      "An FPGA board that drives video pairs to an HDMI connector on six layers. It meets its skew budget; pair spacing and impedance are still open, and no HDMI compliance is claimed.",
    summary:
      "An iCE40HX4K FPGA in a 144-pin TQFP (0.5 mm pitch) drives an HDMI Type-A receptacle through four TMDS-style pairs with 270 ohm source resistors. The board also has level-shifted DDC lines, a hot-plug-detect divider, a fused +5 V HDMI pin, an SPI boot flash and four status LEDs. It is powered from 5.0 to 5.25 V on a 2-pin terminal (PTC fuse, TVS and a P-MOSFET reverse-polarity stage), with a 3.3 V LDO (AP7361C) and a 1.2 V core regulator (TLV70012). The interface is DVI-style: LVCMOS33 outputs through series resistors, because the iCE40 cannot source TMDS levels. The board declares impedance, pair spacing and skew for its TMDS pairs, and the copper was measured against those declarations: only the skew budget is met. The pairs are routed as independent nets, so they are not a coupled differential interface. No HDMI compliance is claimed.",
    renderAlt:
      "Ray-traced 3D view of a square green six-layer circuit board with a large square FPGA in the middle, an HDMI receptacle on the left edge, a 2-pin connector at the top right, an 8-pin flash chip and small status LEDs along the bottom edge",
    stats: [
      { label: "Overall size", value: "52.0 × 50.0 mm" },
      { label: "Layers", value: "6" },
      { label: "Nets routed", value: "49 of 49" },
      { label: "KiCad DRC", value: "0 errors, 5 warnings" },
    ],
    prompt: {
      summary:
        "A six-layer iCE40HX4K board with an HDMI Type-A connector driven by four DVI-style TMDS pairs through 270 ohm resistors, a 5 V input stage, 3.3 V and 1.2 V regulators, an SPI boot flash and test points, where the pairs are declared at 100 ohm differential with a 25 mm skew budget.",
      note: "There is no single prompt: the board came from an agent session. The prompt below is a cleaned, self-contained version of the brief, written after the board was finished. It is not the exact text the agent was given, and it describes the published board (the merged absmach/synth#448). A different run will not give an identical board.",
    },
    model: "Not recorded: the board's README does not name the model",
    keyParts: ["iCE40HX4K", "W25Q128JVSIQ"],
    tools: [
      { name: "Synth MCP", use: "the brief for this board starts from the Synth MCP server; the board's README does not record which MCP calls were made" },
      { name: "KiCadRoutingTools", use: "v0.24.2, the router for the delivered board, with a hand-written placement sidecar that pins every part" },
      { name: "Command line", use: "kicad-cli 10.0.8 for DRC, ERC and Gerbers in the board's package; for this page, DRC, ERC, GLB, render and SVG export were re-run with KiCad 10.0.8. These did not go through MCP." },
    ],
    parts: [
      { ref: "U3", name: "Lattice iCE40HX4K-TQ144", role: "FPGA, 107 user I/O, TQFP-144 at 0.5 mm pitch" },
      { ref: "U4", name: "Winbond W25Q128JVSIQ", role: "SPI boot flash, SOIC-8 208 mil, master SPI" },
      { ref: "X1", name: "SiTime SiT8008", role: "25 MHz oscillator" },
      { ref: "J2", name: "Amphenol 10029449-111RLF", role: "HDMI Type-A receptacle" },
      { ref: "R1 to R8", name: "270 ohm", role: "TMDS source resistors, in one column between the FPGA and the connector" },
      { ref: "D8 D9", name: "TI TPD4E05U06", role: "4-channel ESD arrays (0.5 pF per channel) on the eight TMDS lines" },
      { ref: "D3", name: "onsemi SRV05-4", role: "4-line ESD array on the DDC and HPD lines" },
      { ref: "Q1 Q2", name: "IRLML6244", role: "DDC level shifters, with 2 k pull-ups to +5 V and 10 k pull-ups to 3.3 V" },
      { ref: "R13 R14", name: "10 k and 20 k", role: "HPD divider, 3.33 V at the FPGA" },
      { ref: "F2", name: "Bourns MF-NSMF050-2", role: "PTC fuse, 0.5 A hold, on the +5 V HDMI pin" },
      { ref: "J1", name: "JST B2B-XH-A", role: "2-pin 5.0 to 5.25 V power input" },
      { ref: "F1", name: "Bourns MF-MSMF110/16-2", role: "PTC fuse: 1.1 A hold, 2.2 A trip, 16 V" },
      { ref: "D1", name: "Nexperia PTVS6V0S1UR", role: "TVS: 6.0 V standoff, 6.67 V minimum breakdown" },
      { ref: "Q3 R40 D_GZ", name: "Vishay SI2301CDS", role: "P-MOSFET reverse-polarity stage; gate to GND through 10 k; 5.1 V zener from gate to source" },
      { ref: "U1 R_SURGE", name: "Diodes AP7361C-33E-13", role: "3.3 V LDO, 1 A, SOT-223, behind a 1 ohm series resistor" },
      { ref: "U2", name: "TI TLV70012DDCR", role: "1.2 V core regulator; the PLL supplies are fed through ferrite beads L1 and L2" },
      { ref: "D4 to D7", name: "Four LEDs", role: "Two green and two red status LEDs with 470 ohm resistors; D5 is driven through an AO3400A N-FET on CDONE" },
      { ref: "TP1 to TP20", name: "Test points", role: "On the bottom side; board features, not placed parts" },
      { ref: "H1 H2", name: "M2.5 mounting holes", role: "Two mounting holes, each with a keepout for the screw head" },
    ],
    checks: [
      { label: "Routing", value: "49 of 49 nets routed by KiCadRoutingTools, per the board's README. The PCB file holds 780 track segments and 164 vias, counted for this page; the README gives 1306.1 mm of track." },
      { label: "KiCad design-rule check", value: "0 errors, 0 unconnected items, 5 warnings (3 `silk_overlap` and 2 `silk_over_copper`, reference text of C23, TP12, R_SURGE and C2), from `kicad-cli pcb drc --severity-all --refill-zones` on KiCad 10.0.8, run for this page. Report: reports/ice40_hdmi_node.kicad-drc.json" },
      { label: "Schematic ERC", value: "0 errors, 26 warnings (19 `lib_symbol_issues`, 5 `lib_symbol_mismatch`, 2 `pin_to_pin` on CBSEL0 and CBSEL1, tied to ground on purpose), from KiCad 10.0.8 with its default libraries, run for this page. Report: reports/ice40_hdmi_node.kicad-erc.json" },
      { label: "Skew budget", value: "25 mm declared and met on all four lanes (D0 1.90 mm, D1 14.51 mm, D2 7.39 mm, CK 4.24 mm), measured as sums of track segments, per the board's README. Mean pair lengths differ by up to 22.6 mm and no inter-pair budget is declared." },
      { label: "Pair spacing, coupling, impedance", value: "Not met. The median gap between the legs is 0.91 to 2.01 mm against the declared 0.15 mm gap, the pairs are independent nets on different layers, and the differential impedance is established only by an outer-layer microstrip estimate (54.5 ohm single-ended, 96.7 ohm differential). Tracked in synth#447." },
      { label: "Release gate", value: "No Synth release record is published for this board, and this page does not claim that the release gate passed. The source requires via-in-pad; the README says an export without it leaves +3V3 open at U3 pin 131 and does not release (synth#512)." },
      { label: "Fabrication note", value: "No JLCPCB DFM or BOM-matching run is recorded for the package in fab/. Synth's own DFM check flags 7 pad-to-pad dangers, mask slivers of 0.100 mm at D8 and 8 through-hole shield pads of J2 under its 2.1 mm minimum." },
      { label: "Review state", value: "absmach/synth#448 was approved on GitHub by rodneyosodo. The independent PCB review required by synth#40 is still open: Class C qualification was not achieved." },
      { label: "Published files", value: "Board, source, layout, KiCad project and fab package are copied from absmach/synth#448 as merged, revision 6fe60b09 (qualification/class-c/ice40-hdmi-node/); the files match main at f4113658. The 3D model, render, copper-layer SVGs and schematic SVGs were made from that board by KiCad 10.0.8 with the ground pours refilled. The board's own images, README and STEP are not republished here (its STEP model stays in models/)." },
      { label: "Synth build", value: "The board, Gerbers and fab files come from the Synth build a81ec372 (PR #545) with a hand-written placement sidecar and KiCadRoutingTools v0.24.2, per the board's README. A plain main build has not been run on this sidecar. The schematic comes from a build with one later commit reverted, because that commit puts +5V_REG and GND on one net (synth#539)." },
    ],
    limits: [
      "Class C qualification was not achieved. No independent expert has signed off the interface claims, and the independent PCB review required by synth#40 is still open.",
      "Only the skew budget is met. Pair spacing, coupling and impedance are not met (synth#447): the median gap between the legs is 0.91 to 2.01 mm against a declared 0.15 mm, and the pairs are independent nets on different layers.",
      "The interface is DVI-style: LVCMOS33 outputs through 270 ohm series resistors, because the iCE40 cannot source TMDS levels. No HDMI compliance is claimed.",
      "The differential impedance is not established. Only an analytic estimate for an outer-layer microstrip is given, and it does not describe inner-layer runs.",
      "While D1 holds the rail near 7.0 V until F1 opens, the regulator input is about 6.75 V, 0.25 V over its 6.5 V rating. The 5.8 A, 60 ns surge event on R_SURGE is not checked against its pulse-load curve.",
      "A powered sink back-powers the FPGA banks through the 270 ohm resistors when the board is off, and no isolation switch is fitted. Do not connect a powered sink to an unpowered board.",
      "The thermal budget leaves about 0.02 A for the FPGA's 3.3 V I/O at 70 degC ambient. That current depends on the FPGA design and is not counted.",
      "The effect of filled vias in the TP2 and TP5 pads on probing is not assessed.",
      "No JLCPCB DFM or BOM-matching run is recorded, and Synth's DFM check flags 7 pad-to-pad dangers, mask slivers at D8 and 8 shield pads of J2 under its 2.1 mm minimum.",
      "The source requires via-in-pad; an export without it leaves +3V3 open at U3 pin 131 and does not release (synth#512).",
      "The Gerbers, drill, BOM and placement files come from a build with a hand-written placement sidecar; a plain main build has not been run on this sidecar.",
      "Nothing was fabricated, powered or measured on hardware.",
    ],
    source: { file: "ice40_hdmi_node.synth" },
    schematicAlt:
      "One-page schematic of the HDMI node: the top sheet, then configuration flash, FPGA, HDMI, power rails and status LEDs, each sheet in its own labelled block",
    schematicNote: "All sheets are tiled on one page; long sheet notes are left out. The full sheets are in the KiCad files.",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper layer with silkscreen: the FPGA in the middle, the HDMI connector on the left edge and the TMDS resistors between them",
        note: "Top copper (F.Cu) with silkscreen. Every part except the test points is on this side.",
      },
      {
        id: "inner1",
        label: "Inner 1",
        file: "layer-inner1.svg",
        alt: "Inner copper layer 1 of the six-layer board, plotted by KiCad",
        note: "Inner copper (In1.Cu). A GND zone is on each of the six copper layers.",
      },
      {
        id: "inner2",
        label: "Inner 2",
        file: "layer-inner2.svg",
        alt: "Inner copper layer 2 of the six-layer board, plotted by KiCad",
        note: "Inner copper (In2.Cu).",
      },
      {
        id: "inner3",
        label: "Inner 3",
        file: "layer-inner3.svg",
        alt: "Inner copper layer 3 of the six-layer board, plotted by KiCad",
        note: "Inner copper (In3.Cu).",
      },
      {
        id: "inner4",
        label: "Inner 4",
        file: "layer-inner4.svg",
        alt: "Inner copper layer 4 of the six-layer board, plotted by KiCad",
        note: "Inner copper (In4.Cu).",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below, with silkscreen: the 20 test points over a ground pour",
        note: "Bottom copper (B.Cu), seen from below, so it is mirrored. It carries the 20 test points.",
      },
    ],
    assets: {
      glb: "ice40_hdmi_node.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "ice40_hdmi_node.synth", note: "The .synth file Synth compiles" },
      { label: "Placement layout", path: "ice40_hdmi_node.placement.layout.toml", note: "Hand-written sidecar: every part and test point pinned, in board millimetres" },
      { label: "KiCad PCB", path: "kicad/ice40_hdmi_node.kicad_pcb", note: "Routed six-layer board" },
      { label: "KiCad schematic", path: "kicad/ice40_hdmi_node.kicad_sch", note: "Main sheet; the five function sheets sit beside it in kicad/" },
      { label: "KiCad project", path: "kicad/ice40_hdmi_node.kicad_pro", note: "Project settings" },
      { label: "Bill of materials", path: "kicad/bom.csv", note: "The same file as fab/bom.csv: distributor and order number per part" },
      { label: "Gerber package", path: "fab/gerbers.zip", note: "Gerbers and drill files, plotted from refilled zones; not sent to a fab" },
      { label: "Pick and place", path: "fab/cpl.csv", note: "Component positions for the 74 placed parts" },
      { label: "3D model", path: "ice40_hdmi_node.glb", note: "Binary glTF, as shown in the viewer" },
      { label: "3D model (STEP)", path: "models/ice40_hdmi_node.step", note: "The board as a STEP model, from the merged package, for CAD and enclosure work" },
      { label: "Design-rule check", path: "reports/ice40_hdmi_node.kicad-drc.json", note: "KiCad 10.0.8 DRC report for the board" },
      { label: "Schematic ERC", path: "reports/ice40_hdmi_node.kicad-erc.json", note: "KiCad 10.0.8 ERC report for the schematic" },
      { label: "Schematic: rails", path: "schematic/rails.svg", note: "Power entry, 3.3 V and 1.2 V rails" },
      { label: "Schematic: FPGA", path: "schematic/fpga.svg", note: "iCE40HX4K, decoupling and oscillator" },
      { label: "Schematic: configuration flash", path: "schematic/config-flash.svg", note: "SPI boot flash and configuration pull-ups" },
      { label: "Schematic: HDMI", path: "schematic/hdmi.svg", note: "TMDS resistors, ESD, DDC level shifters and HPD" },
      { label: "Schematic: status", path: "schematic/status.svg", note: "Status LEDs" },
      { label: "Qualification status", path: "QUALIFICATION.md", note: "What was checked, what was not met, and what is open. Written for this page from the board's README" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "A cleaned version you can run yourself" },
    ],
  },
];
