# 12 V in. Two valves. Two soil probes. One flow input.

Managing two irrigation zones means keeping track of more than just when to turn the water on and off. You need to control the valves, read the soil, and know when water is flowing. This board brings those jobs together in one compact controller.

We asked Synth to design a 12 V irrigation controller that could manage two solenoid valves independently. It also needed to read two soil-moisture probes, accept pulses from a flow meter, and provide an I2C connection for additional sensors.

The two valve outputs go through dedicated electronic switches with built-in protection features, so the design does not rely entirely on the microcontroller or software to deal with an electrical fault on a valve connection.

The soil probes have an interesting detail of their own. Rather than applying a constant voltage across them, the circuit alternates the electrical polarity when taking measurements. This helps reduce the effects of leaving a continuous DC voltage across the probes. Each probe has its own input and filtering circuit, so the controller can monitor two different areas independently.

## What the checks tell us

The design has been reviewed, and its KiCad checks report zero design-rule errors and zero unconnected items. There are six warnings, all relating to silkscreen overlapping copper. The schematic also passes its electrical rules check without violations.

There are, however, important limitations to understand. This is still an engineering draft: it has not been fabricated, powered up or tested with actual valves, probes or a flow meter. The input protection has been assessed using component datasheets, not tested with real electrical surges. Some component reviews are also outstanding, and the export remains marked as untrusted and not for fabrication until those reviews are completed. An independent PCB review is still open as well.
