# A 121-ball FPGA. Six layers. Every net routed.

Some chips are difficult to work with before you even get to the circuit design. This board is built around a Lattice iCE40HX4K FPGA in a 121-ball BGA package, with just 0.8 mm between the ball centres. Getting signals out from underneath a package like that takes careful planning and multiple layers of routing.

Synth produced a six-layer board with all 31 nets connected, including the connections beneath the FPGA.

## Getting out from under the chip

The central challenge was routing the FPGA's connections without running out of space.

The design uses 18 filled and capped vias directly beneath the BGA pads to bring signals and power onto other copper layers. Each FPGA supply ball also has its own 100 nF decoupling capacitor. The result is a compact layout that gives the FPGA the connections it needs while making room for the rest of the circuit.

The board is powered through USB-C, but this is a power input only. It does not carry USB data. The input includes a resettable fuse and protection against voltage spikes, while two regulators provide the FPGA's 3.3 V and 1.2 V supplies. A ferrite bead filters the supply to the FPGA's PLL.

A 25 MHz oscillator provides the clock, and a 128 Mbit SPI flash stores the FPGA configuration. There's a six-pin header for an external programmer to write the flash, a 12-pin header exposing four FPGA I/O connections, and four LEDs for power and status.

It's intended as a bench board for learning about BGA routing and working with the FPGA through an external programmer. It doesn't come with firmware, and it isn't a USB data device.

## From a brief to a KiCad project

The design began with a plain-language brief describing the FPGA, power input, flash memory and programming connections.

Synth turned that brief into a 250-line design source, then compiled and routed it into a KiCad project. The published files include the schematic, routed PCB, six copper layers, 3D models, bill of materials, pick-and-place data and Gerber files.

You can open the project in KiCad, inspect how the BGA is routed, and follow the connections through the schematic and board.

## What the checks show

The board measures 59.9 × 43.5 mm and uses six copper layers. All 31 nets are connected. The layout contains 371 track segments and 83 vias.

KiCad's design-rule check reports **zero errors and zero unconnected items**, with two warnings relating to silkscreen placement. The check uses a project-specific rules file that permits smaller vias and annular rings inside the FPGA's courtyard, where the BGA escape requires them.

The schematic check reports zero errors and 13 warnings relating to symbol-library issues and mismatches.

These are useful design checks, but they are not proof that the board will work when manufactured. The 18 vias beneath the FPGA require a filled-and-capped via-in-pad manufacturing process, and no fabricator has confirmed that process for this board. No manufacturing DFM or BOM-matching run is recorded, and the board has not been fabricated or tested.

The power budget and regulator temperature estimates are calculations from component datasheets, not measurements from a working board. The design also has no independent expert sign-off on its interface claims.

## Inspect the design yourself

The source, schematic, PCB layout, fabrication files, BOM, 3D models and design-check reports are available to explore. You can see how Synth approached a fine-pitch BGA layout, inspect the routing across all six layers, and use the project as a starting point for your own FPGA board.

**A challenging package, a complete routed layout, and the engineering details left open for inspection.**
