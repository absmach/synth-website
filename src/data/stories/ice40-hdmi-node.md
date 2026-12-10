# An FPGA video interface. Six PCB layers.

Getting video signals from an FPGA to a connector is about more than connecting the right pins. The signals need to travel in a controlled way, and the board has to make room for the circuitry around them.

This design takes on that challenge with a Lattice iCE40HX4K FPGA and an HDMI Type-A connector. The board routes four video pairs across six layers, alongside its power supplies, configuration memory and supporting circuitry.

The FPGA generates three data channels and a clock channel, which travel to the HDMI connector through eight 270-ohm resistors. This is a DVI-style video interface using the FPGA's ordinary 3.3 V logic outputs and series resistors. The iCE40 does not generate native TMDS electrical levels, so it should not be treated as an HDMI-compliant implementation.
