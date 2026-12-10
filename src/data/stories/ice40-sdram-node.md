# An FPGA. 64 Mbit of memory. Six PCB layers.

An FPGA can do a lot, but sometimes it needs more memory than it has on the chip. This board explores how to connect a Lattice iCE40HX4K FPGA to 64 Mbit of external SDR SDRAM, alongside the supporting circuitry needed to configure and power the design, on a six-layer PCB measuring just 70 × 61 mm.

## Bringing FPGA and memory together

The FPGA is intended to control the memory through a controller implemented in its programmable logic. One important detail: this is **SDR SDRAM, not DDR memory**. The design uses a single-data-rate interface, with no DQS strobe or differential data pairs. It connects only the upper eight bits of the memory's data bus to the FPGA; the lower eight are held inactive.

## Making room for the signals

Connecting external memory is about more than getting the pins connected. The address, command, clock and data signals need to be routed with their electrical behaviour in mind. Synth's source defines separate routing classes for these signals, including length and skew limits, and the figures are in the table below.

The clock routing also has a declared 50-ohm impedance target, with a calculated estimate of 49.8 ohms. That figure comes from a closed-form calculation, not a field solver or physical measurement.

These are useful design constraints and reported layout measurements, but they are not proof of working memory timing. No controller or FPGA bitstream has been run on this board, so setup and hold timing and operation at 143 MHz have not been demonstrated.

## What the checks tell us

The board was created from a Synth source file and compiled into a KiCad project, with all 69 nets connected in the delivered layout. KiCad's design-rule check reports **zero errors and one warning**. The warning concerns a dangling via on the FPGA reset net. The schematic electrical-rule check reports zero errors and 18 warnings, mostly related to library-symbol issues.

The board was also approved in its GitHub review. That approval should not be confused with independent signal-integrity or PCB qualification: the required independent expert review has not been completed, and the design did not achieve Class C qualification.

## An engineering draft, not a tested board

The memory controller has not been implemented and run on the hardware. The claimed memory timing has not been demonstrated, and the routing engine's own policy verdict is recorded as rejected. The export gate did not run the specified memory-skew check, and the board's README records additional return-path advisories.

The USB-C input protection has not been surge-tested. The power budget also does not establish the FPGA's dynamic current under a real bitstream. No JLCPCB DFM or BOM-matching run is recorded for the published Gerber package.

**The board has not been fabricated, powered on or tested.** Its published checks and measurements describe the design files, not a working hardware result.
