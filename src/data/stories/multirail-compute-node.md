# One compact compute board. Four voltage rails.

A microcontroller board can need several different supply voltages to support its processor, memory and external electronics. This design brings four rails together on a single 47 × 47 mm board, alongside USB-C, external flash memory and two power-input options.

At its centre is an STM32F103C8 microcontroller, paired with 128 Mbit of SPI flash. The board can take power from a 5–12 V DC input or from USB-C, giving it two ways to receive power.

The interesting part is how that power is distributed. A buck converter brings the input down to 3.6 V. From there, three linear regulators and a load switch create the lower-voltage rails: the load switch introduces an approximately 10 ms delay before enabling the 1.8 V regulator, and the 1.2 V regulator is enabled by the 1.8 V rail. The 1.8 V and 1.2 V rails only feed the expansion header and test points on this board.
