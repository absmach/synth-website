# 12 V in. Two valves. Two soil probes. One flow input.

Managing two irrigation zones means keeping track of more than just when to turn the water on and off. You need to control the valves, read the soil, and know when water is flowing. This board brings those jobs together in one compact controller.

We asked Synth to design a 12 V irrigation controller that could manage two solenoid valves independently. It also needed to read two soil-moisture probes, accept pulses from a flow meter, and provide an I2C connection for additional sensors.

The two valve outputs go through dedicated electronic switches with built-in protection features, so the design does not rely entirely on the microcontroller or software to deal with an electrical fault on a valve connection. The soil probes have an interesting detail of their own: rather than applying a constant voltage across them, the circuit alternates the electrical polarity when taking measurements, which helps reduce the effects of leaving a continuous DC voltage across the probes.
