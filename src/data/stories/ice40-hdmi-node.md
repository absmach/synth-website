# An FPGA video interface. Six PCB layers.

Getting video signals from an FPGA to a connector is about more than connecting the right pins. The signals need to travel in a controlled way, and the board has to make room for the circuitry around them.

This design takes on that challenge with a Lattice iCE40HX4K FPGA and an HDMI Type-A connector. The board routes four video pairs across six layers, alongside its power supplies, configuration memory and supporting circuitry.

## From FPGA pins to a video connector

The FPGA generates three data channels and a clock channel, which travel to the HDMI connector through eight 270-ohm resistors.

There is an important distinction here: this is a DVI-style video interface using the FPGA's ordinary 3.3 V logic outputs and series resistors. The iCE40 does not generate native TMDS electrical levels, so this should not be treated as an HDMI-compliant implementation.

## What the routing checks tell us

Synth compiled the design description into a KiCad project and routed all 49 nets. The KiCad design-rule check run for this showcase reports zero errors and five warnings, all related to silkscreen placement. The schematic electrical-rule check reports zero errors, alongside warnings that are documented in the project.

The design declares a 25 mm maximum skew within each video pair, and all four pairs meet that budget: the figures are in the table below.

But that is only one part of the story. The two traces in each pair are not routed as coupled differential pairs, and their spacing does not meet the declared 0.15 mm target. The differential impedance is not established either: the project's 96.7-ohm figure is an analytical estimate for an outer-layer microstrip, not a measurement or validation of the actual routed paths.

Those limitations matter for a video interface. A completed route and a clean DRC report do not establish signal integrity.

## An engineering draft, ready for further work

There are also important open items. The board has not received the independent PCB review required for Class C qualification. No JLCPCB DFM or BOM-matching run is recorded, and Synth's own DFM checks flag seven pad-to-pad dangers, mask slivers and connector shield pads below the stated minimum. The design also requires via-in-pad; an export without it leaves a 3.3 V connection open at the FPGA.

The board has not been fabricated, powered or tested on hardware. It is a useful example of what Synth can produce, not a claim that the video interface is already qualified.
