export interface Board {
  slug: string;
  title: string;
  tagline: string;
  revision: string;
  mainRevision: string;
  reportBuildRevision: string;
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
  source: { file: string };
  schematicAlt: string;
  /** Shown under the schematic when the page image differs from the KiCad sheets, for example all sheets tiled on one page. */
  schematicNote?: string;
  layers: { id: string; label: string; file: string; alt: string; note: string }[];
  assets: { glb: string; render: string; schematic: string };
  files: { label: string; path: string; note: string }[];
}

// Published artifacts are byte-identical to the merged Synth commit; the reports name the Synth build they came from.
const USB_REVISION = "de3613e";
const USB_MAIN_REVISION = "e6455e1";
const USB_REPORT_BUILD_REVISION = "e6455e1";
const BUCK_REVISION = "f1d3947";
const BUCK_MAIN_REVISION = "a79570c";
const BUCK_REPORT_BUILD_REVISION = "a79570c";
const PPE_REVISION = "a12aa28";
const PPE_MAIN_REVISION = "0ceb7b8";
const PPE_REPORT_BUILD_REVISION = "7d41828";

export const boards: Board[] = [
  {
    slug: "usb-uart",
    title: "USB-C dual UART and RS-485 adapter",
    tagline: "A USB-C adapter with a TTL serial port and an RS-485 port.",
    revision: USB_REVISION,
    mainRevision: USB_MAIN_REVISION,
    reportBuildRevision: USB_REPORT_BUILD_REVISION,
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
    revision: BUCK_REVISION,
    mainRevision: BUCK_MAIN_REVISION,
    reportBuildRevision: BUCK_REPORT_BUILD_REVISION,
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
    slug: "protected-power-entry",
    title: "Protected 12 V power hub",
    tagline: "A 12 V input with 5 V, switched 5 V and 3.3 V outputs.",
    status: "Engineering draft. Not fabricated. Not tested on hardware. No approving review: the merged pull request has none, and its last review comments asked for changes.",
    qualification: {
      text: "This is an engineering draft and a showcase artifact. It is not a completed Class-A qualification result, and the merged pull request has no approving review: its reviewer asked for changes and the author's own sign-off is not an independent review. The record of what the package checked and what it did not, the reports and the file hashes are linked below.",
      evidence: [
        { label: "Qualification record and what is not verified", path: "QUALIFICATION.md" },
        { label: "Routing report", path: "reports/protected_power_entry.routing.json" },
        { label: "KiCad design-rule check", path: "reports/protected_power_entry.kicad-drc.json" },
        { label: "SHA-256 of every published file", path: "SHA256SUMS" },
      ],
    },
    revision: PPE_REVISION,
    mainRevision: PPE_MAIN_REVISION,
    reportBuildRevision: PPE_REPORT_BUILD_REVISION,
    reviewedBy: "",
    whatItDoes:
      "A power-entry board that takes 12 V and protects what is behind it with a fuse, a surge clamp and reverse-polarity protection. It supplies 5 V, a switchable 5 V output and 3.3 V on three connectors, with LEDs for the rails.",
    summary:
      "Intended use: a bench power stage that runs from one 12 V supply of 12 V +/-5% (10.8 to 12.6 V). It has no microcontroller. J1 takes 12 V through a 1.5 A polyfuse, an SMAJ13A TVS and an AO3401A reverse-polarity PFET, whose gate is held by a 5.1 V zener. The board is not surge-tested. An MP2307 buck makes 5.0 V (0.925 V x (1 + 44.2 kΩ / 10 kΩ)), a TPS22918 load switch makes a switched 5 V output that is off until LOAD_EN is above 1.0 V, and an AMS1117-3.3 makes 3.3 V at up to 0.35 A. Three JST XH outputs carry +5 V, switched +5 V and +3.3 V, and an 8-pin header takes LOAD_EN and returns the 12 V, 5 V and 3.3 V sense levels. Six LEDs show the rails and a tripped fuse, and ten test points reach the main nodes.",
    renderAlt:
      "Ray-traced 3D view of a green two-layer circuit board with a 2-pin connector on the left edge, three blue electrolytic capacitors, an 8-pin header along the bottom, and three 2-pin connectors with their fuses at the top right",
    stats: [
      { label: "Overall size", value: "114.9 × 76.0 mm" },
      { label: "Layers", value: "2" },
      { label: "Nets routed", value: "34 of 34" },
      { label: "KiCad DRC", value: "0 errors, 80 warnings" },
    ],
    prompt: {
      summary:
        "A two-layer 12 V power-entry board with a polyfuse, SMAJ13A TVS and reverse-polarity PFET, an MP2307 5 V buck, a TPS22918 load switch, an AMS1117 3.3 V rail and a sense header, exported as a release export.",
      note: "There is no single prompt: the board came from an agent session driving the Synth MCP tools, with the board's seed files in the workspace. The prompt below is a cleaned, self-contained brief of the published board, not the text of that run. A different run will not give an identical board. The board is the merged absmach/synth#269.",
    },
    model: "Not recorded in the package: an agent run driving the Synth MCP tools",
    keyParts: ["MP2307", "SMAJ13A"],
    tools: [
      { name: "Synth MCP", use: "placement review and the synth_export tool, including the router, three times into empty folders (the traces are in the package in absmach/synth)" },
      { name: "Manufacturer datasheets", use: "MPS, Littelfuse, Alpha & Omega, TI and AMS datasheets cited in the board's README and notes" },
      { name: "Command line", use: "kicad-cli DRC and ERC with the library tables configured, STEP export and checks. The 3D model, render, layer SVGs and schematic SVG on this page were made with kicad-cli 10.0.8." },
    ],
    parts: [
      { ref: "J1", name: "JST S2B-XH-A-1", role: "2-pin 12 V input on the left edge" },
      { ref: "F1", name: "1.5 A hold polyfuse, 1812", role: "Limits fault current on the input" },
      { ref: "D1", name: "SMAJ13A TVS", role: "On the fused node before Q1; 13.0 V standoff, 21.5 V clamp at 18.6 A" },
      { ref: "Q1 D9 R1", name: "AO3401A, 5.1 V zener, 47 kΩ", role: "Reverse-polarity PFET; the zener holds the gate within 5.1 V of the source" },
      { ref: "U1", name: "MPS MP2307", role: "12 V to 5.0 V buck with a 10 µH inductor L1, 2 × 10 µF and 100 nF at the input, 2 × 22 µF and 100 µF at the output" },
      { ref: "R2 C7 R3 R4", name: "10 kΩ, 2.2 nF, 44.2 kΩ and 10 kΩ", role: "Compensation network and the feedback divider" },
      { ref: "R5 R6", name: "100 kΩ and 33 kΩ", role: "Enable divider: the buck starts above about 4.8 V in" },
      { ref: "U3", name: "TI TPS22918", role: "Load switch to +5V_SW; off by default through a 100 kΩ pull-down" },
      { ref: "U2", name: "AMS1117-3.3", role: "3.3 V from the 5 V rail, supported load 0.35 A" },
      { ref: "J3 J4 J5 F2 F3", name: "JST XH and two 1.5 A polyfuses", role: "+5 V, switched +5 V and +3.3 V outputs on the right edge" },
      { ref: "J2", name: "8-pin 2.54 mm header", role: "LOAD_EN in; 3V3_REF and the 12 V, 5 V and 3.3 V sense lines out" },
      { ref: "R9 to R18 C19 to C21 D11 to D13", name: "Dividers, 100 nF filters and 3.3 V zeners", role: "Condition each sense line" },
      { ref: "D2 to D7", name: "Six LEDs with resistors", role: "White raw input, blue 12 V, green 5 V, green switched 5 V, amber 3.3 V, red when F1 has tripped" },
      { ref: "TP1 to TP10", name: "1.5 mm test pads", role: "Probe points on the main nodes" },
      { ref: "H1 to H4", name: "M2.5 mounting holes", role: "One in each corner" },
    ],
    checks: [
      { label: "Routing", value: "34 nets connected, 0 open; 288 segments, 44 vias (all 0.6 mm over a 0.2 mm drill), 873.4 mm of track, from the package's routing report and its delivered-board counts. Records: reports/protected_power_entry.routing.json, reports/delivered_board_counts.json" },
      { label: "KiCad design-rule check", value: "0 errors, 0 unconnected, 80 warnings, all lib_footprint_mismatch: Synth cuts silkscreen back from pads and vias, so each footprint's silkscreen differs from the library copy. The package's comparison finds the pads, courtyard and fabrication outline identical to the library. KiCad 10.0.6 with the library tables configured. Reports: reports/protected_power_entry.kicad-drc.json, reports/footprint_diff.txt" },
      { label: "Schematic ERC", value: "0 errors, 2 warnings: the Q1 symbol is not in KiCad's Transistor_FET library, so the exporter draws its own; and a BUCK_EN label sits on a wire of its own net. Report: reports/protected_power_entry.kicad-erc.json" },
      { label: "Release gate", value: "The routing report says fabrication_ready is true. That means Synth's own checks passed (routed, 0 open nets, KiCad DRC with no errors); it is not a manufacturing sign-off, and nothing was fabricated or tested. It also lists one advisory. Record: reports/protected_power_entry.routing.json" },
      { label: "Return path", value: "One non-blocking advisory: the +12V_PROT track changes layer at a via 2.69 mm from the nearest ground via, against a 1.53 mm window. The board's README estimates about 5.4 nH of extra loop; that estimate is arithmetic, not a measurement." },
      { label: "Input protection", value: "On paper only: the SMAJ13A has a 13.0 V standoff against the 12.6 V maximum input and clamps at 21.5 V at 18.6 A, under the MP2307's 23 V recommended input, its 26 V absolute maximum and Q1's 30 V drain-source rating. Nothing was surge-tested." },
      { label: "3D model check", value: "The package's STEP check finds the 80 components of the STEP equal to the 80 footprints with a body, with positions matching to 0.0000 mm. Report: reports/step_verify.txt. This is the package's own check on its STEP, before the bodies added here; the STEP published here is regenerated with them." },
      { label: "Review state", value: "The merged pull request has no approving review. The reviewer asked for changes, the author replied with new commits, and no later review is recorded. The README carries the author's own sign-off, which is not an independent review." },
      { label: "Published files", value: `Board, schematic, source, layout, STEP and report files are copied from absmach/synth#269 as merged, revision ${PPE_REVISION} (qualification/class-a/protected-power-entry/). The routing report has the author's local workspace path replaced by SYNTH_LOCAL. The 3D model (GLB), render, layer SVGs and schematic SVG are made from that board with KiCad 10.0.8, the GLB and render with envelope models for the test pad, fuse and MP2307 pad. Bodies were added for the three fuses, the ten test points and U1, so the 3D model, STEP file and render show them; the board file is unchanged. Mounting holes have no body.` },
      { label: "Synth build", value: `The final exports were made on Synth ${PPE_REPORT_BUILD_REVISION}: upstream main at ${PPE_MAIN_REVISION} plus the router fix of absmach/synth#269. The routing report does not record a source revision; the build is taken from the board's README.` },
    ],
    limits: [
      "Two copper layers, 1.6 mm board thickness, with a GND pour on each layer. No stackup or impedance analysis was done.",
      "No thermal result. The AMS1117 envelope (0.35 A, 0.60 W, 71 °C ambient at the 125 °C junction limit) is arithmetic from the datasheet's 90 °C/W, and no buck or inductor temperature was estimated.",
      "Input protection is datasheet-only. The qualified input is 12.6 V maximum and a surge of at most 18.6 A (10/1000 µs); a source that can exceed either is outside it. No surge test was run and no IEC 61000-4-5 rating is claimed.",
      "The buck's loop stability, ripple and load transient were not computed or measured; the compensation values are the board's own, not checked against a model.",
      "The return-path advisory on +12V_PROT is accepted by the author in the README with a 5.4 nH, 1.6 mV estimate; that is arithmetic, not a measurement.",
      "The design is a layout the router found: it is not deterministic. Three exports gave different routed files (identical once random ids are masked) and the same Gerber content.",
      "No independent review. The merged pull request has no approving review, and the only PCB sign-off in the package is the author's own.",
      "The TPS22918 was exported from a board-local registry copy that uses the TPS22917DBV symbol and types the CT pin as passive. The current Synth registry entry differs: it names no KiCad symbol (the exporter draws one) and types CT as output. The board was not re-exported with it.",
      "The package's JLCPCB DFM run (0 Danger items) and assembly quote ($139.01, no order placed) are from 2026-11-04 and were not re-run. Three radial electrolytics and the 8-pin header are fitted by hand, and JLCPCB matched 66 of 70 BOM lines.",
      "The DRC and ERC reports were produced with KiCad 10.0.6 by the package and were not re-run for this page.",
      "Nothing was fabricated, powered or measured, and the generic passives have no manufacturer part number.",
    ],
    source: { file: "protected_power_entry.synth" },
    schematicAlt:
      "Schematic of the board in one sheet: the input protection, the MP2307 buck, the TPS22918 load switch and AMS1117 regulator, the outputs, the control header with its sense dividers, the indicator LEDs and the test points, each in its own colored group box",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper layer with silkscreen: the input connector on the left, the buck and protection in the middle, the output connectors on the right and the header along the bottom, over a ground pour",
        note: "Top copper (F.Cu) with silkscreen and the board outline.",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below: ground pour and the routed tracks with the through-hole pads",
        note: "Bottom copper (B.Cu), seen from below, so it is mirrored.",
      },
    ],
    assets: {
      glb: "protected_power_entry.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "protected_power_entry.synth", note: "The .synth file Synth compiles" },
      { label: "Placement layout", path: "protected_power_entry.placement.layout.toml", note: "Where each part sits on the board, in board millimetres" },
      { label: "KiCad PCB", path: "kicad/protected_power_entry.kicad_pcb", note: "Routed board" },
      { label: "KiCad schematic", path: "kicad/protected_power_entry.kicad_sch", note: "Generated sheet" },
      { label: "KiCad symbols", path: "kicad/protected_power_entry.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/protected_power_entry.kicad_pro", note: "Project settings" },
      { label: "KiCad custom rules", path: "kicad/protected_power_entry.kicad_dru", note: "Rules from the manufacturer profile" },
      { label: "Bill of materials", path: "kicad/bom.csv", note: "Reference, value, description, symbol, footprint, LCSC number and MPN where the part has them" },
      { label: "Symbol library table", path: "kicad/sym-lib-table", note: "The symbol libraries the generated schematic uses" },
      { label: "3D model", path: "protected_power_entry.glb", note: "Binary glTF, as shown in the viewer" },
      { label: "Fuse 3D model", path: "models/Fuse_1812_4532Metric.step", note: "Simplified 1812 fuse body that KiCad's library lacks; used for the 3D model, STEP file and render only" },
      { label: "Test point 3D model", path: "models/TestPoint_Pad_D1.5mm.step", note: "Test point pad model; used for the 3D model, STEP file and render only" },
      { label: "SOIC-8 3D model (U1)", path: "models/SOIC-8-1EP_3.9x4.9mm_P1.27mm_EP2.41x3.81mm.step", note: "KiCad's SOIC-8 body with a 2.41 x 3.81 mm exposed pad; the board's pad is 2.41 x 3.3 mm and sits under the body" },
      { label: "3D model (STEP)", path: "protected_power_entry.step", note: "The package's STEP assembly of the board and every part with a body, for CAD and enclosure work" },
      { label: "Route record", path: "reports/protected_power_entry.routing.json", note: "Synth's routing run: router, settings, statistics, validation and the advisory" },
      { label: "Delivered-board counts", path: "reports/delivered_board_counts.json", note: "Segments, vias and track length counted from the delivered board, beside the report's" },
      { label: "Design-rule check", path: "reports/protected_power_entry.kicad-drc.json", note: "KiCad 10.0.6 DRC report with the library tables configured" },
      { label: "Footprint comparison", path: "reports/footprint_diff.txt", note: "Each footprint DRC reports as differing, compared with its library file" },
      { label: "Schematic ERC", path: "reports/protected_power_entry.kicad-erc.json", note: "KiCad 10.0.6 ERC report for the generated schematic" },
      { label: "STEP check", path: "reports/step_verify.txt", note: "The STEP reopened and compared with the PCB" },
      { label: "Qualification record", path: "QUALIFICATION.md", note: "Review state, what the package checked and what is not verified. Written for this page from the board's README and the pull request" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "A cleaned version you can run yourself" },
    ],
  },
];
