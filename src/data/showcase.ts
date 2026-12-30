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
const BGA_REVISION = "33ccd77";
const BGA_MAIN_REVISION = "c7a5c0c";
const SDRAM_REVISION = "26b113f";
const SDRAM_MAIN_REVISION = "f411365";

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
      { label: "3D model (STEP)", path: "usb_uart.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work" },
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
      { label: "Qualification write-up", path: "README.md", note: "What was checked, what was not, and what is open, from the Synth repository" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "ice40-hdmi-node",
    title: "iCE40 HDMI (DVI-style TMDS) node",
    tagline: "An iCE40 FPGA driving an HDMI connector, DVI-style.",
    revision: "6fe60b09",
    mainRevision: "f4113658",
    reportBuildRevision: "a81ec372",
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
      note: "This is the prompt file published with the board in the Synth repository, word for word. A different run will not give an identical board.",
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
      { label: "Schematic: rails", path: "schematic/rails.svg", note: "Power entry, 3.3 V and 1.2 V rails" },
      { label: "Schematic: FPGA", path: "schematic/fpga.svg", note: "iCE40HX4K, decoupling and oscillator" },
      { label: "Schematic: configuration flash", path: "schematic/config-flash.svg", note: "SPI boot flash and configuration pull-ups" },
      { label: "Schematic: HDMI", path: "schematic/hdmi.svg", note: "TMDS resistors, ESD, DDC level shifters and HPD" },
      { label: "Schematic: status", path: "schematic/status.svg", note: "Status LEDs" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "multirail-compute-node",
    title: "Multi-rail compute node with USB-C and a 5 to 12 V input",
    tagline: "An STM32 with USB-C, SPI flash and four sequenced rails.",
    revision: "f411365",
    mainRevision: "26331a6e",
    reportBuildRevision: "26331a6e",
    whatItDoes:
      "A compact 47 x 47 mm compute board with an STM32F103C8 microcontroller, SPI flash and USB-C. It runs from 5 to 12 V DC or from USB, and a 4 A buck converter and three linear rails supply its logic.",
    summary:
      "An STM32F103C8 microcontroller with a 128 Mbit SPI flash and a USB-C receptacle, on a four-layer board of 47.0 x 47.0 mm. It is powered from a 5 to 12 V DC header or from USB VBUS; each input has a resettable fuse and a TVS diode, and Schottky diodes block reverse current. A 4 A buck converter makes 3.6 V, an LP5907 makes 3.3 V, and a load switch sequences a 1.8 V and a 1.2 V rail behind it. An 8-pin expansion header brings out the gated 3.6 V, the three lower rails, two GPIOs and ground. The 1.8 V and 1.2 V rails feed only that header and test points, so the sequencing protects no device on this board. The USB-C receptacle is 5 V only, and USB data goes to the MCU. The 3.3 V rail can drop out at its full 250 mA when the board runs from USB alone, and the 1.8 V and 1.2 V regulators exceed 125 C at their rated current. Nothing was powered or measured.",
    renderAlt:
      "Ray-traced 3D view of a small green four-layer circuit board with a USB-C receptacle on the left edge, a square 48-pin microcontroller in the middle, an inductor at the top, two pin headers along the top edge and a tactile switch on the left",
    stats: [
      { label: "Overall size", value: "47.0 × 47.0 mm" },
      { label: "Layers", value: "4" },
      { label: "Nets routed", value: "44 of 44" },
      { label: "KiCad DRC", value: "0 errors, 4 warnings" },
    ],
    prompt: {
      summary:
        "A four-layer multi-rail compute node for JLCPCB with USB-C and 5 to 12 V inputs, a 3.6 V buck, 3.3 V, 1.8 V and 1.2 V LDOs behind a load switch, an STM32F103C8 and SPI flash, where every claim must be true and measured.",
      note: "This is the prompt file published with the board in the Synth repository, word for word. The board came from an agent session that drove Synth's MCP server. A different run will not give an identical board.",
    },
    model: "An AI agent driving the Synth MCP server (the model is not recorded in the board's README)",
    keyParts: ["LMR33640", "STM32F103C8"],
    tools: [
      { name: "Synth MCP", use: "the board was made by an agent driving `synth mcp`, per the board's README" },
      { name: "Command line", use: "synth export-kicad with KiCadRoutingTools, then kicad-cli DRC, ERC, Gerber and STEP export. These did not go through MCP." },
    ],
    parts: [
      { ref: "U1", name: "TI LMR33640ADDA", role: "3.6 V buck, 3.8 to 36 V in, 4 A, internal compensation" },
      { ref: "L1", name: "Bourns SRN6045TA-6R8M", role: "6.8 uH inductor, Isat 5.7 A; one distributor lists it as discontinued" },
      { ref: "U2", name: "TI LP5907MFX-3.3", role: "3.3 V LDO, 250 mA" },
      { ref: "U5", name: "TI TPS22918DBVR", role: "Load switch with an enable delay of 10 ms that sequences the 1.8 V and 1.2 V rails" },
      { ref: "U3", name: "Diodes AP2112K-1.8", role: "1.8 V LDO, 600 mA, behind the load switch" },
      { ref: "U4", name: "TI TLV70012DDCR", role: "1.2 V LDO, 200 mA, enabled by the 1.8 V rail" },
      { ref: "U6", name: "STMicroelectronics STM32F103C8T6", role: "Microcontroller, LQFP-48, with an 8 MHz JYJE crystal (Y1), reset button and SWD header" },
      { ref: "U7", name: "Winbond W25Q128JVSIQ", role: "128 Mbit SPI flash, SOIC-8 208 mil, on SPI1" },
      { ref: "J1", name: "Korean Hroparts TYPE-C-31-M-12", role: "USB-C receptacle, flush on the left edge, 5 V only; D+ and D- go to the MCU" },
      { ref: "D5 D11 D12", name: "TI TPD4E05U06DQAR and PESD5V0S1BA", role: "ESD protection on D+ and D- (D5) and on CC1 and CC2 (D11, D12)" },
      { ref: "F1 D1 D2", name: "Bourns MF-MSMF110/33X, Littelfuse SMAJ15A, Vishay SS36", role: "DC input: 1.1 A resettable fuse (a consigned part: no LCSC listing), 15 V TVS and reverse-blocking Schottky" },
      { ref: "F2 D3 D4", name: "Bourns MF-MSMF110/16-2, Nexperia PTVS6V0S1UR, Vishay SS36", role: "USB input: resettable fuse, 6.0 V TVS and the Schottky that ORs VBUS into the buck input" },
      { ref: "J2 J3 J4", name: "Headers", role: "J2: 5 to 12 V DC input. J3: 1x5 SWD. J4: Harwin 1x8 expansion header" },
      { ref: "TP1 to TP9", name: "Test points", role: "Rail test points, all on the bottom side" },
      { ref: "H1 H2", name: "M2.5 mounting holes", role: "Two 2.7 mm clearance holes at opposite corners" },
    ],
    source: { file: "multirail_compute_node.synth" },
    schematicAlt:
      "Schematic of the board, grouped by function: DC and USB inputs with protection, the 3.6 V buck, the 3.3 V, 1.8 V and 1.2 V regulators with the load switch, the STM32 with its crystal, reset and SWD header, the SPI flash, LEDs and the expansion header",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper layer with silkscreen: tracks and pads around the USB-C connector, the buck converter, the microcontroller and the headers, over a ground pour",
        note: "Top copper (F.Cu) with silkscreen and the board outline.",
      },
      {
        id: "inner1",
        label: "Inner 1",
        file: "layer-inner1.svg",
        alt: "Inner copper layer 1: a ground plane with vias and clearances",
        note: "Inner copper 1 (In1.Cu): GND pour. The board's README measures 0 mm of non-GND copper here.",
      },
      {
        id: "inner2",
        label: "Inner 2",
        file: "layer-inner2.svg",
        alt: "Inner copper layer 2: a ground pour with some signal tracks and vias",
        note: "Inner copper 2 (In2.Cu): GND pour. Some signal tracks, such as part of NRST, are routed on this layer.",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below: a ground pour with a few tracks, the test-point pads and the through-hole pins",
        note: "Bottom copper (B.Cu), seen from below, so it is mirrored. Nine test points sit on this side.",
      },
    ],
    assets: {
      glb: "multirail-compute-node.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "multirail_compute_node.synth", note: "The .synth file Synth compiles" },
      { label: "Placement layout", path: "multirail_compute_node.placement.layout.toml", note: "Where each part sits on the board, in board millimetres, plus the sidecar vias" },
      { label: "KiCad PCB", path: "kicad/multirail_compute_node.kicad_pcb", note: "Routed board" },
      { label: "KiCad schematic", path: "kicad/multirail_compute_node.kicad_sch", note: "Generated sheet" },
      { label: "KiCad symbols", path: "kicad/multirail_compute_node.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/multirail_compute_node.kicad_pro", note: "Project settings" },
      { label: "KiCad custom rules", path: "kicad/multirail_compute_node.kicad_dru", note: "Design rules for the manufacturer profile" },
      { label: "Bill of materials", path: "fab/bom.csv", note: "89 lines: manufacturer, MPN, LCSC number and sourcing status" },
      { label: "Pick and place", path: "fab/cpl.csv", note: "77 placements" },
      { label: "Gerbers", path: "fab/gerbers.zip", note: "16 files, plotted from the refilled zones of the committed board" },
      { label: "3D model", path: "multirail-compute-node.glb", note: "Binary glTF, as shown in the viewer" },
      { label: "3D model (STEP)", path: "models/multirail_compute_node.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "protected-power-entry",
    title: "Protected 12 V power hub",
    tagline: "A 12 V input with 5 V, switched 5 V and 3.3 V outputs.",
    revision: PPE_REVISION,
    mainRevision: PPE_MAIN_REVISION,
    reportBuildRevision: PPE_REPORT_BUILD_REVISION,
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
      note: "This is the prompt file published with the board in the Synth repository, word for word. A different run will not give an identical board.",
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
      { label: "Fuse 3D model", path: "models/Fuse_1812_4532Metric.step", note: "Simplified 1812 fuse body that KiCad's library lacks; used for the 3D model and render only" },
      { label: "Test point 3D model", path: "models/TestPoint_Pad_D1.5mm.step", note: "Test point pad model; used for the 3D model and render only" },
      { label: "SOIC-8 3D model (U1)", path: "models/SOIC-8-1EP_3.9x4.9mm_P1.27mm_EP2.41x3.81mm.step", note: "KiCad's SOIC-8 body with a 2.41 x 3.81 mm exposed pad; the board's pad is 2.41 x 3.3 mm and sits under the body" },
      { label: "3D model (STEP)", path: "protected_power_entry.step", note: "The package's STEP assembly of the board and every part with a body, for CAD and enclosure work" },
      { label: "Qualification write-up", path: "README.md", note: "What was checked and what is not verified, from the Synth repository" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "ice40-bga-node",
    title: "iCE40HX4K BGA node with USB-C power",
    tagline: "A 0.8 mm BGA FPGA, escaped under the pads on six layers.",
    revision: BGA_REVISION,
    mainRevision: BGA_MAIN_REVISION,
    reportBuildRevision: BGA_MAIN_REVISION,
    whatItDoes:
      "An FPGA board built around a 121-ball, 0.8 mm-pitch BGA, a package that is hard to route by hand. It has USB-C power, an SPI boot flash, a 12-pin header and four LEDs, and Synth routed all of its nets.",
    summary:
      "Intended use: a bench node for learning to escape and route a fine-pitch BGA, programmed through an external programmer. It carries no firmware and no USB data path, so it is not a USB device. A Lattice iCE40HX4K in a 121-ball, 0.8 mm pitch BGA is escaped with filled and capped via-in-pad vias under the pads, with a decoupling capacitor on every supply ball. A USB-C receptacle supplies power only: 5.1 kΩ CC pull-downs, TPD1E10B06 TVS diodes on CC1 and CC2, a 0.5 A resettable fuse and a PTVS6V0S1UR TVS on VBUS. An AMS1117-3.3 makes 3.3 V and a TLV70012 makes the 1.2 V core, and a ferrite bead filters the PLL supply. A 25 MHz oscillator drives the global buffer GBIN1, a W25Q128JVSIQ SPI flash holds the bitstream, and a 6-pin header lets an external programmer write the flash. A 12-pin header carries 3.3 V, ground and four FPGA I/O through 100 Ω resistors, with no protection device. The board has four status LEDs, five bottom-side test points and two M2.5 mounting holes.",
    renderAlt:
      "Ray-traced 3D view of a green circuit board with a large square BGA chip in the middle, a 12-pin header along the top edge, an 8-pin flash chip on the right, a USB-C receptacle at the bottom left corner, a 6-pin header and several small regulators at the bottom, and two mounting holes",
    stats: [
      { label: "Overall size", value: "59.9 × 43.5 mm" },
      { label: "Layers", value: "6" },
      { label: "Nets routed", value: "31 of 31" },
      { label: "KiCad DRC", value: "0 errors, 0 warnings" },
    ],
    prompt: {
      summary:
        "A six-layer iCE40HX4K BGA node with a power-only USB-C input, an SPI boot flash and a programming header, where every claim must be true and measured.",
      note: "This is the prompt file published with the board in the Synth repository, word for word. A different run will not give an identical board.",
    },
    model: "Not recorded: the board README says an AI agent drove `synth mcp`, and the model is not named in the package",
    keyParts: ["iCE40HX4K", "AMS1117"],
    tools: [
      { name: "Synth MCP", use: "design, validation and export of the board through `synth mcp`" },
      { name: "Manufacturer datasheets", use: "Lattice, Winbond, TI, Nexperia and AMS1117 datasheets, cited in the board README" },
      { name: "Command line", use: "kicad-cli DRC, ERC, 3D render and GLB export, and the SVG exports for this page. These did not go through MCP." },
    ],
    parts: [
      { ref: "U1", name: "Lattice iCE40HX4K-BG121", role: "FPGA, 121-ball 0.8 mm BGA, escaped under the pads; every supply ball decoupled; VPP_FAST unconnected" },
      { ref: "U2", name: "Winbond W25Q128JVSIQ", role: "128 Mbit SPI boot flash, SOIC-8 208 mil; holds the 135,183 byte bitstream" },
      { ref: "U3", name: "AMS1117-3.3", role: "3.3 V linear regulator from the 5 V rail, with four 10 µF capacitors" },
      { ref: "U4", name: "TI TLV70012DDCR", role: "1.2 V core regulator, TSOT-23-5" },
      { ref: "FB1", name: "Murata BLM18AG601SN1D", role: "Ferrite bead on the PLL supply VCCPLL" },
      { ref: "X1", name: "25 MHz oscillator", role: "On global buffer input GBIN1; the iCE40HX has no internal oscillator" },
      { ref: "J1", name: "TYPE-C-31-M-12", role: "Power-only USB-C receptacle, 5 V from VBUS, on the left edge" },
      { ref: "R_CC1 R_CC2", name: "5.1 kΩ resistors", role: "CC pull-downs" },
      { ref: "D8 D9", name: "TI TPD1E10B06", role: "Bidirectional TVS diodes on CC1 and CC2, with no rail connection" },
      { ref: "F1", name: "Bourns MF-NSMF050-2", role: "Resettable fuse, 0.5 A hold, 1 A trip, 13.2 V" },
      { ref: "D1", name: "Nexperia PTVS6V0S1UR", role: "TVS on VBUS: 6.0 V standoff, 10.3 V clamp" },
      { ref: "J2", name: "6-pin header", role: "Programming header: CFG_SS_B, CFG_SCK, CFG_SDI, CFG_SDO, CRESET_B, ground. It has no 3.3 V pin" },
      { ref: "J3", name: "12-pin header", role: "3.3 V, ground and four FPGA I/O through 100 Ω series resistors; no protection device" },
      { ref: "Q2 and four LEDs", name: "AO3400A and 0603 LEDs", role: "CDONE drives its LED through Q2, so the open-drain net sees only a gate; four LEDs in one row" },
      { ref: "TP1 to TP5", name: "Test points", role: "5 V, 3.3 V, 1.2 V, CDONE and CRESET_B, all on the bottom side" },
      { ref: "H1 H2", name: "M2.5 mounting holes", role: "Opposite corners, each 4.0 mm from its two board edges" },
    ],
    source: { file: "ice40_bga_node.synth" },
    schematicAlt:
      "Schematic of the board: USB-C power entry and protection, the 3.3 V and 1.2 V regulators, the iCE40HX4K FPGA with its decoupling, the SPI flash and programming header, the clock and the status LEDs",
    layers: [
      { id: "top", label: "Top", file: "layer-top.svg", alt: "Top copper layer F.Cu: a ground pour, tracks and pads around the BGA FPGA, the flash, the regulators, the USB-C receptacle and the headers, with the board outline", note: "Top copper (F.Cu) and the board outline." },
      { id: "inner1", label: "Inner 1", file: "layer-inner1.svg", alt: "Inner copper layer 1: a +3V3 zone with openings around the vias", note: "Inner layer 1 (In1.Cu): a +3V3 zone." },
      { id: "inner2", label: "Inner 2", file: "layer-inner2.svg", alt: "Inner copper layer 2: a +3V3 zone with openings around the vias", note: "Inner layer 2 (In2.Cu): a +3V3 zone." },
      { id: "inner3", label: "Inner 3", file: "layer-inner3.svg", alt: "Inner copper layer 3: a +3V3 zone with openings around the vias", note: "Inner layer 3 (In3.Cu): a +3V3 zone." },
      { id: "inner4", label: "Inner 4", file: "layer-inner4.svg", alt: "Inner copper layer 4: a +3V3 zone with openings around the vias", note: "Inner layer 4 (In4.Cu): a +3V3 zone." },
      { id: "bottom", label: "Bottom", file: "layer-bottom.svg", alt: "Bottom copper layer B.Cu seen from below: a ground pour, tracks, the test points and the through-hole header pads", note: "Bottom copper (B.Cu), seen from below, so it is mirrored." },
    ],
    assets: {
      glb: "ice40-bga-node.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "ice40_bga_node.synth", note: "The .synth file Synth compiles" },
      { label: "Placement layout", path: "ice40_bga_node.placement.layout.toml", note: "Where each part sits on the board, in board millimetres" },
      { label: "KiCad PCB", path: "kicad/ice40_bga_node.kicad_pcb", note: "Routed board" },
      { label: "KiCad schematic", path: "kicad/ice40_bga_node.kicad_sch", note: "Generated sheet" },
      { label: "KiCad project", path: "kicad/ice40_bga_node.kicad_pro", note: "Project settings" },
      { label: "KiCad custom rules", path: "kicad/ice40_bga_node.kicad_dru", note: "Lowers the via and annular-ring floors for vias inside the courtyard of U1 only" },
      { label: "Bill of materials", path: "fab/bom.csv", note: "Reference, value, footprint, manufacturer, MPN, rating, order number and sourcing status" },
      { label: "Pick-and-place", path: "fab/cpl.csv", note: "Part positions for assembly" },
      { label: "Gerbers", path: "fab/gerbers.zip", note: "The committed Gerber and drill package" },
      { label: "3D model", path: "ice40-bga-node.glb", note: "Binary glTF, as shown in the viewer" },
      { label: "3D model (STEP)", path: "models/ice40_bga_node.step", note: "The board as a STEP assembly, for CAD and enclosure work. Part models that KiCad's library has are not included" },
      { label: "Extra 3D models", path: "models/TYPE-C-31-M-12.step", note: "The J1 model the KiCad library lacks; models/ also holds the X1 oscillator and test-point models" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "ice40-sdram-node",
    title: "iCE40 FPGA and SDR SDRAM node",
    tagline: "An FPGA and 64 Mbit of SDR SDRAM on six layers.",
    revision: SDRAM_REVISION,
    mainRevision: SDRAM_MAIN_REVISION,
    reportBuildRevision: SDRAM_MAIN_REVISION,
    whatItDoes:
      "An FPGA board with a 64 Mbit SDR SDRAM, where the memory lines need controlled length and skew. It has six layers, USB-C power and an SPI boot flash. No controller has run on it yet.",
    summary:
      "A 64 Mbit single-data-rate SDRAM next to a Lattice iCE40HX4K FPGA in a 144-pin TQFP, with an SPI boot flash, a 1x6 programming header and three status LEDs. A USB-C receptacle takes 5 V from VBUS only and powers it through a 1.1 A resettable fuse, a TVS diode and a 1 ohm surge resistor (not surge-tested); an AP7361C-33E makes 3.3 V and a TLV70012 makes the 1.2 V core. A soft controller in the FPGA fabric would drive the SDRAM, which is single data rate: there is no DQS strobe, no differential pair and no DDR. Only DQ8 to DQ15 reach the FPGA and the lower byte is pulled down. The memory nets have declared net classes, length-match groups and skew budgets: the address and command skew is 57.6 mm against a 60 mm limit, and the data bus spread is 6.3 mm against 10 mm, both from the board's README. No controller or bitstream has run on the board, so no interface timing is claimed.",
    renderAlt:
      "Ray-traced 3D view of a green six-layer circuit board with a large square 144-pin FPGA in the middle, a long 54-pin memory chip on the left, an 8-pin flash on the right, a 6-pin header on the right edge and a USB-C receptacle at the bottom edge",
    stats: [
      { label: "Overall size", value: "70.0 × 61.0 mm" },
      { label: "Layers", value: "6" },
      { label: "Track segments · vias", value: "1064 · 158" },
      { label: "KiCad DRC", value: "0 errors, 0 warnings" },
    ],
    prompt: {
      summary:
        "A six-layer iCE40HX4K and IS42S16400J SDR SDRAM node for JLCPCB, powered from a 5 V USB-C receptacle, where every claim must be true and measured and nothing says DDR.",
      note: "This is the prompt file published with the board in the Synth repository, word for word. A different run will not give an identical board.",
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
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "irrigation-controller",
    title: "Two-zone irrigation controller",
    tagline: "A 12 V controller for two valves, two soil probes and a flow meter.",
    revision: "7311df9f",
    mainRevision: "8123ddb9",
    reportBuildRevision: "26331a6e",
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
      { label: "KiCad DRC", value: "0 errors, 12 warnings" },
    ],
    prompt: {
      summary:
        "A two-zone irrigation controller on a 12 V DC input, with a fuse, TVS and ideal-diode stage, an AP63203 buck, an STM32G030, self-protected valve switches and field-connector protection, where every claim must be true and measured.",
      note: "This is the prompt file published with the board in the Synth repository, word for word. The board departs from it in five places, each with a reason in the notes. A different run will not give an identical board.",
    },
    model: "Not recorded: the board package does not name the model that produced it",
    keyParts: ["STM32G030", "24LC256"],
    tools: [
      { name: "Synth MCP", use: "the original request asks for the design through Synth's MCP server" },
      { name: "Manufacturer datasheets", use: "Texas Instruments, Diodes, STMicroelectronics, Epson, Bourns and other datasheets, cited in the notes' design figures and sourcing table" },
      { name: "KiCadRoutingTools", use: "v0.24.2 routed the board, run inside the Synth renderer image; the Gerbers and pick-and-place files in the Synth repository came from the same run" },
      { name: "Command line", use: "synth export-kicad for the package. For this page, kicad-cli 10.0.8 reran the DRC, the ERC and the schematic parity check and made the 3D model, render and SVGs" },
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
      { label: "KiCad schematic sheets", path: "kicad/irrigation_controller_MCU.kicad_sch", note: "One example of the ten sheet files in kicad/ (MCU); the others sit beside it" },
      { label: "KiCad symbols", path: "kicad/irrigation_controller.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/irrigation_controller.kicad_pro", note: "Project settings" },
      { label: "KiCad custom rules", path: "kicad/irrigation_controller.kicad_dru", note: "Copper-to-edge and hole rules from the manufacturer profile, plus per-net voltage clearances" },
      { label: "Bill of materials", path: "kicad/bom.csv", note: "Reference, value, manufacturer, part number, rating, distributor, order number and status for 94 lines" },
      { label: "Symbol library table", path: "kicad/sym-lib-table", note: "The symbol library the generated schematic uses" },
      { label: "Fuse 3D model", path: "models/Fuse_1812_4532Metric.step", note: "Simplified body that KiCad's library lacks; the board file refers to it" },
      { label: "Test point 3D model", path: "models/TestPoint_Pad_D1.5mm.step", note: "Test point model that the board file refers to" },
      { label: "3D model", path: "irrigation_controller.glb", note: "Binary glTF, as shown in the viewer" },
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
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "i2c-sensor-node",
    title: "I2C sensor node with an STM32G030",
    tagline: "A BME680 and an EEPROM on one I2C bus.",
    revision: "df23af47",
    mainRevision: "f4113658",
    reportBuildRevision: "0ceb7b80",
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
      { label: "KiCad DRC", value: "0 errors, 0 warnings" },
    ],
    prompt: {
      summary:
        "A 5 V field sensor node with an STM32G030F6P6, a BME680 and a 24LC256 on one I2C bus, a 3.3 V regulator and protected connectors, where every claim must be true and measured.",
      note: "This is the prompt file published with the board in the Synth repository, word for word. A different run will not give an identical board.",
    },
    model: "Claude Sonnet 5.5 (claude-sonnet-5-5), run in Claude Code",
    keyParts: ["STM32G030F6P6", "BME680"],
    tools: [
      { name: "Synth MCP", use: "design validation, placement review and the final exports (the synth_export tool, three times into empty directories)" },
      { name: "Manufacturer datasheets and distributor listings", use: "read from the web for the part data cited in the board's README" },
      { name: "Command line", use: "kicad-cli design-rule check, schematic ERC, 3D render and GLB export, and the SVG exports. These did not go through MCP." },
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
      { label: "3D model (STEP)", path: "i2c_sensor_node.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work" },
      { label: "Qualification write-up", path: "README.md", note: "What was checked, what was not, and what is open, from the Synth repository" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "ble-node",
    title: "BLE environment node",
    tagline: "A Bluetooth LE node that reports temperature, humidity and pressure.",
    revision: "cdf0659",
    mainRevision: "cdf0659",
    reportBuildRevision: "cdf0659",
    whatItDoes:
      "A small wireless sensor node: an nRF52840 reads a Bosch BME280 environment sensor and reports over Bluetooth LE. Built for bench evaluation of the radio and sensor; the antenna match still needs tuning on this PCB.",
    summary:
      "A four-layer BLE environment node. An nRF52840 in Nordic reference configuration 3 (VDD from an external regulator, both DC/DC converters off, USB on) with a 32 MHz crystal reads a Bosch BME280 over I2C at address 0x76 and reports over Bluetooth LE through a Johanson 2450AT43F0100 chip antenna on a 10 x 10 mm tab, fed by a single-ended 50 ohm line. USB-C power (4.35 to 5.5 V) with a TPD4E05U06 ESD array and a 3.3 V LDO, plus SWD debug and a reset button. The antenna match uses evaluation-board values and must be re-tuned on this PCB; C_AM2 stays unpopulated until VNA tuning sets its value. Nothing was fabricated or radio-tested, and no RF compliance is claimed.",
    renderAlt:
      "Ray-traced 3D view of the BLE environment node board",
    stats: [
      { label: "Overall size", value: "54.5 × 49 mm" },
      { label: "Layers", value: "4" },
      { label: "Nets routed", value: "23 of 23" },
      { label: "KiCad DRC", value: "0 errors, 3 warnings" },
    ],
    prompt: {
      summary:
        "A BLE environment node around an nRF52840 in Nordic configuration 3, reading a BME280 over I2C and reporting over Bluetooth LE through a chip antenna, with USB-C power, ESD protection, SWD debug and a reset button.",
      note: "This is the prompt file published with the board in the Synth repository, word for word. A different run will not give an identical board.",
    },
    model: "Not recorded in the board's README",
    keyParts: ["nRF52840", "BME280"],
    tools: [
      { name: "KiCadRoutingTools", use: "ebc832a, the router for the delivered board" },
      { name: "Command line", use: "kicad-cli for DRC, ERC and fabrication outputs. These did not go through MCP." },
    ],
    parts: [
      { ref: "U1", name: "Nordic nRF52840-QIAA", role: "Bluetooth LE microcontroller, aQFN-73, in configuration 3" },
      { ref: "U2", name: "Bosch BME280", role: "Temperature, humidity and pressure sensor on I2C" },
      { ref: "E1", name: "Johanson 2450AT43F0100E", role: "2.4 GHz chip antenna on a 10 x 10 mm tab; match needs tuning" },
      { ref: "X1", name: "Abracon ABM11W-32.0000MHZ-8", role: "32 MHz crystal, 8 pF load" },
      { ref: "U_LDO", name: "TI LP5907MFX-3.3", role: "3.3 V regulator from USB VBUS, 250 mA" },
      { ref: "J1", name: "HRO TYPE-C-31-M-12", role: "USB-C receptacle, USB 2.0, sink" },
      { ref: "D_ESD", name: "TI TPD4E05U06DQAR", role: "ESD array on the USB data pair" },
      { ref: "J_SWD", name: "Harwin M20-9990546", role: "1x5 SWD debug header" },
      { ref: "SW_RESET", name: "C&K PTS645SM43SMTR92 LFS", role: "Reset button" },
    ],
    source: { file: "ble_node.synth" },
    schematicAlt:
      "Schematic of the board: USB-C input and 3.3 V regulator, the nRF52840 with crystal and decoupling, the BLE RF front end and antenna feed, the BME280 sensor and the SWD header",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper layer with silkscreen: the nRF52840, crystal, sensor and antenna tab",
        note: "Top copper (F.Cu) with silkscreen.",
      },
      {
        id: "inner1",
        label: "Inner 1",
        file: "layer-inner1.svg",
        alt: "Inner copper layer 1 of the 4-layer board, plotted by KiCad",
        note: "Inner copper (In1.Cu).",
      },
      {
        id: "inner2",
        label: "Inner 2",
        file: "layer-inner2.svg",
        alt: "Inner copper layer 2 of the 4-layer board, plotted by KiCad",
        note: "Inner copper (In2.Cu).",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below, so it is mirrored.",
        note: "Bottom copper layer seen from below, so it is mirrored.",
      },
    ],
    assets: {
      glb: "ble-node.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "ble_node.synth", note: "The .synth file Synth compiles" },
      { label: "Placement layout", path: "ble_node.placement.layout.toml", note: "Where each part sits on the board, in board millimetres" },
      { label: "KiCad PCB", path: "kicad/ble_node.kicad_pcb", note: "Routed board" },
      { label: "KiCad schematic", path: "kicad/ble_node.kicad_sch", note: "Generated sheet" },
      { label: "KiCad symbols", path: "kicad/ble_node.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/ble_node.kicad_pro", note: "Project settings" },
      { label: "Bill of materials", path: "fab/bom.csv", note: "Manufacturer, part number, distributor and order number per part" },
      { label: "Pick and place", path: "fab/cpl.csv", note: "Component positions for assembly" },
      { label: "Gerbers", path: "fab/gerbers.zip", note: "Gerbers and drill files" },
      { label: "3D model", path: "ble-node.glb", note: "Binary glTF, as shown in the viewer" },
      { label: "3D model (STEP)", path: "models/ble_node.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work" },
      { label: "Qualification write-up", path: "README.md", note: "What was checked, what was not, and what is open, from the Synth repository" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "rtd-afe",
    title: "PT100 RTD front end",
    tagline: "A four-wire PT100 input read by a precision ADC, reported over USB-C.",
    revision: "96f2111",
    mainRevision: "96f2111",
    reportBuildRevision: "96f2111",
    whatItDoes:
      "A measurement front end: a four-wire PT100 resistance thermometer is filtered, converted by a precision ADC against a dedicated voltage reference, and read out over USB-C. Built for bench evaluation of the signal chain, not for a calibrated measurement yet.",
    summary:
      "A four-layer PT100 analog front end. The four-wire input (force pair and sense pair) passes through a 2 k filter network with C0G common-mode capacitors into an ADS124S08 ADC, referenced absolutely by a REF5025ID 2.5 V reference; the IDAC excitation accuracy therefore limits the measurement unless firmware calibrates it. An RP2350 reads the ADC and reports over USB-C, powered from VBUS through an LP5907-3.3 with a ferrite-bead-isolated analog rail. Differential filter corner is about 758 Hz from the fitted values. Nothing was fabricated or measured: analog accuracy, noise, drift and the actual PT100 reading are all unverified, and there is no ESD or reverse-polarity protection beyond the USB data TVS diodes; the board is not surge-tested.",
    renderAlt:
      "Ray-traced 3D view of the PT100 front-end board",
    stats: [
      { label: "Overall size", value: "40.0 × 44.2 mm" },
      { label: "Layers", value: "4" },
      { label: "Nets", value: "40 nets, identical schematic/board connectivity" },
      { label: "KiCad DRC", value: "0 errors, 0 warnings" },
    ],
    prompt: {
      summary:
        "A four-wire PT100 front end: input filter, ADS124S08 ADC with a REF5025 absolute reference, an RP2350 host reading it over USB-C, on four layers with a single ground plane.",
      note: "This is the prompt file published with the board in the Synth repository, word for word. A different run will not give an identical board.",
    },
    model: "Not recorded in the board's README",
    keyParts: ["ADS124S08", "REF5025"],
    tools: [
      { name: "FreeRouting", use: "the route re-routes clean on current main" },
      { name: "Command line", use: "kicad-cli DRC and ERC on the exported board. These did not go through MCP." },
    ],
    parts: [
      { ref: "J2", name: "4-pin header", role: "Four-wire PT100 input: force pair and sense pair" },
      { ref: "U1", name: "TI ADS124S08", role: "Precision ADC reading the filtered PT100 signal" },
      { ref: "U3", name: "TI REF5025ID", role: "2.5 V absolute voltage reference for the ADC" },
      { ref: "U5", name: "TI LP5907-3.3", role: "3.3 V regulator from USB VBUS; analog rail isolated by a ferrite bead" },
      { ref: "J1", name: "HRO TYPE-C-31-M-12", role: "USB-C receptacle for power and readout" },
    ],
    source: { file: "rtd_afe.synth" },
    schematicAlt:
      "Schematic of the board: the PT100 input filter, the ADC, the voltage reference, the analog supply and the RP2350 over USB-C readout",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper layer with silkscreen: the input filter, ADC and reference",
        note: "Top copper (F.Cu) with silkscreen.",
      },
      {
        id: "inner1",
        label: "Inner 1",
        file: "layer-inner1.svg",
        alt: "Inner copper layer 1 of the 4-layer board, plotted by KiCad",
        note: "Inner copper (In1.Cu).",
      },
      {
        id: "inner2",
        label: "Inner 2",
        file: "layer-inner2.svg",
        alt: "Inner copper layer 2 of the 4-layer board, plotted by KiCad",
        note: "Inner copper (In2.Cu).",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below, so it is mirrored.",
        note: "Bottom copper layer seen from below, so it is mirrored.",
      },
    ],
    assets: {
      glb: "rtd-afe.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "rtd_afe.synth", note: "The .synth file Synth compiles" },
      { label: "Placement layout", path: "rtd_afe.placement.layout.toml", note: "Where each part sits on the board, in board millimetres" },
      { label: "KiCad PCB", path: "kicad/rtd_afe.kicad_pcb", note: "Routed board" },
      { label: "KiCad schematic", path: "kicad/rtd_afe.kicad_sch", note: "Generated sheet" },
      { label: "KiCad symbols", path: "kicad/rtd_afe.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/rtd_afe.kicad_pro", note: "Project settings" },
      { label: "Bill of materials", path: "fab/bom.csv", note: "Manufacturer, part number, distributor and order number per part" },
      { label: "Pick and place", path: "fab/cpl.csv", note: "Component positions for assembly" },
      { label: "Gerbers", path: "fab/gerbers.zip", note: "Gerbers and drill files" },
      { label: "3D model", path: "rtd-afe.glb", note: "Binary glTF, as shown in the viewer" },
      { label: "3D model (STEP)", path: "models/rtd_afe.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work" },
      { label: "Qualification write-up", path: "README.md", note: "What was checked, what was not, and what is open, from the Synth repository" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "cm4-carrier",
    title: "Raspberry Pi CM4 carrier",
    tagline: "A carrier for the Compute Module 4 with Ethernet, USB, HDMI and a 12 V power chain.",
    revision: "96f2111",
    mainRevision: "96f2111",
    reportBuildRevision: "96f2111",
    whatItDoes:
      "A carrier board for a Raspberry Pi Compute Module 4: the module on two 100-pin connectors, with Gigabit Ethernet, a four-port USB hub, HDMI, microSD, camera and display connectors, GPIO and a battery-backed RTC. Built as a Synth stress test, not as a finished product.",
    summary:
      "A six-layer HDI carrier for the Raspberry Pi Compute Module 4 on two Hirose DF40C 100-pin receptacles. It adds Gigabit Ethernet, a four-port USB 2.0 hub on two stacked USB-A receptacles, HDMI0, a microSD socket, two 22-pin FFC connectors (CAM0 and DSI0), a 40-pin GPIO header, an RTC with coin cell and a fan header. Power comes from 12 V through a polyfuse, TVS and reverse-polarity P-FET into an LMR33640 5 V/3 A buck and an LMR38010 3.3 V buck. The board is not fabricated, powered or hardware-tested: power-up sequencing is designed in but not simulated, there is no eye diagram or compliance test for Ethernet, USB or HDMI, and the HDI via-in-pad fill is unconfirmed. It is not a qualified product.",
    renderAlt:
      "Ray-traced 3D view of the CM4 carrier board",
    stats: [
      { label: "Overall size", value: "100.0 × 80.0 mm" },
      { label: "Layers", value: "6" },
      { label: "Nets", value: "156 nets, all connected" },
      { label: "KiCad DRC", value: "0 errors, 0 warnings" },
    ],
    prompt: {
      summary:
        "A CM4 carrier on six HDI layers: two 100-pin module connectors, Gigabit Ethernet, a four-port USB hub, HDMI0, microSD, camera and display FFCs, GPIO, RTC and a 12 V to 5 V/3.3 V power chain.",
      note: "This is the prompt file published with the board in the Synth repository, word for word. A different run will not give an identical board.",
    },
    model: "Not recorded in the board's README",
    keyParts: ["USB2514B", "PCF85063ATL"],
    tools: [
      { name: "Synth sim", use: "resistor-network simulations of the UVLO and feedback dividers (5 pass, 0 fail)" },
      { name: "Command line", use: "kicad-cli for the manufacturing package, DRC and ERC. These did not go through MCP." },
    ],
    parts: [
      { ref: "J_CM4A, J_CM4B", name: "Hirose DF40C-100DS-0.4V(51)", role: "The two 100-pin receptacles the CM4 module sits on" },
      { ref: "J_ETH", name: "UDE RB1-125B8G1A", role: "Gigabit Ethernet jack" },
      { ref: "J_USB1, J_USB2", name: "Same Sky UJ2-ADH-3-TH", role: "Two stacked USB-A receptacles for the four-port hub" },
      { ref: "J_SD", name: "Molex 47219-2001", role: "microSD socket" },
      { ref: "U12", name: "NXP PCF85063ATL", role: "17 mA RTC with coin-cell backup" },
      { ref: "U1", name: "TI LMR33640", role: "5 V / 3 A buck from the protected 12 V input" },
      { ref: "J1", name: "JST B2B-XH-A", role: "12 V input through polyfuse, TVS and reverse-polarity P-FET" },
    ],
    source: { file: "cm4_carrier.synth" },
    schematicAlt:
      "Schematic of the carrier: the 12 V input and both bucks, the CM4 module, Ethernet, the USB hub, HDMI, microSD, camera and display connectors, the GPIO header and the RTC",
    schematicNote: "All sheets are tiled on one page; the full sheets are in the KiCad files.",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper layer with silkscreen: the CM4 connectors, Ethernet jack, USB-A receptacles and hub",
        note: "Top copper (F.Cu) with silkscreen.",
      },
      {
        id: "inner1",
        label: "Inner 1",
        file: "layer-inner1.svg",
        alt: "Inner copper layer 1 of the 6-layer board, plotted by KiCad",
        note: "Inner copper (In1.Cu).",
      },
      {
        id: "inner2",
        label: "Inner 2",
        file: "layer-inner2.svg",
        alt: "Inner copper layer 2 of the 6-layer board, plotted by KiCad",
        note: "Inner copper (In2.Cu).",
      },
      {
        id: "inner3",
        label: "Inner 3",
        file: "layer-inner3.svg",
        alt: "Inner copper layer 3 of the 6-layer board, plotted by KiCad",
        note: "Inner copper (In3.Cu).",
      },
      {
        id: "inner4",
        label: "Inner 4",
        file: "layer-inner4.svg",
        alt: "Inner copper layer 4 of the 6-layer board, plotted by KiCad",
        note: "Inner copper (In4.Cu).",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below, so it is mirrored.",
        note: "Bottom copper layer seen from below, so it is mirrored.",
      },
    ],
    assets: {
      glb: "cm4-carrier.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "cm4_carrier.synth", note: "The .synth file Synth compiles" },
      { label: "Placement layout", path: "cm4_carrier.placement.layout.toml", note: "Where each part sits on the board, in board millimetres" },
      { label: "KiCad PCB", path: "kicad/cm4_carrier.kicad_pcb", note: "Routed board" },
      { label: "KiCad schematic", path: "kicad/cm4_carrier.kicad_sch", note: "Generated sheet; the other sheets sit beside it in kicad/" },
      { label: "KiCad symbols", path: "kicad/cm4_carrier.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/cm4_carrier.kicad_pro", note: "Project settings" },
      { label: "Bill of materials", path: "fab/bom.csv", note: "Manufacturer, part number, distributor and order number per part" },
      { label: "Pick and place", path: "fab/cpl.csv", note: "Component positions for assembly" },
      { label: "Gerbers", path: "fab/gerbers.zip", note: "Gerbers and drill files" },
      { label: "3D model", path: "cm4-carrier.glb", note: "Binary glTF, as shown in the viewer" },
      { label: "3D model (STEP)", path: "models/cm4_carrier.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work" },
      { label: "Qualification write-up", path: "README.md", note: "What was checked, what was not, and what is open, from the Synth repository" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "din-io",
    title: "DIN-rail 24 V I/O module",
    tagline: "An STM32 module with eight 24 V inputs, four outputs, two 4–20 mA inputs and RS-485.",
    revision: "cdf0659",
    mainRevision: "cdf0659",
    reportBuildRevision: "cdf0659",
    whatItDoes:
      "A DIN-rail industrial I/O module: eight 24 V digital inputs, four high-side outputs, two 4–20 mA analog inputs and RS-485, run by an STM32G030. Built for a bench control panel; the inputs are not isolated.",
    summary:
      "A 90 x 36 mm DIN-rail module on four copper layers, double-sided: an STM32G030K8 reads eight 24 V digital inputs and two 4-20 mA inputs and drives four 24 V high-side outputs, with RS-485 (MAX3485), SWD/UART service and status LEDs. Power enters through a polyfuse, Schottky reverse-polarity diode and SMBJ30A TVS into an LMR38010 24 V to 5 V buck and an LP5907 3.3 V regulator; the board is not surge-tested. The digital and analog inputs are not isolated, the DFM run is not a pass, and nothing was fabricated or tested on hardware.",
    renderAlt:
      "Ray-traced 3D view of the DIN-rail I/O module",
    stats: [
      { label: "Overall size", value: "90.0 × 36.0 mm" },
      { label: "Layers", value: "4" },
      { label: "Nets routed", value: "76 of 76" },
      { label: "KiCad DRC", value: "0 errors, 4 warnings" },
    ],
    prompt: {
      summary:
        "A DIN-rail 24 V I/O module: STM32G030, eight digital inputs, four high-side outputs, two 4-20 mA inputs, RS-485, on a protected 24 V entry with 5 V and 3.3 V rails, double-sided on four layers.",
      note: "This is the prompt file published with the board in the Synth repository, word for word. A different run will not give an identical board.",
    },
    model: "Not recorded in the board's README",
    keyParts: ["STM32G030K8", "LMR38010"],
    tools: [
      { name: "Synth check", use: "the READY source and DRC gate for the delivered board" },
      { name: "Command line", use: "kicad-cli for DRC, ERC and the fab export; the fab export needed --allow-unverified-parts. These did not go through MCP." },
    ],
    parts: [
      { ref: "U3", name: "STM32G030K8", role: "Microcontroller running the I/O" },
      { ref: "U1", name: "TI LMR38010", role: "5 V buck from the protected 24 V entry" },
      { ref: "U2", name: "TI LP5907-3.3", role: "3.3 V regulator for the MCU" },
      { ref: "F1", name: "Bourns MF-MSMF110/33X", role: "Resettable fuse on the 24 V entry" },
      { ref: "D2", name: "TI SMBJ30A", role: "TVS clamp on the 24 V entry (not surge-tested)" },
      { ref: "D1", name: "Vishay SS36", role: "Reverse-polarity blocking diode" },
    ],
    source: { file: "din_io.synth" },
    schematicAlt:
      "Schematic of the module: the 24 V entry and regulators, the STM32G030, the digital input channels, the high-side outputs, the analog inputs and RS-485",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper layer with silkscreen: headers on the edges and the main devices",
        note: "Top copper (F.Cu) with silkscreen.",
      },
      {
        id: "inner1",
        label: "Inner 1",
        file: "layer-inner1.svg",
        alt: "Inner copper layer 1 of the 4-layer board, plotted by KiCad",
        note: "Inner copper (In1.Cu).",
      },
      {
        id: "inner2",
        label: "Inner 2",
        file: "layer-inner2.svg",
        alt: "Inner copper layer 2 of the 4-layer board, plotted by KiCad",
        note: "Inner copper (In2.Cu).",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below, so it is mirrored.",
        note: "Bottom copper layer seen from below, so it is mirrored; most parts are on the bottom.",
      },
    ],
    assets: {
      glb: "din-io.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "din_io.synth", note: "The .synth file Synth compiles" },
      { label: "Placement layout", path: "din_io.placement.layout.toml", note: "Where each part sits on the board, in board millimetres" },
      { label: "KiCad PCB", path: "kicad/din_io.kicad_pcb", note: "Routed board" },
      { label: "KiCad schematic", path: "kicad/din_io.kicad_sch", note: "Generated sheet" },
      { label: "KiCad symbols", path: "kicad/din_io.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/din_io.kicad_pro", note: "Project settings" },
      { label: "Bill of materials", path: "fab/bom.csv", note: "Manufacturer, part number, distributor and order number per part" },
      { label: "Pick and place", path: "fab/cpl.csv", note: "Component positions for assembly" },
      { label: "Gerbers", path: "fab/gerbers.zip", note: "Gerbers and drill files" },
      { label: "3D model", path: "din-io.glb", note: "Binary glTF, as shown in the viewer" },
      { label: "3D model (STEP)", path: "models/din_io.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work" },
      { label: "Qualification write-up", path: "README.md", note: "What was checked, what was not, and what is open, from the Synth repository" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
  {
    slug: "estop-negative",
    title: "Dual-MCU safety monitor (claim fixture)",
    tagline: "Two STM32G030s cross-checking each other and driving two relays in series.",
    revision: "cdf0659",
    mainRevision: "cdf0659",
    reportBuildRevision: "cdf0659",
    whatItDoes:
      "A bench fixture that tests Synth's claim gate: two STM32G030 processors cross-check each other and drive two relays whose contacts sit in series, so either processor can drop the output. It exists to prove that an unsupported SIL claim is rejected — not as a safety product.",
    summary:
      "A 60 x 40 mm two-layer bench monitor. Two STM32G030K8 processors cross-check each other, one acting as watchdog, and each drives an Omron G5V-1 relay through an MMBT3904 transistor with an SS36 flyback diode; the two relay contacts are wired in series between the input and SAFE_OUT, with feedback lines back to the opposite processor. A 3.3 V header powers the board. This is the baseline of a claim test: Synth's gate rejects an unsupported SIL claim on this design, the experimental variant is recorded as untrusted, and the programming pins carry bench-fixture waivers because there is no onboard programming header. Nothing was fabricated, powered or safety-tested, and no safety function is claimed for this board.",
    renderAlt:
      "Ray-traced 3D view of the dual-MCU safety monitor fixture",
    stats: [
      { label: "Overall size", value: "60.0 × 40.0 mm" },
      { label: "Layers", value: "2" },
      { label: "Nets routed", value: "18 of 18" },
      { label: "KiCad DRC", value: "0 errors, 0 warnings" },
    ],
    prompt: {
      summary:
        "A dual-MCU monitor fixture: two STM32G030s cross-checking each other, each driving a series relay with feedback, on two layers — built to test that Synth rejects an unsupported safety claim.",
      note: "This is the prompt file published with the board in the Synth repository, word for word. A different run will not give an identical board.",
    },
    model: "Not recorded in the board's README",
    keyParts: ["STM32G030", "G5V-1"],
    tools: [
      { name: "Synth check", use: "READY for the baseline; the claim gate rejects the unsupported SIL claim (E-SYNTH-CLAIM-001)" },
      { name: "Command line", use: "kicad-cli for DRC and ERC on the baseline export. These did not go through MCP." },
    ],
    parts: [
      { ref: "U1, U2", name: "STM32G030K8", role: "Two processors cross-checking each other; U2 acts as watchdog" },
      { ref: "K1, K2", name: "Omron G5V-1", role: "Signal relays whose contacts sit in series on SAFE_OUT" },
      { ref: "Q1, Q2", name: "MMBT3904", role: "Transistor coil drivers for the relays" },
      { ref: "D1, D2", name: "Vishay SS36", role: "Flyback diodes across the relay coils" },
      { ref: "J1", name: "2-pin header", role: "3.3 V input" },
      { ref: "J2", name: "2-pin header", role: "SAFE_OUT through the series relay contacts" },
    ],
    source: { file: "estop_baseline.synth" },
    schematicAlt:
      "Schematic of the fixture: two STM32G030 processors with cross-check and watchdog links, each driving a relay through a transistor, contacts in series to SAFE_OUT with feedback to the opposite processor",
    layers: [
      {
        id: "top",
        label: "Top",
        file: "layer-top.svg",
        alt: "Top copper layer with silkscreen: the two processors, relays and headers",
        note: "Top copper (F.Cu) with silkscreen.",
      },
      {
        id: "bottom",
        label: "Bottom",
        file: "layer-bottom.svg",
        alt: "Bottom copper layer seen from below, so it is mirrored.",
        note: "Bottom copper layer seen from below, so it is mirrored.",
      },
    ],
    assets: {
      glb: "estop-negative.glb",
      render: "render-3d.png",
      schematic: "schematic.svg",
    },
    files: [
      { label: "Design source", path: "estop_baseline.synth", note: "The .synth file Synth compiles" },
      { label: "Placement layout", path: "estop_baseline.placement.layout.toml", note: "Where each part sits on the board, in board millimetres" },
      { label: "KiCad PCB", path: "kicad/estop_baseline.kicad_pcb", note: "Routed board" },
      { label: "KiCad schematic", path: "kicad/estop_baseline.kicad_sch", note: "Generated sheet" },
      { label: "KiCad symbols", path: "kicad/estop_baseline.kicad_sym", note: "Generated symbol library" },
      { label: "KiCad project", path: "kicad/estop_baseline.kicad_pro", note: "Project settings" },
      { label: "Bill of materials", path: "fab/bom.csv", note: "Manufacturer, part number, distributor and order number per part" },
      { label: "Pick and place", path: "fab/cpl.csv", note: "Component positions for assembly" },
      { label: "Gerbers", path: "fab/gerbers.zip", note: "Gerbers and drill files" },
      { label: "3D model", path: "estop-negative.glb", note: "Binary glTF, as shown in the viewer" },
      { label: "3D model (STEP)", path: "models/estop_baseline.step", note: "The board and component models as a STEP assembly, for CAD and enclosure work" },
      { label: "Qualification write-up", path: "README.md", note: "What was checked, what was not, and what is open, from the Synth repository" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "The prompt file from the Synth repository" },
    ],
  },
];

// Render the same view at higher resolution for the social previews and the zoomable fallback.
export function boardPhoto(board: Board) {
  const base = import.meta.env?.BASE_URL ?? "/";
  return `${base}images/renders/${board.slug}-detail.webp`;
}

export function topView(board: Board) {
  const base = import.meta.env?.BASE_URL ?? "/";
  return `${base}images/renders/${board.slug}-top.webp`;
}
