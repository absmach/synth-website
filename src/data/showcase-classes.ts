// Synth qualifies boards in four classes, A to D, four boards each. They are Synth's own scale, not IPC performance classes.
// Each sentence follows the class's tracking issue in the Synth repository.
export const classes = {
  A: "Low-speed embedded boards that can be fabricated without hidden expert cleanup: a microcontroller, a sensor node, protected power entry.",
  B: "Mixed-signal and RF peripheral boards: switching regulators, precision analog front ends, USB and Ethernet, with the high-speed and RF limits stated.",
  C: "Dense and high-speed digital boards: BGA escape routing, memory and HDMI-class interfaces, multi-rail compute.",
  D: "Complex systems: Linux compute carriers and multi-board designs, with every unsupported safety or reliability claim rejected or marked experimental.",
} as const;
