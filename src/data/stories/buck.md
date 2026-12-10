# From 24 volts down to 3.3. With protection and power monitoring built in.

A lot of electronics run on 3.3 V. But when your available power supply is 24 V, you need a way to bring that voltage down before it reaches your circuit. That's the job of this board.

We asked Synth to design a compact power module that takes a 24 V input and converts it to 3.3 V, supplying up to 1 A. We also wanted it to do a little more than just convert voltage. It needed protection on the input, a way to manage startup when the supply voltage drops, and a signal to let other electronics know when the output is ready.

Synth built the design around a Texas Instruments LMR38010 buck regulator, with input protection, an undervoltage lockout so the converter starts and stops sensibly as the supply drops, and a power-good signal that another board or microcontroller can check before relying on the supply.
