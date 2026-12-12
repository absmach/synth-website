# From 24 volts down to 3.3. With protection and power monitoring built in.

A lot of electronics run on 3.3 V. But when the supply you have is 24 V, something has to bring that voltage down before it reaches your circuit. We wanted to give you that as one compact board.

We asked Synth to design a power module that takes a 24 V input and converts it to 3.3 V, supplying up to 1 A. We didn't want it to just convert voltage, though. We wanted protection on the input, a way to manage startup when the supply voltage drops, and a signal to let your other electronics know when the output is ready.

Synth built the design around a Texas Instruments LMR38010 buck regulator. It added input protection, an undervoltage lockout so the converter starts and stops sensibly as your supply drops, and a power-good signal that another board or microcontroller can check before relying on the supply.
