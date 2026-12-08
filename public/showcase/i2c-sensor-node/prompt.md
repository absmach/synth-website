# Prompt: I2C sensor node with an STM32G030 and a BME680

A self-contained prompt for an AI agent that can read and write files and run shell commands. It builds the board shown on this page with Synth. Synth's own documentation covers the exact command options and the `.synth` syntax.

This is a cleaned version of the brief for the board: same board and decisions, with the local setup removed. It is not the exact text that was run, and a different run will not produce an identical board.

## You need

- Synth (the `synth` command, which compiles a `.synth` file to a KiCad project), with its part registry.
- KiCad 10 (`kicad-cli`) and a Synth-supported router, which Synth's export uses to route.
- An AI model that can use Synth through its command line or its MCP server, and read manufacturer datasheets from the web.

## The prompt

You are designing a field sensor node with Synth, which compiles a `.synth` source file into a deterministic KiCad project. The board will be published, so every claim you make must be true and measured. Do not call the board clean, proven or manufacturable.

Rules: edit only the `.synth` source and its placement layout file, never the generated KiCad files. The placement layout is in board millimetres. If a part is missing from the registry, author it from its datasheet; never guess pin numbers or part numbers. Write "needs sourcing" for a value you do not have.

### The board

An STM32G030F6P6 microcontroller reads a Bosch BME680 (temperature, humidity, pressure and gas sensor) and a Microchip 24LC256 EEPROM over one I2C bus. The board runs from a 5 V input and has no USB.

- **Power in:** J1, a JST XH 2-pin connector (S2B-XH-A-1): pin 1 is +5 V, pin 2 is GND. In series, a 0.5 A hold resettable fuse F1, then a 1N5819 Schottky D1 for reverse-polarity blocking, then a PTVS6V0S1UR TVS D4 on the protected rail, behind D1 so that a reversed supply never forward-biases it.
- **3.3 V:** an AMS1117-3.3 regulator U1, with 10 uF capacitors on the input and the output, a 47 uF tantalum on the output and 100 nF at the regulator. The supported load is 100 mA. Work out the dissipation from the datasheet's thermal resistance and write the arithmetic down. A green LED with a 680 ohm resistor shows that the rail is up.
- **Microcontroller:** STM32G030F6P6, 100 nF and 4.7 uF on its supply, a 10 k pull-up, 100 nF and a tactile button SW1 on the reset line. The SWD header J4 (5 pins: 3.3 V sense, SWDIO, SWCLK, GND, NRST) has 100 ohm series resistors and 3.3 V zener clamps on SWDIO and SWCLK. BOOT0 shares the SWCLK pin; leave it without a strap. Leave PA9 and PA10 unconnected.
- **I2C:** one bus (PB7 SDA, PB6 SCL) shared by the BME680 and the 24LC256, with one pair of 4.7 k pull-ups. The BME680 SDO is tied low (address 0x76) and its CSB high (I2C mode). Put 100 nF at the supply pin of each device.
- **Serial connector:** J3, a JST PH 4-pin connector (S4B-PH-K-S): GND, UART TX (PA2) through 330 ohm, UART RX (PA3) through 1 k, and a 3.3 V sense line through a diode and 100 ohm. Put a 3.3 V zener on each signal line.
- **GPIO header:** J5, a 12-pin 2.54 mm header with a 3.3 V sense line, three grounds and eight MCU lines (PA0, PA1, PA4, PA5, PA6, PA7, PB0, PB9). Each line gets a 330 ohm series resistor and a 3.3 V zener clamp.
- **Mounting:** two M2.5 mounting holes on opposite corners.

Write the arithmetic for each protected line: the fault current from a 5 V fault through the series resistor into the zener clamp, and the power in the zener. Use only figures from the selected part's registry entry or datasheet.

Board: 2 layers, manufacturer profile JLCPCB, a ground pour on each layer. Aim for an outline of roughly 84 x 50 mm. Put J1 and J3 on the left edge, J5 on the top edge and J4 on the bottom edge. Declare net classes for power, 3.3 V, ground and signal nets, give the power, 3.3 V and signal classes `edge_rate slow`, and assign every net to a class.

### Tasks, in order

1. **Datasheets.** For each IC, protection part, LED and connector, read the manufacturer's datasheet and record its revision.
2. **Write the design** as one `.synth` file with grouped sections (5 V input, 3.3 V regulator, MCU, I2C sensing, UART breakout, GPIO header, mounting) and a short note in each.
3. **Validate** with `synth validate`. Fix every error. List each remaining warning.
4. **Placement.** Put each decoupling capacitor within 4 mm of the supply pin it serves, keep the SWD header and the reset button close to the microcontroller, and keep every through-hole pad at least 2.4 mm from an SMD pad. Measure these on the exported board, not in the layout file.
5. **Route** with `synth export-kicad <file> --out <dir> --router free-routing`. Run `kicad-cli pcb drc --severity-all --refill-zones` and `kicad-cli sch erc --severity-all` on the delivered files, with the KiCad library tables configured. Target: every net connected, 0 DRC errors, 0 unconnected items. Export three times into empty directories and compare the results once the router's random ids are masked.
6. **Check what routing cannot give you.** Report each layer change that has no ground return via within 1.53 mm, and say why each is acceptable or not. Report every track narrower than its net class.
7. **README** next to the source: the concept; the bill of materials with manufacturer, part number and datasheet link; the measured numbers; and what is NOT verified: not fabricated, not tested on hardware, and any warning that is still open.
