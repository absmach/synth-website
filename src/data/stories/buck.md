# From 24 volts down to 3.3. With protection and power monitoring built in.

A lot of electronics run on 3.3 V. But when your available power supply is 24 V, you need a way to bring that voltage down before it reaches your circuit. That's the job of this board.

We asked Synth to design a compact power module that takes a 24 V input and converts it to 3.3 V, supplying up to 1 A. We also wanted it to do a little more than just convert voltage. It needed protection on the input, a way to manage startup when the supply voltage drops, and a signal to let other electronics know when the output is ready.

Synth built the design around a Texas Instruments LMR38010 buck regulator. It added input protection, an undervoltage lockout so the converter starts and stops sensibly as the supply drops, and a power-good signal that another board or microcontroller can check before relying on the supply. The input protection has not been surge-tested.

## What the checks tell us

All 13 nets are connected, and the exported PCB passes KiCad's design-rule check with zero errors and zero warnings. The schematic also passes its electrical rules check without violations.

There are still some important things to verify before this board can be considered ready for real-world use. It has not been fabricated or powered up, so its thermal performance, output stability, response to changing loads and protection behaviour have not been measured. The six vias in the regulator's exposed thermal pad also need to be filled and capped, and that requirement has not yet been confirmed with a manufacturer.

There is another detail worth being transparent about: Synth's two manufacturing checks disagree. One passes the published layout, while the other identifies 11 signal vias without nearby ground-return vias. For that reason, the manufacturing qualification remains a failure rather than being presented as a clean result.

What we have is an engineering draft: a power-conversion design you can examine from the circuit all the way to the board layout.
