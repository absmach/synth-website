# Prompt: iCE40 SDR SDRAM node

A self-contained prompt for an AI agent that can use the Synth MCP server. It builds the board shown on this page. Synth's own documentation covers the exact command options and the `.synth` syntax.

This is a cleaned version of the brief for the agent: same board, with the local setup removed. It was written from the finished board, so it describes the published board. It is not the text the agent ran, and a different run will not produce an identical board.

## You need

- Synth, with its part registry and its MCP server.
- KiCad 10 (`kicad-cli`) and the routing engine that Synth's export uses.
- An AI model that can use Synth through its MCP server and read manufacturer datasheets from the web.

## The prompt

Using the Synth MCP server, design a six-layer iCE40 SDR SDRAM memory node for JLCPCB on the JLC06161H-3313 stackup, about 70 x 61 mm, with 50 ohm outer traces.

- Power: a 5 V USB-C sink receptacle with 5.1 k CC pull-downs and TPD1E10B06 ESD diodes on CC1 and CC2, through a 1.1 A resettable fuse, a PTVS6V0S1UR TVS diode and a 1 ohm surge resistor.
- Regulators: 3.3 V with an AP7361C-33E and the 1.2 V core with a TLV70012. Filter the PLL supply with a ferrite bead.
- Logic: an iCE40HX4K-TQ144 FPGA with a 25 MHz oscillator on a global buffer input, and an IS42S16400J SDR SDRAM with 22 ohm series resistors. Declare net classes, length-match groups and skew budgets.
- Configuration: a W25Q128JVSIQ SPI boot flash and a 1x6 programming header on the bottom edge.
- Extras: status LEDs, a row of test points on the bottom side along the bottom edge, and two M2.5 mounting holes in opposite corners.
- Schematic: group it by function and keep the design notes explicit.

Every claim you make about the board must be true and measured. This is single data rate memory: do not claim DDR, and do not claim interface timing, because no controller or bitstream has run on the board.
