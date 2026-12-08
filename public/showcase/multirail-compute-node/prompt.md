# Prompt: multi-rail compute node with USB-C and a 5 to 12 V input

A self-contained prompt for an AI agent that can read and write files and run shell commands. It builds the board shown on this page with Synth. The board, its parts and the design decisions are in the prompt. Synth's own documentation covers the exact command options and the `.synth` syntax.

This is a cleaned version of the brief the board was written from: same board, with our local setup removed. It is not the exact text that was run, and a different run will not produce an identical board.

## You need

- Synth (the `synth` command, which compiles a `.synth` file to a KiCad project), with its part registry and its MCP server.
- KiCad 10 (`kicad-cli`) and a router that Synth can drive, such as KiCadRoutingTools.
- An AI model that can use Synth through its MCP server or its command line, and read manufacturer datasheets from the web.

## The prompt

You are designing a four-layer multi-rail compute node for JLCPCB with Synth, which compiles a `.synth` source file into a deterministic KiCad project. The board will be published, so every claim you make must be true and measured. Do not call the board clean, proven or manufacturable.

Rules: edit only the `.synth` source and its placement layout file, never the generated KiCad files. If a part is missing from the registry, author it from its datasheet; never guess pin numbers.

### The board

The board is about 47 x 47 mm with four copper layers. Every part except the test points is on the top side.

Inputs: accept 5 V to 12 V DC on a 2-pin header, or USB-C VBUS. Protect each input with a resettable fuse and a TVS diode, and block reverse polarity with a Schottky diode. The USB-C receptacle is 5 V only; D+ and D- go to the microcontroller, with ESD protection on D+ and D- and on both CC lines, and 5.1 k pull-downs on CC1 and CC2.

Rails:

- 3.6 V from a Texas Instruments LMR33640 buck converter (4 A).
- 3.3 V from a TI LP5907 LDO.
- A TI TPS22918 load switch that sequences the next two rails: first 3.3 V, then the switch passes 3.6 V to an AP2112K 1.8 V LDO, then the 1.8 V rail enables a TLV70012 1.2 V LDO.

Compute: an STM32F103C8 with an 8 MHz crystal, USB data, a W25Q128 SPI flash, an SWD header and a reset button.

Other parts: status LEDs, an expansion header, rail test points on the bottom side, two M2.5 mounting holes in opposite corners, and a keepout around the buck. Group the schematic by function and keep the design notes explicit.

Placement: pin every part in the sidecar. Put each decoupling capacitor as close to its IC as the courtyards allow. The buck exposed pad needs thermal vias; Synth has no thermal-via statement, so add them as sidecar `[[vias]]` entries.

### Checks

- `synth validate` must pass with no error. Warnings are acceptable only if you list them and their reason.
- Export with `--gerbers --drill --step --pnp`, then run `kicad-cli pcb drc --severity-all --refill-zones` and `kicad-cli sch erc --severity-all` on the delivered files.
- Measure the pad-to-pad distance of each decoupling capacitor to its IC pin, and the length of the USB pair.

### What to write down

Report the measured size, layer count, net count, segment and via count, and the DRC and ERC results. List what is not verified: no JLCPCB DFM or BOM-matching run; no independent PCB expert sign-off; no thermal measurement; no hardware test; no fabrication. Say which parts the fab cannot supply from stock. Do not present Synth's release gate as a manufacturing sign-off.
