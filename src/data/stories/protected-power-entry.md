# One 12 V supply. Three power outputs.

Most electronic projects need more than one voltage to run. You might have a controller that needs 3.3 V, a sensor or accessory that needs 5 V, and another part of the system that should only receive power when you need it.

This board brings those jobs together.

Connect a 12 V supply and it provides three outputs: a regular 5 V rail, a second 5 V rail that can be switched on and off, and a 3.3 V rail. Each has its own connector, so you can power different parts of a project without building a separate power circuit for every one.

It also puts some protection between the input and the rest of your electronics: a resettable fuse to help limit fault current, a component that clamps voltage spikes, and a reverse-polarity protection circuit in case the input is connected the wrong way around.

In other words, it's more than a collection of voltage regulators. It's a small power-entry stage designed to sit between a 12 V supply and the electronics that depend on it. An external controller can switch the second 5 V output on and off, and a header lets it monitor the rails.

## From a description to a routed board

The design started with a straightforward brief: build a two-layer 12 V power-entry board with input protection, a 5 V buck converter, a switchable 5 V output, a 3.3 V regulator and a header for control and voltage sensing.

Synth turned that description into a KiCad project, with the protection circuit, regulators, connectors, indicators and test points arranged and routed across the board.

## What the checks tell us

The routing report records all 34 nets connected, with no open connections. KiCad's design-rule check reports zero errors and zero unconnected items.

It does report 80 warnings. In this case, they are all footprint-library mismatch warnings: Synth trims silkscreen markings away from pads and vias, so the generated footprints differ from their library versions in that respect. The package's comparison found the pads, courtyard and fabrication outline unchanged. The schematic check reports no errors and two warnings. The design also has one routing advisory concerning the return path of the protected 12 V supply.

Those results are useful, but they are not a guarantee that the board is ready to manufacture or use. The input protection has not been surge-tested, the power converters have not been tested under load, and there has been no independent approving review. The board has not been fabricated or powered on.

So this is an engineering draft with inspectable design files and recorded checks, not a hardware-validated power supply.
