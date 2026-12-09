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
    slug: "i2c-sensor-node",
    title: "I2C sensor node with an STM32G030",
    tagline: "A BME680 and an EEPROM on one I2C bus. 5 V in.",
    status: "Engineering draft. Not fabricated. Not tested on hardware. Reviewed by Sammy Kerata Oina.",
    qualification: {
      text: "This is an engineering draft and a showcase artifact. It is not a completed Class-A qualification result and not a hardware-verified design: the qualification matrix is published and its Section B lists what no check here proves, and Synth's release gate passing is not a qualification. The matrix, the reviewer state, the reports and the file hashes are linked below.",
      evidence: [
        { label: "Qualification matrix and open items", path: "QUALIFICATION.md" },
        { label: "Routing and validation record", path: "reports/i2c_sensor_node.routing.json" },
        { label: "SHA-256 of every published file", path: "SHA256SUMS" },
      ],
    },
    revision: "df23af47",
    mainRevision: "f4113658",
    reportBuildRevision: "0ceb7b80",
    reviewedBy: "Sammy Kerata Oina",
    whatItDoes:
      "A small sensor node that reads temperature, humidity, pressure and gas from a Bosch BME680 and keeps data on an EEPROM, run by an STM32G030 microcontroller. It takes 5 V in and has serial, debug and GPIO headers.",
    summary:
      "Intended use: a field sensor node prototype. An STM32G030F6P6 microcontroller reads a Bosch BME680 (temperature, humidity, pressure and gas) and a 24LC256 EEPROM over one I2C bus. It runs from 5 V on a JST XH connector, through a 0.5 A resettable fuse and a Schottky diode, with an AMS1117-3.3 making the 3.3 V rail. The supported load on that rail is 100 mA. It is programmed over an SWD header and has a UART connector and a 12-pin GPIO header with a series resistor and a 3.3 V zener on every line. It has no USB. It is not hardware-proven: it was not fabricated or tested, and the board is not surge-tested.",
    renderAlt:
      "Ray-traced 3D view of a green two-layer circuit board with a 12-pin header along the top edge, two JST connectors on the left edge, a TSSOP-20 microcontroller in the middle, a 5-pin header at the bottom edge, a tactile button and two mounting holes",
    stats: [
      { label: "Overall size", value: "83.97 × 49.96 mm" },
      { label: "Layers", value: "2" },
      { label: "Nets routed", value: "35 of 35" },
      { label: "KiCad DRC", value: "0 errors, 57 warnings" },
    ],
    prompt: {
      summary:
        "A 5 V field sensor node with an STM32G030F6P6, a BME680 and a 24LC256 on one I2C bus, a 3.3 V regulator and protected connectors, where every claim must be true and measured.",
      note: "There is no single prompt: the board came from an agent session driving Synth's MCP server, plus scripts and hand review. The prompt below is a cleaned, self-contained version of the board's brief, with the local setup removed, so you can run it yourself. It is not the exact text that was run, and it describes the published board (merged as absmach/synth#268). A different run will not give an identical board.",
    },
    model: "Claude Sonnet 5.5 (claude-sonnet-5-5), run in Claude Code",
    keyParts: ["STM32G030F6P6", "BME680"],
    tools: [
      { name: "Synth MCP", use: "design validation, placement review and the final exports (the synth_export tool, three times into empty directories)" },
      { name: "Manufacturer datasheets and distributor listings", use: "read from the web for the part data cited in the board's README" },
      { name: "Command line", use: "kicad-cli design-rule check, schematic ERC, 3D render, GLB and STEP export, and the SVG exports. These did not go through MCP." },
    ],
    parts: [
      { ref: "U2", name: "ST STM32G030F6P6", role: "Microcontroller, TSSOP-20" },
      { ref: "U3", name: "Bosch BME680", role: "Temperature, humidity, pressure and gas sensor, I2C address 0x76" },
      { ref: "U5", name: "Microchip 24LC256-I/SN", role: "256 Kbit I2C EEPROM, address 0x50" },
      { ref: "U1", name: "AMS1117-3.3", role: "3.3 V regulator; 100 mA is the supported load" },
      { ref: "J1", name: "JST S2B-XH-A-1", role: "5 V power input" },
      { ref: "F1", name: "0.5 A hold polyfuse, 1812", role: "Resettable fuse; generic in the BOM, the MPN needs sourcing" },
      { ref: "D1", name: "Diodes Inc. 1N5819HW-7-F", role: "Schottky diode, reverse-polarity block" },
      { ref: "D4", name: "Nexperia PTVS6V0S1UR", role: "TVS on the protected 5 V rail: standoff 6 V, clamp 10.3 V maximum per distributor listings" },
      { ref: "J3", name: "JST S4B-PH-K-S", role: "UART connector: GND, TX, RX and a 3.3 V sense line" },
      { ref: "J4", name: "5-pin header", role: "SWD header: 3.3 V sense, SWDIO, SWCLK, GND, NRST" },
      { ref: "J5", name: "12-pin header", role: "GPIO header: eight MCU lines, three grounds and a 3.3 V sense line" },
      { ref: "D7 to D13, D19 to D24", name: "3.3 V zener diodes", role: "One clamp on each protected line of J3, J4 and J5" },
      { ref: "SW1", name: "Tactile button", role: "Reset button; generic in the BOM" },
      { ref: "H2 H3", name: "M2.5 mounting holes", role: "Two non-plated holes on opposite corners" },
    ],
    checks: [
      { label: "Routing", value: "35 nets connected, 0 open, from the routing record. Report: reports/i2c_sensor_node.routing.json" },
      { label: "KiCad design-rule check", value: "0 errors, 0 unconnected items, 57 warnings, from `kicad-cli pcb drc --severity-all --refill-zones` on the published board with the KiCad library tables configured: 55 lib_footprint_mismatch (silkscreen differs from the library copy; the README says pads, courtyard and fabrication outline match) and 2 track_dangling (dead-end branches near U2). Report: reports/i2c_sensor_node.drc.json" },
      { label: "Schematic ERC", value: "0 errors, 1 warning: U3 pin 5 (SDO) is tied to ground to select I2C address 0x76 and KiCad types that pin bidirectional. Report: reports/i2c_sensor_node.erc.json" },
      { label: "Release gate", value: "Passed: fabrication_ready is true in Synth's routing record, with 0 blocking reasons. That means Synth's own checks passed (routed, 0 open nets, KiCad DRC with 0 errors). It is not a manufacturing sign-off: nothing was fabricated or tested. Record: reports/i2c_sensor_node.routing.json" },
      { label: "Copper", value: "422 track segments and 142 vias in the published board file, counted from it. The routing record says 423 segments and 82 vias; the board's README says the exporter's repair passes add ground vias. The two counts were not reconciled." },
      { label: "Return paths", value: "12 non-blocking advisories: a layer change with no ground return via within 1.53 mm, all on nets whose class declares edge_rate slow. The board's README measures the nearest ground via at 2.00 to 4.03 mm. Nobody has simulated or measured them." },
      { label: "Router", value: "KiCadRoutingTools (the commit is pinned in the board's README), with the strict-size policy. The record says engine_policy_verdict rejected beside fabrication_ready true: 3 features were below the requested size and Synth then checked the delivered board itself. Time to route: 637 s, from the record." },
      { label: "Published files", value: "Source, layout, KiCad project and BOM are byte-identical to qualification/class-a/i2c-sensor-node/ in absmach/synth as merged in #268, last changed by df23af47. The routing record has the directory prefixes removed, and the DRC and ERC reports were rerun with KiCad 10.0.8. The 3D model, STEP file, render, copper-layer SVGs and schematic SVG are made from that board by KiCad 10.0.8. The fuse (F1) model was added, so the 3D model, STEP file and render show it; the board file is unchanged. Mounting holes have no body." },
      { label: "Synth build", value: "The final exports were made on Synth 0ceb7b80 (from the board's README; the routing record has no source_revision). This page was prepared from absmach/synth main f4113658." },
    ],
    limits: [
      "Not fabricated and not tested on hardware. The board's README records a JLCPCB DFM run and a quote on 2026-11-04 with no order placed; those files are not published here.",
      "Two copper layers and a ground pour on each; there is no inner reference plane. The 12 return-via advisories are accepted by the board's own review, not measured.",
      "28 track segments of 0.127 mm (26.5 mm in all) sit at the pads of U2, below their net class width. The README gives 0.53 A capacity at a 10 C rise for that width against a 100 mA budget.",
      "The AMS1117 is supported at 100 mA only: 0.17 W and a 15.3 C rise at the datasheet's 90 C/W. 300 mA is the part's ceiling and is not a supported load.",
      "The zener clamp and leakage figures come from distributor listings, not an opened datasheet. A 5 V fault is 5.2 mA through 330 ohm and 17 mW in a zener, by the README's arithmetic.",
      "D4 clamps at 10.3 V maximum per distributor listings, and nothing was surge-tested.",
      "The board has no USB. It is programmed over the SWD header with a J-Link or ST-LINK, and its serial console needs an external USB-UART adapter. BOOT0 shares the SWCLK pin and the default option bytes ignore it.",
      "The README records the PCB review sign-off as the pull request author's own. The pull request was approved by Sammy Kerata Oina; no hardware or SI/PI review is recorded.",
      "Pin labels on the headers exist only in the schematic; Synth does not print them on the silkscreen.",
    ],
    source: { file: "i2c_sensor_node.synth" },
    schematicAlt:
      "Schematic of the board on one large sheet: the 5 V input and protection, the 3.3 V regulator, the STM32G030 with its SWD header, the I2C sensors, the UART connector and the GPIO header, each in its own colored group box",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper layer with silkscreen: tracks and pads around the STM32G030 in the middle, the 12-pin header on the top edge and the JST connectors on the left, over a ground pour",
        note: "Top copper (F.Cu) with silkscreen and a ground pour.",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below: tracks and a ground pour, with the through-hole header and connector pads",
        note: "Bottom copper (B.Cu), seen from below, so it is mirrored. Tracks and a ground pour.",
      },
    ],
    assets: {
      glb: "i2c-sensor-node.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "i2c_sensor_node.synth", note: "The .synth file Synth compiles" },
      { label: "Placement layout", path: "i2c_sensor_node.placement.layout.toml", note: "Where each part sits on the board, in board millimetres" },
      { label: "KiCad PCB", path: "kicad/i2c_sensor_node.kicad_pcb", note: "Routed board" },
      { label: "KiCad schematic", path: "kicad/i2c_sensor_node.kicad_sch", note: "Generated sheet" },
      { label: "KiCad symbols", path: "kicad/i2c_sensor_node.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/i2c_sensor_node.kicad_pro", note: "Project settings" },
      { label: "KiCad custom rules", path: "kicad/i2c_sensor_node.kicad_dru", note: "Custom design rules from the manufacturer profile" },
      { label: "Bill of materials", path: "kicad/bom.csv", note: "Reference, value, description, KiCad symbol and footprint, LCSC number and MPN where the registry has them" },
      { label: "Symbol library table", path: "kicad/sym-lib-table", note: "The generated symbol library" },
      { label: "3D model", path: "i2c-sensor-node.glb", note: "Binary glTF, as shown in the viewer" },
      { label: "Fuse 3D model", path: "models/Fuse_1812_4532Metric.step", note: "Simplified 1812 fuse body that KiCad's library lacks; used for the 3D model, STEP file and render only" },
      { label: "3D model (STEP)", path: "i2c_sensor_node.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work" },
      { label: "Route record", path: "reports/i2c_sensor_node.routing.json", note: "Synth's routing run: router, settings, statistics, validation and advisories" },
      { label: "Design-rule check", path: "reports/i2c_sensor_node.drc.json", note: "KiCad 10.0.8 DRC report for the routed board" },
      { label: "Schematic ERC", path: "reports/i2c_sensor_node.erc.json", note: "KiCad 10.0.8 ERC report for the generated schematic" },
      { label: "Footprint comparison", path: "reports/footprint_diff.txt", note: "Footprints against the KiCad library copies, from the board's own folder" },
      { label: "Qualification matrix", path: "QUALIFICATION.md", note: "What was checked, what was not, and what is open" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "A cleaned version you can run yourself" },
    ],
  },
];
