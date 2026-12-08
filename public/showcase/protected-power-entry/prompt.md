Design a protected 12 V power-entry board ("protected power hub") with the Synth MCP tools, as a two-layer board for JLCPCB. It has no microcontroller: it is a power stage that runs from one 12 V input. Export it as a release export, never with allow_incomplete, and report every number from the exported files.

Circuit

1. Input and protection. A JST XH 2-pin connector J1 takes 12 V nominal, 12 V +/-5 % (10.8 to 12.6 V, qualified maximum 12.6 V). Chain: J1, then a 1.5 A hold polyfuse F1, then an SMAJ13A TVS D1 to ground on the fused node (before the MOSFET), then a P-channel reverse-polarity MOSFET Q1 (AO3401A, source on the load side, drain on the input side). A 5.1 V zener D9 and a 47 k resistor R1 hold the gate within 5.1 V of the source. A 100 uF 25 V electrolytic C1 sits at the buck input. State the SMAJ13A margins against the MP2307 input limits and Q1's drain-source rating, with the arithmetic.
2. 5 V buck. An MP2307 buck makes 5.0 V from the protected 12 V: feedback divider 44.2 k over 10 k from the 0.925 V reference, a complete compensation network (R2 10 k, C7 2.2 nF), boot capacitor 10 nF, soft-start 100 nF, an enable divider that starts the buck above about 4.8 V in, a 10 uH shielded inductor L1 within a few millimetres of the SW pin, input capacitors 2 x 10 uF and 100 nF at the VIN pin, and output capacitors 2 x 22 uF and 100 uF at the inductor output. Write the input-current and track-width arithmetic (1.5 A needs 0.53 mm, 1 oz copper, 10 C rise; use 0.6 mm for the 5 V and 12 V power nets).
3. Load switch. A TPS22918 load switch makes a switched 5 V output. The enable pin is pulled down by 100 k, so the output is off by default and turns on above 1.0 V. Add 10 uF at the input, 22 uF at the output and 2.2 nF on the slew pin CT.
4. 3.3 V. An AMS1117-3.3 makes 3.3 V from the 5 V rail, with 10 uF at the input and 10 uF, 100 uF and 100 nF at the output. State the supported load (0.35 A) and the junction-temperature arithmetic at 90 C/W.
5. Outputs. Three JST XH 2-pin connectors on the right edge: J3 +5 V and J4 switched +5 V (each through a 1.5 A polyfuse), and J5 +3.3 V. Pin 1 is the rail and pin 2 is ground.
6. Control header. An 8-pin 2.54 mm header J2: 1 +3V3_REF, 2 GND, 3 LOAD_EN, 4 GND, 5 SENSE_12V, 6 SENSE_5V, 7 SENSE_3V3, 8 GND. Each sense line has a resistor divider, a 100 nF filter capacitor and a 3.3 V zener (never a 5 V TVS on a 3.3 V signal). LOAD_EN goes to the load switch through a 1 k resistor with a 5.1 V zener clamp.
7. Indicators. Six LEDs, each with its own resistor, placed by the node they show: white for the raw input (through a Schottky reverse block), blue for the protected 12 V, green for 5 V, green for switched 5 V, amber for 3.3 V, and red when F1 has tripped (the voltage across F1 above about 2 V).
8. Test points. Ten 1.5 mm test pads beside the circuits they measure (raw and fused input, buck input and switch node, load-switch input, output and enable, 3.3 V, and two grounds).
9. Mounting. Four M2.5 holes, one in each corner.

Layout rules

- Connectors sit flush on a board edge (the pin header may sit a few millimetres inboard). J1 on the left edge, J3 to J5 on the right edge, J2 along the bottom.
- Power flows left to right: input and protection, then the buck, then the load switch and the 3.3 V regulator, then the outputs. Keep the buck switching loop short and keep the AMS1117 away from the inductor.
- Decoupling capacitors sit at the pins they serve. Every part is in a named functional group. Add no decorative text.
- Declare net classes for the 12 V, 5 V, 3.3 V, ground, switch-node and signal nets, with the widths above, and assign them by net.
- Keep every through-hole pad at least 2.1 mm from an SMD pad, and every silkscreen item at least 0.15 mm from copper (JLCPCB minimums).

Procedure

1. Write the .synth source and a placement sidecar, then run the placement review and follow its near-hint advice.
2. Export through the Synth MCP into a fresh folder each time. The router is not deterministic, so change the layout in small steps and keep only a layout that releases.
3. Run KiCad DRC and ERC with the footprint and symbol library tables configured, and report every warning with its reason.

Report the outline size, part count, routed nets, DRC and ERC results, return-path findings, each decoupling capacitor's distance to its pin, and anything you could not do, with the measured reason.
