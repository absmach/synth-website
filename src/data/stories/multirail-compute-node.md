# One compact compute board. Four voltage rails.

A microcontroller board can need several different supply voltages to support its processor, memory and external electronics. This design brings four rails together on a single 47 × 47 mm board, alongside USB-C, external flash memory and two power-input options.

At its centre is an STM32F103C8 microcontroller, paired with 128 Mbit of SPI flash. The board can take power from a 5–12 V DC input or from USB-C, giving it two ways to receive power.

The interesting part is how that power is distributed.

## From two inputs to four voltage rails

The DC input and USB-C VBUS each have their own resettable fuse, voltage-suppression component and reverse-current protection. The two paths then feed a shared power-conversion stage.

A buck converter brings the input down to 3.6 V. From there, three linear regulators and a load switch create the lower-voltage rails. The load switch introduces an approximately 10 ms delay before enabling the 1.8 V regulator, and the 1.2 V regulator is enabled by the 1.8 V rail.

One important distinction: the 1.8 V and 1.2 V rails only feed the expansion header and test points on this board. They are available for external circuitry, but they do not sequence power to any of the board's own devices.

Synth turned the design brief into a four-layer PCB measuring 47 × 47 mm, with all 44 nets connected in the published routing. The design uses filled and capped vias inside the exposed thermal pad of the main buck converter. That manufacturing requirement still needs confirmation with the board manufacturer.

## What the checks tell us

KiCad's design-rule check reports zero errors and seven warnings: three footprint mismatches and four silkscreen-over-copper issues. The schematic check reports zero errors and two symbol-library warnings.

Those results are useful, but they are only part of the engineering picture. The project has not completed a manufacturer DFM or BOM-matching run, and its independent PCB expert sign-off remains open.

There are also important power limitations in the design:

- When powered only through USB, the 3.3 V regulator may not maintain its output at the full 250 mA load.
- The calculated temperatures of the 1.8 V and 1.2 V regulators exceed 125 °C at their rated currents. Those rails should not be treated as supported at full rated load.
- The 3.6 V buck converter's thermal figures are calculations based on assumed efficiency, not measured results.
- The USB input has an estimated inrush capacitance of about 30 µF, and there is no soft-start switch to limit that charging current.

The board has not been fabricated, powered up or tested. Its power rails, USB behaviour, thermal performance and protection circuits remain unverified on hardware.
