// Reference facts for each board: an "at a glance" table, the power rails, and an optional block diagram.
// Every value comes from the board's own source, README or story. A slug without a board page is skipped.
export interface Facts {
  /** Short lead for the board section: built for, not built for, good to know. Markdown: paragraphs, bold and bullets. */
  use: string;
  glance: Array<[label: string, value: string]>;
  rails?: Array<{ rail: string; madeBy: string; feeds: string }>;
  diagram?: { file: string; alt: string; caption: string };
  /** Measured against a declared limit, drawn as a bar per row. */
  budgets?: Array<{
    title: string;
    note: string;
    unit: string;
    rows: Array<{ label: string; value: number; limit: number }>;
  }>;
}

export const facts: Record<string, Facts> = {
  "usb-uart": {
    use: `**Built for the bench.** Use it with short cables, point-to-point or as the last node on an RS-485 bus.

**Not built for** industrial installs, long cable runs or a node in the middle of a multidrop bus.

**Good to know**

- The RS-485 side has no external surge protection or common-mode choke, and its 120 Ω termination is always connected.
- The two TX LEDs are dark while a line idles.`,
    glance: [
      ["Board", "41 × 32 mm, 2 layers, 26 nets, all routed"],
      ["Input", "USB-C, 5 V from the host"],
      ["Ports", "A TTL serial port at 3.3 V or 5 V (jumper) and an RS-485 port with automatic direction"],
      ["Main parts", "CH342F USB to dual UART bridge, THVD1450 RS-485 transceiver, LP5907 3.3 V regulator"],
      ["Protection", "ESD array on the USB data lines, TVS diodes on VBUS, CC1 and CC2"],
    ],
    rails: [
      { rail: "3.3 V", madeBy: "LP5907 regulator from VBUS", feeds: "The bridge and the I/O voltage select" },
      { rail: "I/O voltage", madeBy: "Jumper J_VIO picks 3.3 V or 5 V", feeds: "The serial port I/O" },
    ],
    diagram: {
      file: "block-diagram.svg",
      alt: "Block diagram: USB-C connector, protection, the CH342F bridge, then a TTL serial port and, through a THVD1450 transceiver, an RS-485 port. A 3.3 V regulator and a jumper set the I/O voltage.",
      caption: "Simplified from the design source. The schematic has every connection.",
    },
  },
  buck: {
    use: `**Built for the bench.** A prototype 24 V rail with a 1 A load and a short input cable.

**Not built for** automotive, industrial or mains-derived 24 V systems. It is not a general-purpose module.

**Good to know**

- The input is 24 V nominal (+10%, 26.4 V maximum).
- The input has a PTC fuse, a reverse-block Schottky diode and a TVS diode, but the board is not surge-tested and no thermal or loop-stability result exists.`,
    glance: [
      ["Board", "65 × 25 mm, 4 layers, 13 nets, all routed"],
      ["Input", "24 V nominal (26.4 V maximum)"],
      ["Output", "3.3 V at up to 1 A, with a power-good signal on the output connector"],
      ["Regulator", "Texas Instruments LMR38010 buck converter"],
      ["Startup", "Undervoltage lockout: starts at about 18.4 V and stops at about 16.2 V"],
      ["Protection", "Resettable fuse, Schottky diode for reverse polarity, TVS diode"],
    ],
    rails: [{ rail: "3.3 V", madeBy: "LMR38010 buck converter from the 24 V input", feeds: "The output connector, up to 1 A" }],
    diagram: {
      file: "block-diagram.svg",
      alt: "Block diagram: a 24 V input passes through protection (fuse, Schottky diode, TVS) to an LMR38010 buck converter and a 3.3 V output connector. A lockout divider enables the converter, and a power-good signal reaches the connector and the status LEDs.",
      caption: "Simplified from the design source. The schematic has every connection.",
    },
  },
  "irrigation-controller": {
    use: `**Built for a prototype** on a 12 V DC supply (10.8 to 12.6 V), with two solenoid valves of at most 0.5 A each, two resistive soil probes, a flow-meter pulse input and an I2C sensor header.

**Not built for** a higher supply, a surge above 14 A peak (10/1000 µs) or an ambient above 40 °C.

**Good to know**

- The input protection is sized from datasheets and is not surge-tested.`,
    glance: [
      ["Board", "58 × 54 mm, 2 layers, 43 nets, all routed"],
      ["Input", "12 V DC"],
      ["Controls", "Two solenoid valves through protected electronic switches"],
      ["Reads", "Two soil probes, one flow-meter pulse input and an I2C header for sensors"],
      ["Main parts", "STM32G030 microcontroller, AP63203 buck converter, ambient light sensor, EEPROM"],
      ["Protection", "Resettable fuse, reverse-polarity stage, transient-voltage protection"],
    ],
    rails: [
      { rail: "12 V", madeBy: "Supply connector through the fuse and protection", feeds: "The valve outputs and the buck converter" },
      { rail: "3.3 V", madeBy: "AP63203 buck converter from 12 V", feeds: "The microcontroller, sensors and external I2C devices (current-limited)" },
    ],
    diagram: {
      file: "block-diagram.svg",
      alt: "Block diagram: a 12 V input passes through protection to a 12 V rail that feeds two valve switches and an AP63203 buck converter. The 3.3 V supply feeds the STM32G030, which controls the valve switches and reads two soil probes, a flow meter input and an I2C header.",
      caption: "Simplified from the design source. The schematic has every connection.",
    },
  },
  "protected-power-entry": {
    use: `**Built for the bench.** A power stage that runs from one 12 V supply of 12 V ±5% (10.8 to 12.6 V). It has no microcontroller.

**Good to know**

- The input protection (a 1.5 A polyfuse, a TVS diode and a reverse-polarity PFET) is not surge-tested.
- The switched 5 V output stays off until LOAD_EN is above 1.0 V.
- The 3.3 V rail supplies up to 0.35 A.`,
    glance: [
      ["Board", "115 × 76 mm, 2 layers, 34 nets, all routed"],
      ["Input", "12 V DC"],
      ["Outputs", "5 V, a switchable 5 V and 3.3 V, each on its own connector"],
      ["Control", "An eight-pin header: LOAD_EN enables the switched output, and the rails are sensed there"],
      ["Main parts", "MP2307 buck converter, TPS22918 load switch, AMS1117 3.3 V regulator"],
      ["Protection", "Resettable fuse, TVS diode, reverse-polarity PFET"],
    ],
    rails: [
      { rail: "5 V", madeBy: "MP2307 buck converter from the protected 12 V", feeds: "The 5 V output connector, the load switch and the 3.3 V regulator" },
      { rail: "Switched 5 V", madeBy: "TPS22918 load switch, enabled by LOAD_EN", feeds: "The switched 5 V output connector" },
      { rail: "3.3 V", madeBy: "AMS1117 regulator from 5 V", feeds: "The 3.3 V output connector" },
    ],
    diagram: {
      file: "block-diagram.svg",
      alt: "Block diagram: a 12 V input passes through protection (fuse, TVS, reverse-polarity PFET) to a 5 V buck converter. The 5 V feeds an output connector, a load switch controlled from a header to a switched 5 V output, and a 3.3 V regulator to a 3.3 V output.",
      caption: "Simplified from the design source. The schematic has every connection.",
    },
  },
  "i2c-sensor-node": {
    use: `**Built for a field sensor node prototype,** run from 5 V on a JST XH connector.

**Good to know**

- The 3.3 V rail supports a load of 100 mA.
- There is no USB: you program it over SWD.
- It is not hardware-proven. It was not fabricated or tested, and it is not surge-tested.`,
    glance: [
      ["Board", "84 × 50 mm, 2 layers, 35 nets, all routed"],
      ["Input", "5 V through a resettable fuse and a Schottky diode"],
      ["Main parts", "STM32G030F6P6 microcontroller, Bosch BME680 sensor, 24LC256 EEPROM (256 Kbit)"],
      ["Bus", "One I2C bus shared by the sensor and the EEPROM"],
      ["Headers", "SWD for programming and debugging, a UART connector, a 12-pin GPIO header"],
      ["Not on the board", "USB. Programming is over SWD, and serial needs an external USB-to-UART adapter"],
    ],
    rails: [{ rail: "3.3 V", madeBy: "AMS1117 regulator from the 5 V input", feeds: "The board's electronics (supported load: 100 mA)" }],
    diagram: {
      file: "block-diagram.svg",
      alt: "Block diagram: a 5 V input passes through protection and a 3.3 V regulator to an STM32G030. The microcontroller talks to a BME680 sensor and a 24LC256 EEPROM over I2C, and brings out SWD, UART and GPIO headers.",
      caption: "Simplified from the design source. The schematic has every connection.",
    },
  },
  "multirail-compute-node": {
    use: `An STM32F103C8 board with SPI flash and USB-C, powered from a 5 to 12 V DC header or from USB VBUS.

**Good to know**

- The USB-C receptacle is 5 V only, and USB data goes to the microcontroller.
- On USB alone, the 3.3 V rail can drop out at its full 250 mA.
- The 1.8 V and 1.2 V regulators exceed 125 °C at their rated current. Both rails feed only the expansion header and test points.
- Nothing was powered or measured.`,
    glance: [
      ["Board", "47 × 47 mm, 4 layers, 44 nets, all routed"],
      ["Inputs", "5 to 12 V DC, or USB-C (5 V power and data, not USB Power Delivery)"],
      ["Main parts", "STM32F103C8 microcontroller, 128 Mbit SPI flash"],
      ["Headers", "SWD, and an eight-pin expansion header with the rails and two GPIO signals"],
      ["Clock", "8 MHz crystal"],
    ],
    rails: [
      { rail: "3.6 V", madeBy: "Buck converter from the DC or USB input", feeds: "The linear regulators" },
      { rail: "3.3 V", madeBy: "Linear regulator", feeds: "The STM32 and the SPI flash" },
      { rail: "1.8 V", madeBy: "Linear regulator behind a load switch (about 10 ms delay)", feeds: "The expansion header and test points only" },
      { rail: "1.2 V", madeBy: "Linear regulator, enabled by the 1.8 V rail", feeds: "The expansion header and test points only" },
    ],
    diagram: {
      file: "block-diagram.svg",
      alt: "Block diagram: a DC input and a USB-C input each pass through protection into one 3.6 V buck converter. A 3.3 V regulator feeds the STM32F103C8 and SPI flash. A load switch with about a 10 ms delay enables a 1.8 V regulator, which enables a 1.2 V regulator; both feed only the expansion header and test points.",
      caption: "Simplified from the design source. The schematic has every connection.",
    },
  },
  "ice40-bga-node": {
    use: `**Built for the bench:** learning to escape and route a fine-pitch BGA, programmed through an external programmer.

**Not a USB device.** It carries no firmware and no USB data path. The USB-C receptacle supplies power only.

**Good to know**

- The vias under the BGA pads are filled and capped via-in-pad.
- The 12-pin I/O header carries 3.3 V, ground and four FPGA I/O through 100 Ω resistors, with no protection device.`,
    glance: [
      ["Board", "59.9 × 43.5 mm, 6 layers, 31 nets, all routed"],
      ["FPGA", "Lattice iCE40HX4K, 121-ball BGA at 0.8 mm pitch"],
      ["Input", "USB-C, 5 V power only (no USB data)"],
      ["Memory and clock", "128 Mbit SPI flash for the configuration, 25 MHz oscillator"],
      ["Headers", "A six-pin programming header and a 12-pin header with four FPGA I/O"],
      ["Layout", "18 filled and capped vias under the BGA pads"],
    ],
    rails: [
      { rail: "3.3 V", madeBy: "Regulator from the USB-C 5 V", feeds: "The 3.3 V devices on the board" },
      { rail: "1.2 V", madeBy: "Second regulator", feeds: "The FPGA core, with a ferrite bead filtering the PLL supply" },
    ],
    diagram: {
      file: "block-diagram.svg",
      alt: "Block diagram: a USB-C power input passes through protection to 3.3 V and 1.2 V regulators that feed an iCE40HX4K FPGA in a 121-ball BGA. A 25 MHz oscillator, an SPI flash with a programming header, an I/O header and four LEDs connect to the FPGA.",
      caption: "Simplified from the design source. The schematic has every connection.",
    },
  },
  "ice40-sdram-node": {
    use: `A 64 Mbit single-data-rate SDRAM next to an iCE40HX4K FPGA, with an SPI boot flash, a 1x6 programming header and three status LEDs. The USB-C receptacle takes 5 V from VBUS only.

**Good to know**

- It is SDR, not DDR: there is no DQS strobe and no differential pair.
- Only DQ8 to DQ15 reach the FPGA, and the lower byte is pulled down.
- No controller or bitstream has run on the board, so no interface timing is claimed.
- The USB-C input is not surge-tested.`,
    glance: [
      ["Board", "70 × 61 mm, 6 layers, 69 nets, all routed"],
      ["FPGA", "Lattice iCE40HX4K"],
      ["Memory", "ISSI IS42S16400J, 64 Mbit single-data-rate SDRAM (not DDR)"],
      ["Also on the board", "128 Mbit SPI flash, 25 MHz oscillator, a programming header, three status LEDs"],
      ["Input", "USB-C, 5 V power only"],
    ],
    rails: [
      { rail: "3.3 V", madeBy: "Regulator from the USB-C 5 V, after a fuse, TVS diode and series resistor", feeds: "The 3.3 V devices on the board" },
      { rail: "1.2 V", madeBy: "Second regulator", feeds: "The FPGA core, with a ferrite bead for the PLL supply" },
    ],
    diagram: {
      file: "block-diagram.svg",
      alt: "Block diagram: a USB-C power input passes through protection to 3.3 V and 1.2 V regulators that feed an iCE40HX4K FPGA. The FPGA connects to a 64 Mbit SDR SDRAM, an SPI flash with a programming header, a 25 MHz oscillator and three status LEDs.",
      caption: "Simplified from the design source. The schematic has every connection.",
    },
    budgets: [
      {
        title: "Memory-line length against the limits",
        note: "Reported in the board's README and not re-run for this page. Meeting a length limit does not show the memory timing works: no controller or bitstream has run on this board.",
        unit: "mm",
        rows: [
          { label: "Address and command skew", value: 57.6, limit: 60 },
          { label: "Data-bus spread", value: 6.3, limit: 10 },
        ],
      },
    ],
  },
  "ice40-hdmi-node": {
    use: `An iCE40HX4K FPGA drives an HDMI Type-A connector through four TMDS-style pairs with 270 Ω source resistors. It is powered from 5.0 to 5.25 V on a 2-pin terminal.

**Good to know**

- The interface is DVI-style: LVCMOS33 outputs through series resistors, because the iCE40 cannot source TMDS levels. No HDMI compliance is claimed.
- The pairs are routed as independent nets, not a coupled differential interface. Of the declared impedance, pair spacing and skew, only the skew budget is met.`,
    glance: [
      ["Board", "52 × 50 mm, 6 layers, 49 nets, all routed"],
      ["FPGA", "Lattice iCE40HX4K, 144-pin package"],
      ["Video", "Four pairs to an HDMI Type-A connector through 270-ohm resistors. DVI-style, not HDMI-compliant"],
      ["Also on the board", "128 Mbit SPI flash, 25 MHz oscillator, four status LEDs, twenty test points"],
      ["Input", "5 V through a fuse, a TVS diode and a reverse-polarity stage"],
    ],
    rails: [
      { rail: "3.3 V", madeBy: "AP7361C regulator", feeds: "The 3.3 V devices on the board" },
      { rail: "1.2 V", madeBy: "TLV70012 regulator", feeds: "The FPGA core, with ferrite beads on the PLL supply" },
    ],
    diagram: {
      file: "block-diagram.svg",
      alt: "Block diagram: a 5 V input passes through protection to 3.3 V and 1.2 V regulators that feed an iCE40HX4K FPGA. The FPGA drives an HDMI Type-A connector through 270-ohm resistors, with DDC level shifters and hot-plug detect, and connects to an SPI flash, an oscillator, LEDs and test points.",
      caption: "Simplified from the design source. The schematic has every connection.",
    },
    budgets: [
      {
        title: "Skew within each video pair",
        note: "Measured against the declared 25 mm budget. This is the only requirement met: the two traces in a pair are not routed as coupled differential pairs, their spacing misses the declared 0.15 mm target, and differential impedance is not established.",
        unit: "mm",
        rows: [
          { label: "Data channel 0", value: 1.9, limit: 25 },
          { label: "Data channel 1", value: 14.51, limit: 25 },
          { label: "Data channel 2", value: 7.39, limit: 25 },
          { label: "Clock", value: 4.24, limit: 25 },
        ],
      },
    ],
  },
  "cm4-carrier": {
    use: `**Built for** interface and layout experiments around a Compute Module 4's 200-pin connector.

**Not built for** use as a product. No module was fitted, and the board was not powered.

**Good to know**

- The input is 12 V only.
- There is no signal-integrity, EMC or thermal measurement.
- The route cannot be reproduced on current Synth: its router rejects the module connector's escape.`,
    glance: [
      ["Board", "100.0 × 80.0 mm, 6 layers, 156 nets, all routed"],
      ["Module", "Raspberry Pi CM4 on two Hirose DF40C-100DS-0.4V(51) receptacles"],
      ["Input", "12 V on a 2-pin JST XH, through a 2.6 A resettable fuse, a reverse-polarity P-FET and a TVS diode"],
      ["Ports", "Gigabit Ethernet, four USB 2.0 ports on two stacked USB-A receptacles, HDMI, microSD, CAM0 and DSI0 connectors, a 40-pin GPIO header"],
      ["Power", "An LMR33640 5 V buck (3 A) and an LMR38010 3.3 V buck (1 A), with power-good sequencing"],
      ["Also on the board", "A PCF85063ATL real-time clock with a CR2032 holder, a fan header and ten test pads on the back"],
    ],
    rails: [
      { rail: "5 V", madeBy: "LMR33640 buck from the 12 V input", feeds: "The module and the 5 V ports" },
      { rail: "3.3 V", madeBy: "LMR38010 buck, after the 5 V stage is good", feeds: "The 3.3 V devices on the board" },
    ],
  },
};
