# A small sensor node. Four measurements. One I2C bus.

Temperature, humidity, pressure and gas measurements can all come from one small sensor. Add a microcontroller and some memory, and you have the building blocks of a compact field sensor node.

That's what this board is designed to bring together: a Bosch BME680 environmental sensor, an STM32G030 microcontroller and a 256 Kbit EEPROM, with the sensor and memory sharing one I2C bus.

The board takes a 5 V input and generates the 3.3 V supply its electronics need. If you're interested in a different approach to generating 3.3 V, see our [24 V to 3.3 V buck converter](@buck). The design started with a brief for a 5 V field sensor node built around the STM32G030F6P6, BME680 and 24LC256.
