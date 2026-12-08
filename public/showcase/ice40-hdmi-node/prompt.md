# Prompt: iCE40 HDMI (DVI-style TMDS) node

A self-contained prompt for an AI agent that can read and write files and run shell commands. It builds the board shown on this page with Synth. The board, its parts and the design decisions are in the prompt. Synth's own documentation covers the exact command options and the `.synth` syntax.

This is a cleaned version of the brief the board came from, written after the board was finished. It is not the text the agent was given, and a different run will not produce an identical board.

## You need

- Synth (the `synth` command, which compiles a `.synth` file to a KiCad project), with its part registry.
- KiCad 10 (`kicad-cli`) and a Synth-supported router.
- An AI model that can use Synth through its command line or its MCP server, and read manufacturer datasheets from the web.

## The prompt

Using the Synth MCP server, design a six-layer iCE40 HDMI node for JLCPCB advanced fabrication, with via-in-pad and a declared stackup, about 52 x 50 mm, every part except the test points on the top side.

Power it from 5 V on a 2-pin terminal through a 1.1 A resettable fuse, a TVS diode and a P-MOSFET reverse-polarity stage. Regulate 3.3 V with an AP7361C and the 1.2 V core with a TLV70012, and filter the PLL supplies with ferrite beads.

Use an iCE40HX4K-TQ144 FPGA with a 25 MHz oscillator and a W25Q128JVSIQ SPI boot flash.

Drive an HDMI Type-A receptacle with four DVI-style TMDS pairs through 270 ohm series resistors, each declared at 100 ohm differential with a 25 mm skew budget. Add ESD arrays, a fused +5 V pin, level-shifted DDC, an HPD divider, four status LEDs, 20 test points on the bottom and two mounting holes.

Group the schematic by function and keep the design notes explicit.

Report what you measured on the delivered board, and list what is not verified. Do not call the interface HDMI-compliant: it is DVI-style, and the pairs are routed as independent nets.
