// What each board's page says about where it stands, in plain words: a status, what was checked and what is still open.
// Every line comes from the board's README in the Synth repository. Keep internal labels (case numbers, ticket numbers) out of this file.
export interface BoardStatus {
  /** Synth qualification class of the board. */
  cls: "A" | "B" | "C" | "D";
  /** Short label for the home page card. */
  label: string;
  /** One or two sentences on the board's page: where the board stands and what review it has had. */
  status: string;
  checked: string[];
  open: string[];
}

export const statuses: Record<string, BoardStatus> = {
  "usb-uart": {
    cls: "B",
    label: "Synth Class B engineering draft",
    status:
      "A routed design that passes the KiCad checks. It has not been built, powered or measured, and Synth Class B qualification is not claimed as complete.",
    checked: [
      "KiCad design-rule check: 0 errors, 0 warnings, all 26 nets connected.",
      "KiCad schematic check: 0 violations.",
    ],
    open: [
      "The RS-485 side has no surge protection and no common-mode choke.",
      "The USB pair is not impedance-controlled.",
      "Part availability and JLCPCB assembly were not checked.",
    ],
  },
  buck: {
    cls: "B",
    label: "Synth Class B engineering draft",
    status:
      "A routed design that passes the KiCad checks. It has not been built, powered or measured, and Synth Class B qualification is not claimed as complete.",
    checked: [
      "KiCad design-rule check: 0 errors and all 13 nets connected. The 25 warnings are library footprint differences.",
      "KiCad schematic check: 0 violations.",
    ],
    open: [
      "No thermal result for the regulator's exposed pad.",
      "Filter stability and power-good behaviour are not verified.",
      "The via-in-pad under the regulator needs filled and capped vias, and no fab has confirmed it.",
    ],
  },
  "irrigation-controller": {
    cls: "A",
    label: "Synth Class A engineering draft",
    status:
      "A routed design that passes the KiCad checks and was approved by Rodney Osodo. It has not been built or measured, and Synth Class A qualification is not claimed as complete. Its export is marked not for fabrication until a person reviews two library parts.",
    checked: [
      "KiCad design-rule check: 0 errors, 0 unconnected items, 6 silkscreen warnings.",
      "KiCad schematic check: 0 violations.",
      "Bill of materials: 75 of 76 parts sourced; the fuse is consigned.",
    ],
    open: [
      "Two library parts, the TPS2553 load switch and the F1 fuse, have no recorded reviewer.",
      "The buck inductor and crystal sit farther from their pins than the placement floors.",
      "Input protection holds only for a 12 V supply within 5 % and a surge of at most 14 A. Nothing was surge-tested.",
    ],
  },
  "protected-power-entry": {
    cls: "A",
    label: "Synth Class A engineering draft",
    status:
      "A routed design that passes the KiCad checks. It has not been built or measured, and Synth Class A qualification is not claimed as complete. The board's README records the PCB review sign-off; the merged pull request has no formal GitHub approval.",
    checked: [
      "KiCad design-rule check: 0 errors, all 34 nets connected. The 80 warnings are library footprint differences.",
      "KiCad schematic check: 0 errors, 2 warnings.",
    ],
    open: [
      "Input protection is datasheet-only: 12.6 V maximum input and a surge of at most 18.6 A. Nothing was surge-tested.",
      "Buck stability, ripple and load response were not computed or measured.",
      "The router's layout is not deterministic: repeat exports give different routed files.",
    ],
  },
  "i2c-sensor-node": {
    cls: "A",
    label: "Synth Class A design qualified",
    status:
      "Passed Synth Class A design qualification: routing, design-rule and schematic checks, fabrication and assembly checks, sourcing, PCB review and mechanical review. It has not been built or tested on hardware.",
    checked: [
      "KiCad design-rule check: 0 errors, 0 unconnected items, 57 warnings that the README accepts one by one.",
      "KiCad schematic check: 0 errors, 1 warning (an intentional address strap).",
      "JLCPCB design check: 0 danger findings. 54 of 55 placed parts matched by part number; no order placed.",
    ],
    open: [
      "Bring-up on hardware has not been run.",
      "JLCPCB's placement preview differs from the placement file KiCad writes. JLCPCB confirms placement after an order.",
      "The 3.3 V regulator is supported at 100 mA only.",
    ],
  },
  "multirail-compute-node": {
    cls: "C",
    label: "Synth Class C engineering draft",
    status:
      "A routed design that passes the KiCad checks and was approved by Rodney Osodo. Synth Class C qualification is not complete: the JLCPCB design check was not run, and the README records no independent PCB expert sign-off.",
    checked: [
      "KiCad design-rule check: 0 errors, 7 warnings, 0 unconnected items.",
      "KiCad schematic check: 0 errors, 2 warnings.",
      "All 44 nets routed on four layers.",
    ],
    open: [
      "No JLCPCB design check or bill-of-materials match was run.",
      "The input fuse is consigned, and stock is not firm for two parts.",
      "On USB power alone the 3.3 V rail can drop out at the full 250 mA.",
    ],
  },
  "ice40-bga-node": {
    cls: "C",
    label: "Synth Class C engineering draft",
    status:
      "A routed design that passes the KiCad checks. The author reviewed it and Rodney Osodo approved the merged change. Synth Class C qualification was not achieved: the README records no independent expert sign-off on the interface claims.",
    checked: [
      "KiCad design-rule check: 0 errors, 2 silkscreen warnings, with the project's rules file beside the board.",
      "KiCad schematic check: 0 errors, 13 library warnings.",
      "All 31 nets connected; the 18 vias under the FPGA are via-in-pad.",
    ],
    open: [
      "The via-in-pad needs filled and capped vias, and no fab has confirmed it.",
      "No JLCPCB design check or bill-of-materials match was run.",
      "No attach test on a 3 A charger was run.",
    ],
  },
  "ice40-sdram-node": {
    cls: "C",
    label: "Synth Class C engineering draft",
    status:
      "A routed design that passes the KiCad checks and was approved by Rodney Osodo. Synth Class C qualification was not achieved: no controller has run on the board, and the README records no independent expert sign-off on the memory interface.",
    checked: [
      "KiCad design-rule check: 0 errors, 1 warning, 0 unconnected items.",
      "KiCad schematic check: 0 errors, 18 library warnings.",
      "Memory-line skew 57.6 mm against a 60 mm limit, from the board's README.",
    ],
    open: [
      "No controller or bitstream has run, so timing at 143 MHz is not claimed.",
      "Synth's export gate did not run the skew check.",
      "No JLCPCB design check or bill-of-materials match was run.",
    ],
  },
  "ice40-hdmi-node": {
    cls: "C",
    label: "Synth Class C engineering draft",
    status:
      "A routed design that passes the KiCad checks and was approved by Rodney Osodo. Synth Class C qualification was not achieved: only the skew budget is met, and no HDMI compliance is claimed.",
    checked: [
      "KiCad design-rule check: 0 errors, 0 unconnected items, 5 silkscreen warnings.",
      "KiCad schematic check: 0 errors, 26 library warnings.",
      "Skew: within the 25 mm budget on all four lanes.",
    ],
    open: [
      "Pair spacing, coupling and impedance are not met.",
      "The interface is DVI-style, not certified HDMI.",
      "A powered display can back-power the FPGA while the board is off.",
    ],
  },
  "cm4-carrier": {
    cls: "D",
    label: "Synth Class D engineering draft",
    status:
      "An experimental carrier, routed and clean in the KiCad design-rule check. It has not been built, powered or tested, and no module was fitted. Synth Class D qualification is not claimed: the simulation, signal-integrity, EMC, thermal, mechanical and fabrication reviews are open.",
    checked: [
      "KiCad design-rule check: 0 errors, 0 warnings, 0 unconnected items, all 156 nets connected.",
      "KiCad schematic check: 0 errors, 2 warnings.",
      "Regulator enable and feedback networks simulated: 5 pass, 0 fail.",
    ],
    open: [
      "No signal-integrity, EMC or thermal result, and no module was fitted.",
      "Synth's fabrication check is incomplete, and the route cannot be reproduced on current Synth.",
      "Sourcing is incomplete: 33 BOM lines have no LCSC number.",
    ],
  },
};
