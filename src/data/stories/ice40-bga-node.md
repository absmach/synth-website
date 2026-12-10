# A 121-ball FPGA. Six layers. Every net routed.

Some chips are difficult to work with before you even get to the circuit design. This board is built around a Lattice iCE40HX4K FPGA in a 121-ball BGA package, with just 0.8 mm between the ball centres. Getting signals out from underneath a package like that takes careful planning and multiple layers of routing.

Synth produced a six-layer board with all 31 nets connected, including the connections beneath the FPGA.

The central challenge was routing the FPGA's connections without running out of space. The design uses 18 filled and capped vias directly beneath the BGA pads to bring signals and power onto other copper layers. Each FPGA supply ball also has its own 100 nF decoupling capacitor, giving a compact layout that makes room for the rest of the circuit.
