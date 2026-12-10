# An FPGA video interface. Six PCB layers.

Imagine you want an FPGA to drive a video connector. It takes more than connecting the right pins: the signals need to travel in a controlled way, and the board has to make room for the circuitry around them. We built this design around a Lattice iCE40HX4K and an HDMI Type-A connector, routing four video pairs across six layers alongside the power supplies, configuration memory and supporting circuitry.

The FPGA generates three data channels and a clock channel, which reach the connector through eight 270-ohm resistors. This is a DVI-style interface that uses the FPGA's ordinary 3.3 V logic outputs and series resistors. The iCE40 does not generate native TMDS electrical levels, so you shouldn't treat it as an HDMI-compliant implementation.
