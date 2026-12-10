// Per-sheet schematic images, for boards whose schematic has more than one sheet.
// Each file is in public/showcase/<slug>/schematic/. The page shows them as tabs beside the all-sheets image.
export interface SchematicSheet {
  label: string;
  file: string;
}

export const sheets: Record<string, SchematicSheet[]> = {
  "irrigation-controller": [
    { label: "MCU", file: "schematic/sheet-mcu.svg" },
    { label: "Buck 3.3 V", file: "schematic/sheet-buck-3v3.svg" },
    { label: "Valve 1", file: "schematic/sheet-valve-1.svg" },
    { label: "Valve 2", file: "schematic/sheet-valve-2.svg" },
    { label: "Soil 1", file: "schematic/sheet-soil-1.svg" },
    { label: "Soil 2", file: "schematic/sheet-soil-2.svg" },
    { label: "Flow", file: "schematic/sheet-flow.svg" },
    { label: "I2C sensors", file: "schematic/sheet-i2c-sensors.svg" },
    { label: "LEDs", file: "schematic/sheet-leds.svg" },
    { label: "Test points", file: "schematic/sheet-test-points-and-mounting.svg" },
  ],
  "ice40-hdmi-node": [
    { label: "Rails", file: "schematic/rails.svg" },
    { label: "FPGA", file: "schematic/fpga.svg" },
    { label: "Configuration flash", file: "schematic/config-flash.svg" },
    { label: "HDMI", file: "schematic/hdmi.svg" },
    { label: "Status", file: "schematic/status.svg" },
  ],
  "ice40-sdram-node": [
    { label: "FPGA", file: "schematic/sheet-fpga.svg" },
    { label: "SDRAM", file: "schematic/sheet-sdram.svg" },
    { label: "Series termination", file: "schematic/sheet-series-termination.svg" },
    { label: "FPGA clock", file: "schematic/sheet-fpga-clock.svg" },
    { label: "Configuration", file: "schematic/sheet-configuration.svg" },
    { label: "3.3 V rail", file: "schematic/sheet-3v3-rail.svg" },
    { label: "1.2 V core rail", file: "schematic/sheet-1v2-core-rail.svg" },
    { label: "Status LEDs", file: "schematic/sheet-status-leds.svg" },
    { label: "Test points", file: "schematic/sheet-test-points.svg" },
    { label: "Mechanical", file: "schematic/sheet-mechanical.svg" },
  ],
};
