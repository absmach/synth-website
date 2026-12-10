# 12 V in. Two valves. Two soil probes. One flow input.

Looking after two irrigation zones takes more than turning the water on and off. You need to control the valves, read the soil, and know when water is flowing. We wanted one compact controller that brings those jobs together.

We asked Synth to design a 12 V controller that could run two solenoid valves independently, read two soil-moisture probes, accept pulses from a flow meter, and give you an I2C connection for extra sensors.

We didn't want an electrical fault on a valve connection to depend entirely on the microcontroller or software, so each valve output goes through a dedicated electronic switch with built-in protection. And instead of leaving a constant voltage across your soil probes, the circuit alternates the electrical polarity when it takes a measurement, which helps reduce the effects of a continuous DC voltage on the probes.
