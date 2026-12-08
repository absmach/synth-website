# Prompt: iCE40HX4K BGA node with a USB-C power input

A self-contained prompt for an AI agent that can read and write files and run shell commands. It builds the board shown on this page with Synth. The board, its parts and the design decisions are in the prompt. Synth's own documentation covers the exact command options and the `.synth` syntax.

This is a cleaned version of the brief for the published board, with our local setup removed. It is not the exact text we ran, and a different run will not produce an identical board.

## You need

- Synth (the `synth` command, which compiles a `.synth` file to a KiCad project), with its part registry. An MCP-capable agent can drive it through `synth mcp`.
- KiCad 10 (`kicad-cli`) and the routing engines Synth's export uses.
- An AI model that can use Synth through its command line or its MCP server, and read manufacturer datasheets from the web.

## The prompt

Design a six-layer iCE40HX4K BGA node for JLCPCB, about 60 x 44 mm, with Synth. The board will be published, so every claim you make must be true and measured. Do not call the board clean, proven or manufacturable.

Rules: edit only the `.synth` source and its placement layout file, never the generated KiCad files. The placement layout is in board millimetres and the schematic layout is in sheet millimetres; never mix them. If a part is missing from the registry, author it from its datasheet; never guess pin numbers.

### The board

- FPGA: a Lattice iCE40HX4K in a 121-ball, 0.8 mm pitch BGA, escaped under the pads with via-in-pad, with a decoupling capacitor on every supply ball.
- Power in: a power-only USB-C input with 5.1 kohm CC pull-downs and TVS diodes on CC1 and CC2, through a 0.5 A resettable fuse and a 6.0 V standoff TVS diode.
- Regulation: 3.3 V from an AMS1117-3.3, the 1.2 V core from a TLV70012, and a ferrite bead filtering the PLL supply.
- Clock: a 25 MHz oscillator on GBIN1.
- Configuration: a W25Q128JVSIQ SPI boot flash with a 6-pin programming header.
- I/O: a 12-pin header carrying four FPGA I/O through 100 ohm series resistors.
- Also: four status LEDs, test points on the bottom side for the rails and configuration signals, and two M2.5 mounting holes in opposite corners.
- Group the schematic by function and keep the design notes explicit.

### Checks

- `synth validate` must pass with no error. List any warning and its reason.
- Export with Synth, then run `kicad-cli pcb drc --severity-all --refill-zones` and `kicad-cli sch erc --severity-all` on the delivered board.
- Check that every net is connected and that the BGA escape vias are in the ball pads.

### What to write down

Report the measured size, layer count, net count, segment and via count, and the DRC and ERC results. List what is not verified: no independent PCB review, no per-via return-path check, no thermal measurement, no DFM run, no CC attach test, no IEC 61000-4-2 claim, and no fabrication. Do not present Synth's release gate as a manufacturing sign-off.
