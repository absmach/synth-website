# An FPGA. 64 Mbit of memory. Six PCB layers.

An FPGA can do a lot, but sometimes it needs more memory than it has on the chip. This board explores how to connect a Lattice iCE40HX4K FPGA to 64 Mbit of external SDR SDRAM, alongside the supporting circuitry needed to configure and power the design, on a six-layer PCB measuring just 70 × 61 mm.

The FPGA is intended to control the memory through a controller implemented in its programmable logic. This is **SDR SDRAM, not DDR memory**: the design uses a single-data-rate interface, with no DQS strobe or differential data pairs. Synth's source defines separate routing classes for the address, command, clock and data signals, including length and skew limits.
