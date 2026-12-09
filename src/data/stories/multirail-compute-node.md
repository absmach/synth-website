# One compact compute board. Four voltage rails.

A microcontroller board can need several different supply voltages to support its processor, memory and external electronics. This design brings four rails together on a single 47 × 47 mm board, alongside USB-C, external flash memory and two power-input options.

At its centre is an STM32F103C8 microcontroller, paired with 128 Mbit of SPI flash. The board can take power from a 5–12 V DC input or from USB-C, giving it two ways to receive power.

The interesting part is how that power is distributed.

## From two inputs to four voltage rails

The DC input and USB-C VBUS each have their own resettable fuse, voltage-suppression component and reverse-current protection. The two paths then feed a shared power-conversion stage.

A buck converter brings the input down to 3.6 V. From there, three linear regulators and a load switch create the lower-voltage rails:

- **3.6 V:** the main switching-regulator output.
- **3.3 V:** supplies the STM32 and SPI flash.
- **1.8 V:** generated behind a load switch.
- **1.2 V:** generated after the 1.8 V rail comes up.

The load switch introduces an approximately 10 ms delay before enabling the 1.8 V regulator. The 1.2 V regulator is enabled by the 1.8 V rail.

These lower-voltage rails are also brought out to an eight-pin expansion header, alongside two GPIO signals and ground. One important distinction: the 1.8 V and 1.2 V rails only feed the expansion header and test points on this board. They are available for external circuitry, but they do not sequence power to any of the board's own devices.

## A compute core with room to expand

The STM32F103C8 is the board's main controller. It has an 8 MHz crystal, a reset button and an SWD header for programming and debugging.

A separate 128 Mbit SPI flash provides additional non-volatile storage. The USB-C connector carries 5 V power and connects its data lines to the microcontroller, with protection components on the USB data and configuration pins.

The expansion header makes the different supply rails and two GPIO signals accessible to other hardware. Test points around the board provide places to probe the input and individual voltage rails during evaluation.

The result is a compact design that brings together a processor, external memory, USB connectivity and a multi-rail power architecture.

## Designed as a four-layer board

Synth turned the design brief into a 238-line source file and a four-layer PCB measuring 47 × 47 mm.

The published project contains the schematic, routed board, Gerbers, bill of materials, pick-and-place data, STEP model and design-check reports. All 44 nets are connected in the published routing, with 520 track segments and 137 vias recorded in the board's README.

The four-layer stackup includes ground pours on all four copper layers. The design also uses filled and capped vias inside the exposed thermal pad of the main buck converter. That manufacturing requirement still needs confirmation with the board manufacturer.

## What the checks tell us

KiCad's design-rule check reports zero errors and seven warnings: three footprint mismatches and four silkscreen-over-copper issues. The schematic check reports zero errors and two symbol-library warnings.

Those results are useful, but they are only part of the engineering picture. The project has not completed a manufacturer DFM or BOM-matching run, and its independent PCB expert sign-off remains open.

There are also important power limitations in the design:

- When powered only through USB, the 3.3 V regulator may not maintain its output at the full 250 mA load.
- The calculated temperatures of the 1.8 V and 1.2 V regulators exceed 125 °C at their rated currents. Those rails should not be treated as supported at full rated load.
- The 3.6 V buck converter's thermal figures are calculations based on assumed efficiency, not measured results.
- The USB input has an estimated inrush capacitance of about 30 µF, and there is no soft-start switch to limit that charging current.

The board has not been fabricated, powered up or tested. Its power rails, USB behaviour, thermal performance and protection circuits remain unverified on hardware.

## Explore the design

The complete project is available to inspect. Open the Synth source to see how the board was described, explore the schematic and four copper layers in KiCad, or examine the Gerbers, BOM, pick-and-place data and 3D model.

It's an example of how Synth can take a fairly involved brief, with multiple power inputs, voltage rails, sequencing, USB and a microcontroller, and turn it into a complete, inspectable PCB project.

**Build a board like this with Synth.** Describe the system you want to build, inspect the resulting design and take the KiCad project into your own engineering workflow.
