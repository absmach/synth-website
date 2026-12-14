# A sensor that reports by radio.

Temperature, humidity and pressure are easy to measure and hard to collect from every corner of a building. This board puts a Bosch BME280 sensor next to a Bluetooth LE radio, so the reading arrives on a phone or a gateway instead of a cable.

We asked Synth to build the node around Nordic's nRF52840 reference design, with the antenna matched for its small PCB tab. The radio match still needs tuning on the real board, and the page says so plainly.
