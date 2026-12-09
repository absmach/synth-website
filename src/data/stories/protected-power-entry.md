# One 12 V supply. Three power outputs.

Most electronic projects need more than one voltage to run. You might have a controller that needs 3.3 V, a sensor or accessory that needs 5 V, and another part of the system that should only receive power when you need it.

This board brings those jobs together.

Connect a 12 V supply and it provides three outputs: a regular 5 V rail, a second 5 V rail that can be switched on and off, and a 3.3 V rail. Each has its own connector, so you can power different parts of a project without building a separate power circuit for every one.

It also puts some protection between the input and the rest of your electronics. There's a resettable fuse to help limit fault current, a component that clamps voltage spikes, and a reverse-polarity protection circuit to help protect the board if the input is connected the wrong way around.

In other words, it's more than a collection of voltage regulators. It's a small power-entry stage designed to sit between a 12 V supply and the electronics that depend on it.

## What's on the board?

The 12 V input first passes through the protection circuit. From there, an MP2307 buck converter steps the voltage down to 5 V.

That 5 V supply feeds two paths. One goes straight to an output connector. The other passes through a TPS22918 load switch, which lets an external controller turn that output on or off using the `LOAD_EN` signal.

A separate AMS1117 regulator converts 5 V to 3.3 V for lower-voltage electronics.

There's also an eight-pin header that brings out the control signal and voltage-sense connections. That gives another board or controller a way to enable the switched output and monitor the power rails.

Six LEDs make the different power states easier to see, including an indicator for when the input fuse has tripped. Test points provide places to probe the main power and control signals when checking the circuit.

The result is a 12 V power hub with three outputs, a control connection and useful points for debugging, all on one board.

## From a description to a routed board

The design started with a straightforward brief: build a two-layer 12 V power-entry board with input protection, a 5 V buck converter, a switchable 5 V output, a 3.3 V regulator and a header for control and voltage sensing.

Synth turned that description into a 213-line source file and a KiCad project. The design includes the protection circuit, regulators, connectors, indicators and test points, with the components arranged and the connections routed across the board.

The finished board measures about 115 × 76 mm and uses two copper layers. It has 34 nets, all connected in the delivered layout.

You can open the schematic, inspect the copper layers, look at the components in 3D and download the KiCad project and source files. The idea is not just to show a rendered board, but to make the design available for inspection in the tools engineers already use.

## What the checks tell us

The routing report records all 34 nets connected, with no open connections. KiCad's design-rule check reports zero errors and zero unconnected items.

It does report 80 warnings. In this case, they are all footprint-library mismatch warnings: Synth trims silkscreen markings away from pads and vias, so the generated footprints differ from their library versions in that respect. The package's comparison found the pads, courtyard and fabrication outline unchanged.

The schematic check reports no errors and two warnings. The design also has one routing advisory concerning the return path of the protected 12 V supply.

Those results are useful, but they are not a guarantee that the board is ready to manufacture or use. The input protection has not been surge-tested, the power converters have not been tested under load, and there has been no independent approving review. The board has not been fabricated or powered on.

So this is an engineering draft with inspectable design files and recorded checks, not a hardware-validated power supply.

## Take a closer look

The complete project is available to download. You can explore the Synth source, schematic, routed PCB, bill of materials, 3D model and design-check reports, then open the files in KiCad or your preferred tools.

**A 12 V input. Three useful power rails. Protection, control and monitoring built into the same board.**

That's the kind of practical hardware design you can start describing with Synth.
