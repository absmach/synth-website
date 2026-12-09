# An FPGA. 64 Mbit of memory. Six PCB layers.

An FPGA can do a lot, but sometimes it needs more memory than it has on the chip. This board explores how to connect a Lattice iCE40HX4K FPGA to 64 Mbit of external SDR SDRAM, alongside the supporting circuitry needed to configure and power the design.

It brings the FPGA, memory, boot flash and power supplies together on a six-layer PCB measuring just 70 × 61 mm.

## Bringing FPGA and memory together

At the centre of the design is a Lattice iCE40HX4K FPGA. Beside it sits an ISSI IS42S16400J, a 64 Mbit single-data-rate SDRAM chip.

The FPGA is intended to control the memory through a controller implemented in its programmable logic. The board also includes a 128 Mbit SPI flash chip to hold the FPGA's configuration, a 25 MHz clock oscillator, a programming header and three status LEDs.

One important detail: this is **SDR SDRAM, not DDR memory**. The design uses a single-data-rate interface, with no DQS strobe or differential data pairs. It connects only the upper eight bits of the memory's data bus to the FPGA; the lower eight are held inactive.

## Making room for the signals

Connecting external memory is about more than getting the pins connected. The address, command, clock and data signals need to be routed with their electrical behaviour in mind.

Synth's source defines separate routing classes for these signals, including length and skew limits. The board's README reports an address-and-command skew of 57.6 mm against a 60 mm limit, and a data-bus spread of 6.3 mm against a 10 mm limit.

The clock routing also has a declared 50-ohm impedance target, with a calculated estimate of 49.8 ohms. That figure comes from a closed-form calculation, not a field solver or physical measurement.

These are useful design constraints and reported layout measurements, but they are not proof of working memory timing. No controller or FPGA bitstream has been run on this board, so setup and hold timing and operation at 143 MHz have not been demonstrated.

## Power, configuration and debugging

The board takes 5 V from a USB-C receptacle. Its input path includes a resettable fuse, a TVS diode and a series resistor before the 3.3 V regulator.

A second regulator supplies the FPGA's 1.2 V core rail. The design also includes a ferrite bead to isolate the FPGA's PLL supply, decoupling capacitors around the main chips, and test points for checking important signals and power rails.

The SPI flash provides the FPGA configuration storage, while a six-pin header exposes the programming connections. Three LEDs indicate power, configuration completion and a user-controlled status signal.

## Designed with Synth, open in KiCad

The board was created from a 324-line Synth source file and compiled into a KiCad project. You can inspect the schematic, all six copper layers, component placement, 3D model, bill of materials and design reports.

The published board measures 70 × 61 mm and has six copper layers. Its delivered layout contains 913 track segments and 197 vias.

KiCad's design-rule check reports **zero errors and one warning**. The warning concerns a dangling via on the FPGA reset net. The schematic electrical-rule check reports zero errors and 18 warnings, mostly related to library-symbol issues.

The board was also approved in its GitHub review. That approval should not be confused with independent signal-integrity or PCB qualification: the required independent expert review has not been completed, and the design did not achieve Class C qualification.

## An engineering draft, not a tested board

There is still important work to do before this design can be considered proven.

The memory controller has not been implemented and run on the hardware. The claimed memory timing has not been demonstrated, and the routing engine's own policy verdict is recorded as rejected. The export gate did not run the specified memory-skew check, and the board's README records additional return-path advisories.

The USB-C input protection has not been surge-tested. The power budget also does not establish the FPGA's dynamic current under a real bitstream. No JLCPCB DFM or BOM-matching run is recorded for the published Gerber package.

**The board has not been fabricated, powered on or tested.** Its published checks and measurements describe the design files, not a working hardware result.

## Explore the design

The complete Synth source, KiCad project, schematic, routed PCB, BOM, 3D model and DRC/ERC reports are available to inspect.

Open the files, follow how the FPGA and SDRAM are connected, and see how Synth handles a design with a more demanding memory interface.

**Build a board like this with Synth.**
