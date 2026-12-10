# A small sensor node. Four measurements. One I2C bus.

Imagine you need to measure temperature, humidity, pressure and gas, and one small sensor can do all four. Add a microcontroller and some memory and you have the building blocks of a compact field sensor node. That's what we wanted to bring together on one board.

It pairs a Bosch BME680 environmental sensor with an STM32G030 microcontroller and a 256 Kbit EEPROM, with the sensor and memory sharing one I2C bus. We gave Synth a brief for a 5 V field sensor node built around the STM32G030F6P6, BME680 and 24LC256.

The board takes a 5 V input and generates the 3.3 V supply its electronics need. If you're curious about a different way to generate 3.3 V, take a look at our [24 V to 3.3 V buck converter](@buck).
