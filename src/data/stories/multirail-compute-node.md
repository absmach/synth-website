# One compact compute board. Four voltage rails.

Imagine your microcontroller board needs several different voltages for its processor, memory and the electronics around it. We wanted to bring four rails together on a single 47 × 47 mm board, alongside USB-C, external flash memory and two ways to power it.

At its centre is an STM32F103C8 microcontroller with 128 Mbit of SPI flash. You can power it from a 5–12 V DC input or from USB-C.

The interesting part is how that power is distributed. A buck converter brings the input down to 3.6 V. From there, three linear regulators and a load switch make the lower rails: the load switch adds an approximately 10 ms delay before the 1.8 V regulator is enabled, and the 1.8 V rail then enables the 1.2 V regulator. On this board the 1.8 V and 1.2 V rails only feed the expansion header and test points.
