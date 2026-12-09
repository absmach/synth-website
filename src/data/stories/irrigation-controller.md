# 12 V in. Two valves. Two soil probes. One flow input.

Managing two irrigation zones means keeping track of more than just when to turn the water on and off. You need to control the valves, read the soil, and know when water is flowing. This board brings those jobs together in one compact controller.

We asked Synth to design a 12 V irrigation controller that could manage two solenoid valves independently. It also needed to read two soil-moisture probes, accept pulses from a flow meter, and provide an I2C connection for additional sensors.

At the centre of the design is an STM32G030 microcontroller. It handles the inputs and controls the two valve outputs through dedicated electronic switches. These switches include built-in protection features, so the design does not rely entirely on the microcontroller or software to deal with an electrical fault on a valve connection.

The soil probes have an interesting detail of their own. Rather than applying a constant voltage across them, the circuit alternates the electrical polarity when taking measurements. This helps reduce the effects of leaving a continuous DC voltage across the probes. Each probe has its own input and filtering circuit, allowing the controller to monitor two different areas independently.

There's also a dedicated input for a flow meter. This lets the controller receive pulses as water passes through the meter. Together with the soil readings, that gives a system built to monitor both the conditions in the ground and the movement of water through the irrigation system.

Synth also included an I2C connection for additional sensors. The board itself has an ambient light sensor and an EEPROM, while a current limiter helps protect the 3.3 V supply going out to external devices.

Power comes in through a 12 V connector. Before reaching the rest of the circuit, it passes through a resettable fuse, a reverse-polarity protection stage and transient-voltage protection. A buck converter then steps the supply down to 3.3 V for the microcontroller and other electronics.

The finished board measures approximately 58 × 54 mm and uses two copper layers. It includes separate connectors for the two valves, the soil probes, the flow meter and the I2C interface. There are also test points for debugging and four mounting holes at the corners.

The design has been reviewed, and its KiCad checks report zero design-rule errors and zero unconnected items. There are six warnings, all relating to silkscreen overlapping copper. The schematic also passes its electrical rules check without violations.

There are, however, important limitations to understand. This is still an engineering draft: it has not been fabricated, powered up or tested with actual valves, probes or a flow meter. The input protection has been assessed using component datasheets, not tested with real electrical surges. Some component reviews are also outstanding, and the export remains marked as untrusted and not for fabrication until those reviews are completed. An independent PCB review is still open as well.

What Synth produced is a complete design package that brings together power management, valve control, sensor inputs and debugging connections. The source, schematic, PCB layout, bill of materials and 3D files are available to inspect and use in your own tools.

**Two irrigation zones, two soil probes and a flow-meter input, brought together in one controller design.**
