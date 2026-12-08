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
    slug: "multirail-compute-node",
    title: "Multi-rail compute node with USB-C and a 5 to 12 V input",
    tagline: "An STM32 with USB-C, SPI flash and four sequenced rails on four layers.",
    status: "Engineering draft. Not fabricated. Not tested on hardware. Not a case-4 pass. Reviewed by Rodney Osodo (approved the merged pull request); the independent PCB expert sign-off is still open.",
    qualification: {
      text: "This is an engineering draft and a showcase artifact. It is not a completed Class-C qualification result and not a case-4 pass: the JLCPCB DFM and BOM-matching run was not done, the fuse F1 is a consigned part, and the independent PCB expert sign-off is still open. The status page, the KiCad reports and the file hashes are linked below.",
      evidence: [
        { label: "Status and open items", path: "QUALIFICATION.md" },
        { label: "KiCad design-rule check", path: "reports/multirail_compute_node.drc.json" },
        { label: "KiCad schematic ERC", path: "reports/multirail_compute_node.erc.json" },
        { label: "SHA-256 of every published file", path: "SHA256SUMS" },
      ],
    },
    revision: "f411365",
    mainRevision: "26331a6e",
    reportBuildRevision: "26331a6e",
    reviewedBy: "Rodney Osodo",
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
      { label: "KiCad DRC", value: "0 errors, 7 warnings" },
    ],
    prompt: {
      summary:
        "A four-layer multi-rail compute node for JLCPCB with USB-C and 5 to 12 V inputs, a 3.6 V buck, 3.3 V, 1.8 V and 1.2 V LDOs behind a load switch, an STM32F103C8 and SPI flash, where every claim must be true and measured.",
      note: "The board came from an agent session that drove Synth's MCP server; its original brief is one paragraph. The prompt below is a cleaned, self-contained version of that brief with the board's decisions added from its README, so you can run it yourself. It is not the exact text that was run, and it describes the published board (the merged absmach/synth#450). A different run will not give an identical board.",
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
    checks: [
      { label: "Routing", value: "44 nets, all routed; 520 track segments, 137 vias (135 of 0.46/0.2 mm and 2 of 0.6/0.3 mm), 1201.4 mm of track. GND is poured on all four layers. From the board's README." },
      { label: "KiCad design-rule check", value: "0 errors, 7 warnings (3 lib_footprint_mismatch, 4 silk_over_copper), 0 unconnected items, from `kicad-cli pcb drc --severity-all --refill-zones` (KiCad 10.0.8), rerun on the published board for this page. Report: reports/multirail_compute_node.drc.json" },
      { label: "Schematic ERC", value: "0 errors, 2 warnings (2 lib_symbol_mismatch, for TPD4E05U06DQA and AP2112K-1.8), KiCad 10.0.8, rerun on the published schematic. Report: reports/multirail_compute_node.erc.json" },
      { label: "Release gate", value: "Not published. The board package has no Synth release record, so this page makes no release-gate or fabrication_ready claim, and it is not a manufacturing sign-off." },
      { label: "Fabrication note", value: "The exposed pad of U1 needs resin-filled, capped vias (`manufacturer \"jlc-filled-via\"`, via in pad). Not confirmed with JLCPCB. F1 has no LCSC listing and is consigned. A stocked option, Littelfuse 1812L110/33MR, is not in the registry." },
      { label: "DFM", value: "The JLCPCB DFM and BOM-matching run was not done. Synth's own DFM check lists 13 through-hole-to-SMD, 20 silk-to-hole, 13 silk-to-pad, 15 solder-mask-opening and 2 pad-to-pad dangers." },
      { label: "Thermal", value: "Calculated, not measured. U1 junction temperature: 66 C at 50 C ambient and 97 C at 85 C with an assumed 85 % efficiency and the datasheet 42.9 C/W. U3 (AP2112K) and U4 (TLV70012) reach 125 C above 0.23 A and 0.118 A at 50 C ambient. From the board's README." },
      { label: "Synth validate", value: "0 errors, 40 warnings; 17 are schematic-layout findings that concern the drawing of the generated schematic, not the netlist or the board." },
      { label: "Published files", value: "The source, placement layout, KiCad project, fab files and STEP model are byte-identical to absmach/synth#450 as merged, commit f411365 (qualification/class-c/multirail-compute-node/). The 3D model (GLB), copper-layer SVGs, schematic SVG, render and the two KiCad reports were made from that board with KiCad 10.0.8." },
      { label: "Synth build", value: "The board was exported with Synth main 26331a6e (cargo build --release for x86_64 musl), per the board's README, with KiCadRoutingTools v0.24.2 and a hand-written placement sidecar that pins every part. This page does not republish a routing record." },
    ],
    limits: [
      "Not a case-4 pass. The board's own README says so, and its items under \"Not verified by Synth\" are open.",
      "No JLCPCB DFM or BOM-matching run is recorded, so the package is not claimed manufacturable. F1 is consigned. Stock is not firm: L1 is at risk and J4 has no LCSC listing.",
      "The independent PCB expert sign-off required by issue 40 is open. The only review recorded is Rodney Osodo's approval of the merged pull request.",
      "20 component courtyards are closer than 3 mm to the board outline (J1 is 0.05 mm). A 3 mm margin on every side needs a larger board.",
      "The 0.46/0.2 mm vias leave a 0.13 mm annular ring, which is the jlc-filled-via floor and below a 0.20 mm target.",
      "USB only: at 4.75 V VBUS the LP5907 has 61 mV of margin nominal and -30 mV at the low end, so the 3.3 V rail can drop out at the full 250 mA. Treat 250 mA on J4 as not guaranteed.",
      "The 1.8 V and 1.2 V rails exceed 125 C at their rated current, and they carry no load on the board.",
      "The U1 junction temperature comes from an assumed 80 to 85 % efficiency; the efficiency curve at 3.611 V was not read.",
      "VBUS inrush: about 30 uF is charged at attach, above the 10 uF of USB 2.0. No soft-start switch is fitted.",
      "The USB pair is full speed only: D+ 39.7 mm and D- 35.5 mm, not length-matched, no diff_pair declared. 44 layer changes have no return via within 0.8 mm (advisories).",
      "The 12 thermal vias under U1 are placement-sidecar entries, because Synth has no thermal-via statement. Their effect was not measured.",
      "U4 sits 20 mm from U3, so the near hint is not met. C12 and C14 are 4.69 mm and 3.34 mm from U5, above their 1.48 mm floor.",
      "Courtyard fill is 50.9 % on the top, above the Class C target of 30 %; Synth's own fill metric was not re-run.",
      "The registry part tps22918_sot23_6 has no KiCad symbol, so the exporter draws it from its pin map. Reference labels are hidden on the silkscreen except U1 to U7, J1 to J4, SW1 and Y1.",
      "The model-path rewrite, label hiding and image rendering that produced the board package were a local script, not Synth. The USB-C 3D model was edited so it sits flush on the board edge.",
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
      { label: "Design-rule check", path: "reports/multirail_compute_node.drc.json", note: "KiCad 10.0.8 DRC report for the routed board" },
      { label: "Schematic ERC", path: "reports/multirail_compute_node.erc.json", note: "KiCad 10.0.8 ERC report for the generated schematic" },
      { label: "Status and open items", path: "QUALIFICATION.md", note: "What was checked, what was not, and what is open" },
      { label: "File hashes", path: "SHA256SUMS", note: "SHA-256 of every file in this folder except the zip" },
      { label: "Prompt", path: "prompt.md", note: "A cleaned version you can run yourself" },
    ],
  },
];
