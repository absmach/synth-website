# An FPGA. 64 Mbit of memory. Six PCB layers.

An FPGA can do a lot, but sometimes you need more memory than the chip has. We wanted to explore how to connect a Lattice iCE40HX4K to 64 Mbit of external SDR SDRAM, along with the circuitry that configures and powers it, on a six-layer board of just 70 × 61 mm.

The FPGA is meant to control the memory through a controller implemented in its programmable logic. This is SDR SDRAM, not DDR: the interface is single data rate, with no DQS strobe or differential data pairs. The Synth source defines separate routing classes for the address, command, clock and data signals, including length and skew limits.
