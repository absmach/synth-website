// What a visitor can do next with each board: a starting prompt adapted from the board's own brief,
// and a few variations to ask for. These are suggestions, not promises of a result.
export interface Story {
  starter: string;
  variations: string[];
}

export const stories: Record<string, Story> = {
  "usb-uart": {
    starter:
      "Design a USB-C adapter with two serial ports: a TTL port that runs at 3.3 V or 5 V, and an RS-485 port with automatic direction control. Protect the USB lines against ESD. Route it on two layers and give me the KiCad project.",
    variations: ["Add selectable RS-485 termination", "Add surge protection to the RS-485 pair", "Use a different USB-C connector"],
  },
  buck: {
    starter:
      "Design a 24 V to 3.3 V buck converter board for a 1 A load, with a power-good output on the header and reverse-polarity and transient protection on the input. Use four layers.",
    variations: ["Change the output to 5 V", "Add an enable switch", "Fit the board into 50 x 30 mm"],
  },
  "irrigation-controller": {
    starter:
      "Design a controller for two irrigation zones powered from 12 V DC: switch two solenoid valves, read two soil probes and a flow-pulse input, and add an I2C header for sensors. Protect it against reversed power and cable transients.",
    variations: ["Add a third valve output", "Add a rain-sensor input", "Add a header for a small display"],
  },
  "protected-power-entry": {
    starter:
      "Design a 12 V power-entry board with a polyfuse, a surge clamp and reverse-polarity protection, then 5 V, a switchable 5 V output and 3.3 V on three connectors, with LEDs showing each rail.",
    variations: ["Add a second switched output", "Change the input to 24 V", "Add current sensing on the 5 V rail"],
  },
  "i2c-sensor-node": {
    starter:
      "Design a sensor node around an STM32G030 that reads temperature, humidity, pressure and gas from a BME680 and stores data on an I2C EEPROM, powered from 5 V, with a serial connector and an SWD debug header.",
    variations: ["Swap the BME680 for a different sensor", "Add a second I2C sensor", "Add a coin-cell backup supply"],
  },
  "multirail-compute-node": {
    starter:
      "Design a 47 x 47 mm board with an STM32F103C8, SPI flash and USB-C, powered from 5 to 12 V DC or USB, with a 4 A buck converter and linear rails that a load switch sequences. Use four layers.",
    variations: ["Add an expansion header", "Change the board size", "Add a fourth rail"],
  },
  "ice40-bga-node": {
    starter:
      "Design an FPGA board around a 121-ball, 0.8 mm-pitch BGA with an SPI boot flash, USB-C power and status LEDs, and escape-route it on six layers.",
    variations: ["Add a header for spare I/O", "Change the board outline", "Add a second SPI flash"],
  },
  "ice40-sdram-node": {
    starter:
      "Design an FPGA board with a 64 Mbit SDR SDRAM on six layers, with controlled length and skew on the memory lines, USB-C power and an SPI boot flash.",
    variations: ["Add a second SDRAM", "Add a configuration header", "Shrink the board"],
  },
  "ice40-hdmi-node": {
    starter:
      "Design an FPGA board that drives four TMDS-style pairs to an HDMI Type-A connector on six layers, with DDC level shifting, a hot-plug-detect divider and an SPI boot flash. The interface is DVI-style, not HDMI-compliant.",
    variations: ["Add a header for spare I/O", "Add an SD card slot", "Add a second status LED bank"],
  },
  "cm4-carrier": {
    starter:
      "Design a carrier board for a Raspberry Pi Compute Module 4: Gigabit Ethernet, four USB 2.0 ports, HDMI, a microSD socket, camera and display connectors and a 40-pin GPIO header, powered from 12 V. Use six layers and give me the KiCad project.",
    variations: ["Drop the camera and display connectors", "Use a 24 V input", "Add a second Ethernet port"],
  },
};
