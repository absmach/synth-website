# A 121-ball FPGA. Six layers. Every net routed.

Some chips are hard to work with before you've drawn a single circuit. The Lattice iCE40HX4K on this board comes in a 121-ball BGA, with just 0.8 mm between the ball centres, and getting signals out from underneath a package like that takes careful planning and several layers of routing.

We gave Synth a plain-language brief describing the FPGA, the power input, the flash memory and the programming connections. It produced a six-layer board with all 31 nets connected, including the connections beneath the FPGA.

The challenge was routing the FPGA's connections without running out of space, so the design uses 18 filled and capped vias directly beneath the BGA pads to bring signals and power onto other copper layers. Each FPGA supply ball also has its own 100 nF decoupling capacitor, which leaves room for the rest of the circuit.
