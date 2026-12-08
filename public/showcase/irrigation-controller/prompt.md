# Prompt: two-zone irrigation controller

A self-contained prompt for an AI agent that can read and write files, run shell commands and use Synth through its command line or its MCP server. It builds the board shown on this page. The board, its parts and the design decisions, with their reasons, are in the prompt. Synth's own documentation covers the exact command options and the `.synth` syntax.

This is a cleaned version of the brief given to the agent: the same board and decisions, with the local setup removed. It is not the exact text that was run, and a different run will not produce an identical board.

## You need

- Synth (the `synth` command, which compiles a `.synth` file to a KiCad project), with its part registry.
- KiCad 10 (`kicad-cli`) and a router that Synth's export supports.
- An AI model that can read manufacturer datasheets from the web.

## The prompt

You are designing a two-zone irrigation controller with Synth, which compiles a `.synth` source file into a deterministic KiCad project. The board will be published, so every claim you make must be true and measured. Do not call the board clean, proven or manufacturable, and do not claim any hardware result.

Rules: edit only the `.synth` source and its placement layout file, never the generated KiCad files. The placement layout is in board millimetres. If a part is missing from the registry, author a part from its datasheet and never guess pin numbers.

### The board

Two copper layers, JLCPCB process, about 58 x 54 mm, every part except the test points on the top side. Input is 12 V DC, 10.8 V to 12.6 V (12 V +/-5 %). State the load budget (two valves at 0.5 A each plus the buck input and flow sensor) and check it against the fuse at the 40 C ambient maximum.

Power input:
- J1 is a JST PH 2-pin supply connector. Its 2.0 mm pitch cannot mate with the 2.5 mm XH valve connectors.
- F1 is a Bourns MF-MSMF160/24X resettable fuse (24 V, 1.6 A hold). Derate its hold current for temperature.
- D_TVS is an SMAJ13CA bidirectional TVS (13.0 V standoff, 21.5 V clamp at 18.6 A), so a reversed supply does not forward-bias it. D_TVS_V is a second SMAJ13CA on the valve rail for transients that enter from the field cables.
- Reverse-polarity stage: a Texas Instruments LM74700-Q1 ideal-diode controller driving a Diodes DMT6007LFG MOSFET (Q1), with C_VCAP and C_VIN at 100 nF and a 100 uF 35 V bulk capacitor.

3.3 V: a Diodes AP63203WU-7 buck (the MP2307 is not recommended for new designs), a Bourns SRN6045TA-100M 10 uH inductor, 10 uF 50 V and 100 nF input capacitors, a 100 nF bootstrap capacitor, two 22 uF output capacitors, and EN tied to VIN. It has internal compensation, so there is no compensation network.

Microcontroller: an STMicroelectronics STM32G030K8T6 (LQFP-32) with a 100 nF capacitor at each supply pin, a reset network with a tactile switch, and a 10-pin 1.27 mm SMD Cortex debug header. The LQFP-32 has no HSE crystal oscillator, so use HSI16 as the system clock and fit an Epson FC-135 32.768 kHz crystal (7 pF load) with two 4.3 pF load capacitors on the LSE pins. Compute the load capacitance and the oscillator gain margin, and state that firmware must set LSEDRV to medium high.

Valves: two outputs, each a JST XH 2-pin connector, a low-side Diodes ZXMS6004DG self-protected MOSFET (current limit, thermal shutdown and short-circuit protection, no shunt) with a 100 ohm gate resistor and a 100 k pull-down, and a 1N5819HW flyback diode. The coil is at most 0.5 A (a stated assumption).

Soil probes: two JST PH 3-pin connectors. Each probe is a two-electrode probe on pins 1 and 2 with AC excitation from two GPIOs through 10 k resistors, both nodes sampled through 1 k and 10 nF filters. Pin 3 is GND only. State the probe resistance formula and range.

Flow input: a JST PH 3-pin connector (pin 1 GND, pin 2 pulse, pin 3 supply), a 100 ohm 2 W supply limiter from the valve rail, a pull-up, a series resistor, a BAT54S clamp to GND and +3V3, and a 1 nF filter.

I2C: a JST PH 4-pin header with 4.7 k pull-ups, a TI TPS2553 current limiter on the connector 3.3 V, a Lite-On LTR-303ALS-01 ambient light sensor (address 0x29) and a Microchip 24LC256 EEPROM, each with a 100 nF capacitor. A humidity sensor breakout attaches to the header; the board has none.

Field protection: PRTR5V0U2X ESD arrays at the soil and I2C connectors and an SMAJ15A TVS on the flow input.

Other: a green power LED and two amber LEDs with series resistors, 14 bottom-side test points, and four M2.5 mounting holes, one in each corner, 4.0 mm from both edges. Group the schematic by function and keep the design notes explicit.

### Checks

- `synth validate` must pass with no error. List every warning and its reason.
- Run `kicad-cli pcb drc --severity-all --refill-zones` on the delivered board: target 0 errors and 0 unconnected items, and list every warning.
- Run `kicad-cli sch erc --severity-all`: target 0 violations.
- Measure the distance from each decoupling capacitor and each ESD array to the pin it serves and compare it with the closest position the courtyards allow. Report the real numbers.

### What to write down

Report the measured size, layer count, net count, segment and via count, copper length, DRC and ERC results and the router and its version. List what is not verified: no hardware build or test; no surge test; the valve current and the crystal stray capacitance are assumptions; return paths are checked only as advisories; no fabrication check or quote; the regulator-input capacitors and the ESD arrays sit further from their pins than the ideal; the F1 fuse has no LCSC listing; and registry parts without a reviewer make the export untrusted. Do not present Synth's release gate as a manufacturing sign-off.
