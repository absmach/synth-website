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
const BGA_REVISION = "33ccd77";
const BGA_MAIN_REVISION = "c7a5c0c";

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
    slug: "ice40-bga-node",
    title: "iCE40HX4K BGA node with USB-C power",
    tagline: "A 0.8 mm BGA FPGA, escaped under the pads on six layers.",
    status: "Engineering draft. Not fabricated. Not tested on hardware. Reviewed by Rodney Osodo, who approved the merged change on GitHub. Class C qualification was not achieved: the review was the author's self-review plus his approvals, with no independent expert sign-off on the interface claims.",
    qualification: {
      text: "This is an engineering draft and a showcase artifact. It is not a completed Class-C qualification result: the board was self-reviewed and approved by one reviewer, no independent expert has signed off on the interface claims, and the independent PCB review is still open. The status page, the KiCad reports and the file hashes are linked below. No Synth release-gate record is published for this board.",
      evidence: [
        { label: "Qualification status and open items", path: "QUALIFICATION.md" },
        { label: "KiCad design-rule check", path: "reports/ice40_bga_node.kicad-drc.json" },
        { label: "KiCad schematic ERC", path: "reports/ice40_bga_node.kicad-erc.json" },
        { label: "SHA-256 of every published file", path: "SHA256SUMS" },
      ],
    },
    revision: BGA_REVISION,
    mainRevision: BGA_MAIN_REVISION,
    reportBuildRevision: BGA_MAIN_REVISION,
    reviewedBy: "Rodney Osodo",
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
      { label: "KiCad DRC", value: "0 errors, 2 warnings" },
    ],
    prompt: {
      summary:
        "A six-layer iCE40HX4K BGA node with a power-only USB-C input, an SPI boot flash and a programming header, where every claim must be true and measured.",
      note: "The prompt below is a cleaned, self-contained version of the brief, written from the finished board, with our local setup removed. It is not the exact text the agent was given, and it describes the published board (the merged absmach/synth#442). A different run will not give an identical board.",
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
    checks: [
      { label: "Routing", value: "31 nets connected; 371 track segments; 83 vias (18 at 0.35/0.2 mm, 16 at 0.46/0.2 mm, 49 at 0.6/0.3 mm); 980.2 mm of track. Measured on the board file by the board's author. No routing record is published for this board." },
      { label: "KiCad design-rule check", value: "0 errors, 0 unconnected items, 2 warnings (1 silk_overlap, 1 silk_over_copper), from `kicad-cli pcb drc --severity-all --refill-zones` with KiCad 10.0.8 and the project's rules file. Run again for this page. Report: reports/ice40_bga_node.kicad-drc.json" },
      { label: "Rules file", value: "The DRC is clean only with kicad/ice40_bga_node.kicad_dru beside the board. It lowers the 0.46 mm via diameter and 0.13 mm annular ring floors to 0.35 mm and 0.075 mm for vias inside the courtyard of U1 only. Without it, the 18 via-in-pad vias give via_diameter and annular_width errors." },
      { label: "Schematic ERC", value: "0 errors, 13 warnings (8 lib_symbol_issues, 5 lib_symbol_mismatch), run with KiCad 10.0.8 and its libraries installed. Report: reports/ice40_bga_node.kicad-erc.json" },
      { label: "Release gate", value: "No Synth release-gate record is published for this board, so this page makes no release_ready or fabrication_ready claim. It is not a manufacturing sign-off: nothing was fabricated or tested." },
      { label: "Fabrication note", value: "The 18 vias under U1 are filled and capped via-in-pad vias, declared by `requires via_in_pad` on the jlc-advanced tier. A dog-bone escape does not fit: an export without via-in-pad stopped at the plane stage. No fab has confirmed the via-in-pad process for this board." },
      { label: "Stackup", value: "Six copper layers on the jlc-advanced tier. Measured on the board file: GND zones on F.Cu and B.Cu, and +3V3 zones on all four inner layers. The comment in the source calls In1 and In4 ground; the delivered board does not match that comment. The 1.2 V core and the PLL supply are routed." },
      { label: "Fab package", value: "fab/gerbers.zip, fab/bom.csv and fab/cpl.csv are the committed package. The BOM has 63 lines: 56 parts with manufacturer, MPN and order number, and 7 board features with no part identity. J2 and J3 are hand-fit through-hole parts." },
      { label: "3.3 V budget", value: "226 mA total, from datasheet maxima added together; no operating state reaches all of them at once. U3 dissipates 0.38 W, a 35 °C rise: junction 60 °C at 25 °C ambient and 105 °C at 70 °C ambient, using 90 °C/W. Calculated, not measured." },
      { label: "Published files", value: `Source, layout, KiCad project, fab package and 3D model files are byte-identical to absmach/synth#442 as merged, commit ${BGA_REVISION} (qualification/class-c/ice40-bga-node/). The 3D model (GLB), copper-layer SVGs, schematic SVG and render are made from that board by KiCad 10.0.8 with the ground pours refilled. The board STEP model is the committed one.` },
      { label: "Synth build", value: `The board's README records a plain Synth main build at ${BGA_MAIN_REVISION}. No routing or release report from that build is published.` },
    ],
    limits: [
      "Class C qualification was not achieved. The board was reviewed by its author and approved by Rodney Osodo; no independent expert signed off on the interface claims, and the independent PCB review required by absmach/synth#40 is still open.",
      "The board has no USB data path and no firmware. J1 is a power-only USB-C input.",
      "The return-path rule is applied by Synth's export gate, but no per-via return-path check is recorded.",
      "No attach test on a 3 A charger was run with the CC diodes D8 and D9 fitted.",
      "The board is a bench programming node. No IEC 61000-4-2 level is claimed, and J3 carries FPGA I/O through 100 Ω resistors with no protection device.",
      "The 3.3 V budget is calculated from datasheet figures. No temperature was measured. Synth's thermal warning W-SYNTH-THERMAL-001 comes from the registry part's 1200 mW package rating at 90 °C/W, not from this board's load.",
      "No JLCDFM or BOM-matching run is recorded. Synth's own DFM check flags a same-net gap of 0.078 mm between U1.A1 and a via, and three vias with a trace 0.236 to 0.242 mm from the hole. None has been run through JLCDFM.",
      "The J2 programming header has no 3.3 V pin. A programmer that senses target voltage needs a tap on TP2, on the 3.3 V rail. Pin names are from the FPGA's side: pin 3 is the flash output and pin 4 is the flash input.",
      "Sourcing is not firm. The LCSC page for U1 does not show clear stock (DigiKey 220-2147-ND is the alternative), stock figures changed between page reads, and the D2 Lite-On datasheet was not fetched.",
      "3D models are package models, not vendor files for these exact parts: U1 uses KiCad's 9.00 × 9.00 × 1.11 mm BGA body, X1 uses SiTime's 5032 4-pin STEP rather than the SiT8008AI variant, and J1 uses the SnapEDA STEP, whose terms were not read. Mounting holes have no body.",
      "The published 3D model, SVGs and render were regenerated for this page with KiCad 10.0.8; the layer SVGs show copper and the board outline, without silkscreen.",
      "The routing engine's own via counts (30 claimed, 33 in pad) count only the vias its routing and fanout steps placed; the delivered board has 83 vias.",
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
      { label: "Design-rule check", path: "reports/ice40_bga_node.kicad-drc.json", note: "KiCad 10.0.8 DRC report for the board" },
      { label: "Schematic ERC", path: "reports/ice40_bga_node.kicad-erc.json", note: "KiCad 10.0.8 ERC report for the schematic" },
      { label: "Qualification status", path: "QUALIFICATION.md", note: "What was checked, what was not, and the review state" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "A cleaned version you can run yourself" },
    ],
  },
];
