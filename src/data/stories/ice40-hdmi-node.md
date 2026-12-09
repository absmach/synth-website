# An FPGA video interface. Six PCB layers.

Getting video signals from an FPGA to a connector is about more than connecting the right pins. The signals need to travel in a controlled way, and the board has to make room for the circuitry around them.

This design takes on that challenge with a Lattice iCE40HX4K FPGA and an HDMI Type-A connector. The board routes four video pairs across six layers, alongside its power supplies, configuration memory and supporting circuitry.

## From FPGA pins to a video connector

At the centre of the board is an iCE40HX4K FPGA in a 144-pin package. It generates three data channels and a clock channel, which travel to the HDMI connector through eight 270-ohm resistors.

There is an important distinction here: this is a DVI-style video interface using the FPGA's ordinary 3.3 V logic outputs and series resistors. The iCE40 does not generate native TMDS electrical levels, so this should not be treated as an HDMI-compliant implementation.

The connector also has the supporting signals needed around the video connection: level-shifted DDC lines for display communication, a hot-plug-detect circuit, and a protected 5 V supply pin. ESD protection arrays sit on the video and control lines.

## The rest of the board

The video interface is only part of the design.

A 5 V input passes through a resettable fuse, a transient-voltage suppressor and a reverse-polarity protection stage. An AP7361C regulator supplies 3.3 V, while a TLV70012 generates the FPGA's 1.2 V core supply. Ferrite beads separate the FPGA's PLL supply rails.

A 128 Mbit SPI flash stores the FPGA configuration, and a 25 MHz oscillator provides its clock. Four status LEDs and twenty test points make important signals and power rails accessible for inspection and debugging.

The result is a compact 52 × 50 mm board with six copper layers.

## What the routing checks tell us

Synth compiled the 314-line design description into a KiCad project and routed all 49 nets. The recorded routing result reports 780 track segments and 164 vias.

The KiCad design-rule check run for this showcase reports zero errors and five warnings, all related to silkscreen placement. The schematic electrical-rule check reports zero errors, alongside warnings that are documented in the project.

The design also declares a 25 mm maximum skew within each video pair. The measured results are:

- Data channel 0: 1.90 mm
- Data channel 1: 14.51 mm
- Data channel 2: 7.39 mm
- Clock: 4.24 mm

All four pairs meet that declared skew budget.

But that is only one part of the story. The two traces in each pair are not routed as coupled differential pairs, and their spacing does not meet the declared 0.15 mm target. The differential impedance is not established either: the project's 96.7-ohm figure is an analytical estimate for an outer-layer microstrip, not a measurement or validation of the actual routed paths.

Those limitations matter for a video interface. A completed route and a clean DRC report do not establish signal integrity.

## An engineering draft, ready for further work

The published project includes the Synth source, placement layout, KiCad schematic and PCB, bill of materials, Gerbers, pick-and-place data, 3D models and verification reports. You can open the files, inspect the routing and continue developing the design in your own tools.

There are also important open items. The board has not received the independent PCB review required for Class C qualification. No JLCPCB DFM or BOM-matching run is recorded, and Synth's own DFM checks flag seven pad-to-pad dangers, mask slivers and connector shield pads below the stated minimum. The design also requires via-in-pad; an export without it leaves a 3.3 V connection open at the FPGA.

The board has not been fabricated, powered or tested on hardware.

That makes this a useful example of what Synth can produce: a multi-layer FPGA design with a video connector, power circuitry, configuration memory and a complete KiCad project, all available for inspection and further engineering, not a claim that the video interface is already qualified.

## Start with this design

You can download the project, inspect the source or use the cleaned-up brief as a starting point for your own board. Add spare I/O, an SD card slot or another feature, then see how Synth turns your requirements into a new design.

Your result will be different: each board is compiled and routed from its own brief.
