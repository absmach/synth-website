// What each board page adds beyond the board's own data: a category, a piece of the .synth source, and what the checks and reviews turned up.
// Every statement in `found` comes from the board's README in the Synth repository.
export interface Extras {
  category: "Power" | "USB and serial" | "Sensing and control" | "FPGA" | "Compute";
  /** One group of the .synth file, shown as the source behind one boxed section of the schematic. */
  excerpt: { file: string; group: string };
  found: string[];
}

export const categories: Extras["category"][] = ["Power", "USB and serial", "Sensing and control", "FPGA", "Compute"];

export const extras: Record<string, Extras> = {
  "usb-uart": {
    category: "USB and serial",
    excerpt: { file: "usb_uart.synth", group: "RS485 UART0" },
    found: [
      "The exported schematic used to tie RXD1_MCU to MODEM_IDLE through a label on a crossing wire. Synth's exporter now keeps that label off other nets' wires, and the schematic check is clean.",
      "KiCad flagged the J1 courtyard 0.01 mm from the board edge. The connector's shell face sits 0.50 mm inside the edge, so only the courtyard margin is that small.",
    ],
  },
  buck: {
    category: "Power",
    excerpt: { file: "buck.synth", group: "BUCK" },
    found: [
      "A review found that the SMBJ30A clamps at 48.4 V, above the first regulator's 38 V absolute maximum. The board uses the LMR38010, rated 85 V, instead.",
      "A twin file, buck_neg_fb_sw.synth, takes feedback from the switch node. Synth's feedback rule must reject it, and it does (E-SYNTH-POWER-011).",
    ],
  },
  "protected-power-entry": {
    category: "Power",
    excerpt: { file: "protected_power_entry.synth", group: "LOAD SWITCH AND 3V3" },
    found: [],
  },
  "irrigation-controller": {
    category: "Sensing and control",
    excerpt: { file: "irrigation_controller.synth", group: "VALVE 1" },
    found: [
      "The board departs from its prompt in five places, each with a reason in the notes: the AP63203 replaces the MP2307, which is not recommended for new designs; a bidirectional SMAJ13CA TVS; a PH supply connector that cannot be cross-mated with the XH valve connectors; self-protected ZXMS6004DGQ valve switches instead of AO3400A with shunt sensing, because a firmware trip cannot protect against a hard short; and the LTR-303ALS-01 light sensor, because no verified registry part exists for the APDS-9301.",
    ],
  },
  "i2c-sensor-node": {
    category: "Sensing and control",
    excerpt: { file: "i2c_sensor_node.synth", group: "I2C SENSING" },
    found: [
      "The router's own strict-size policy rejected three features below the size their net class asks for. Synth then checked the delivered board itself: connectivity (35 of 35 nets), the 0.127 mm process floor, KiCad DRC and the return-via rule. It passes all of them.",
    ],
  },
  "multirail-compute-node": {
    category: "Compute",
    excerpt: { file: "multirail_compute_node.synth", group: "BUCK 3V6" },
    found: [
      "Synth's own DFM check flagged 0.100 mm USB-C mask slivers, at or below JLCPCB's rules. F1 has no LCSC listing, so it is a consigned part.",
    ],
  },
  "ice40-bga-node": {
    category: "FPGA",
    excerpt: { file: "ice40_bga_node.synth", group: "1V2 LDO" },
    found: [
      "A dog-bone escape does not fit under the 0.8 mm BGA. An export without via-in-pad stopped at the plane stage with no legal stitching-via position, so the source declares `requires via_in_pad`.",
      "KiCad's DRC reports via_diameter and annular_width errors on the 18 via-in-pad vias unless the board's rules file, which lowers the floors inside U1's courtyard only, sits beside the board.",
    ],
  },
  "ice40-sdram-node": {
    category: "FPGA",
    excerpt: { file: "ice40_sdram_node.synth", group: "SDRAM" },
    found: [
      "`synth validate` flags D3 and D4 as an obsolete registry part (E-SYNTH-COMP-005). The registry's replacement names the same LTST-C190KGKT LED, so the board is unchanged.",
    ],
  },
  "ice40-hdmi-node": {
    category: "FPGA",
    excerpt: { file: "ice40_hdmi_node.synth", group: "CONFIG FLASH" },
    found: [
      "An export without `requires via_in_pad` leaves +3V3 open at U3 pin 131 and does not release (absmach/synth#512), so the source declares it.",
    ],
  },
  "ble-node": {
    category: "Sensing and control",
    excerpt: { file: "ble_node.synth", group: "nRF52840 MCU" },
    found: [
      "The antenna pi-network uses evaluation-board values and must be re-tuned on this PCB; the XC2 layer change has no adjacent ground return via.",
      "C_AM2, the antenna pi shunt, stays unpopulated until VNA tuning sets its value.",
    ],
  },
  "rtd-afe": {
    category: "Sensing and control",
    excerpt: { file: "rtd_afe.synth", group: "ADC" },
    found: [
      "The reference is absolute, so IDAC accuracy and drift limit the measurement unless the firmware calibrates them; that trade is deliberate and recorded as an open accuracy item.",
      "C_D is X7R because no stocked 0603 C0G 100 nF exists; the common-mode capacitors are C0G, so differential-to-common-mode conversion stays small.",
    ],
  },
  "cm4-carrier": {
    category: "Compute",
    excerpt: { file: "cm4_carrier.synth", group: "CM4 MODULE" },
    found: [
      "The simulated checks are resistor networks only; no regulator has a SPICE model, so power-up sequencing is designed in, not simulated.",
      "The custom 3D models for the jacks, sockets and module connectors came from EasyEDA/LCSC and the USB-A manufacturer; their offsets were checked by eye on renders, not measured.",
    ],
  },
  "din-io": {
    category: "Sensing and control",
    excerpt: { file: "din_io.synth", group: "MCU" },
    found: [
      "The DFM run reports 502 findings including THT-to-SMD clearance dangers; JLCPCB's own DFM was not run, so manufacturability is not claimed from it.",
      "Four parts have no reviewer, so the fab export needed --allow-unverified-parts.",
    ],
  },
  "estop-negative": {
    category: "Sensing and control",
    excerpt: { file: "estop_baseline.synth", group: "RELAYS" },
    found: [
      "The baseline passes source and DRC gates, while the same board with a SIL claim is rejected (E-SYNTH-CLAIM-001) and the experimental variant is recorded untrusted — the gate, not the routing, is what this fixture tests.",
      "There is no programming header, so the source waives the programming-pin gate on U1 and U2 for the bench fixture.",
    ],
  },
};
