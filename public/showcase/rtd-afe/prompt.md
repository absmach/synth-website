# Prompt: PT100 4-wire RTD analog front end

A self-contained prompt for an AI agent that can read and write files and run shell commands. It builds the board shown on this page with Synth. The board, its parts and the design decisions with their reasons are in the prompt. Synth's own documentation covers the exact command options and the `.synth` syntax.

This is a cleaned version of the briefs we gave the agent: same board and decisions, with our local setup removed. It is not the exact text we ran, and a different run will not produce an identical board. The briefs asked for an AGND/DGND split with one tie point. The published board uses one GND plane instead, because the split left isolated pours on the router; the prompt below asks for the single plane.

## You need

- Synth (the `synth` command, which compiles a `.synth` file to a KiCad project), with its part registry.
- KiCad 10 (`kicad-cli`) and FreeRouting 2.4.1 with Java, which Synth's export uses to route.
- An AI model that can use Synth through its command line or its MCP server, and read manufacturer datasheets from the web.

## The prompt

You are designing a real 4-layer PT100 front end with Synth, which compiles a `.synth` source file into a deterministic KiCad project. The board will be published, so every claim you make must be true and measured. Do not call the board clean, proven or manufacturable.

Rules: edit only the `.synth` source and its placement layout file, never the generated KiCad files. The placement layout is in board millimetres and the schematic layout is in sheet millimetres; never mix them. If a part is missing from the registry, author a Tier-2 part from its datasheet; never guess pin numbers.

### The board

A 4-wire PT100 measurement front end on four copper layers, with a USB-C readout. Intended use: a bench or lab thermometer input, not an instrument and not a product.

Input: J2 is a 1x4 2.54 mm header: pin 1 F+, pin 2 S+, pin 3 S-, pin 4 F-. R_S1 and R_S2 are 1 k 0.1 %; C_D is 100 nF X7R across the pair; C_CM1 and C_CM2 are 10 nF C0G to GND; C_F is 10 nF C0G on F+. The differential corner is about 758 Hz and the common-mode corner about 15.9 kHz.

ADC: TI ADS124S08IRHBR, 24-bit delta-sigma in VQFN-32, with the internal PGA and IDAC1. IDAC1 sources 1 mA out of AIN0/F+, through the PT100 and out of F- into R_BIAS 1 k to GND, lifting the common mode to about 1.1 V. AIN1 and AIN2 are the differential sense input. Tie CLK to GND to use the internal oscillator, and give RESET a 10 k pull-up to +3V3.

Reference: TI REF5025AIDR, 2.5 V, on REFP0/REFN0 with 1 uF at its input and output. The measurement is absolute, not ratiometric: the IDAC's accuracy and drift enter the result.

Digital: Raspberry Pi RP2350A in QFN-60, a Winbond W25Q128JVSIQ QSPI flash in SOIC-8 208 mil, an ECS-120-20-33-TR 12 MHz crystal with 33 pF C0G load caps, a 3-pin SWD header and a RUN pull-up.

USB: HRO TYPE-C-31-M-12 receptacle. 5.1 k on CC1 and CC2, 27 R in series on D+ and D-, and ESD5V0B03-323 TVS diodes on D+ and D-. U5 is a TI LP5907-3.3 LDO making +3V3 from VBUS. L2 is a 600 ohm at 100 MHz ferrite bead isolating +3V3A for the ADC and the reference.

Ground: one GND plane on all four copper layers. There is no AGND/DGND split and no tie resistor. The ADC's AVSS, DGND, CLK, REFN0, REFCOM and exposed pad return to the same plane as the MCU, flash, USB and LDO. Assert in the checks that GND exists and AGND and DGND do not.

Mechanical: four M2.5 non-plated mounting holes, 2.7 mm clearance, at (6, 3.5), (39, 3.5), (6, 40.7) and (39, 40.7) mm. The outline is a plain rectangle.

Placement: the analog chain at the bottom-left, the reference and analog supply at the top-left, the MCU, flash, crystal and USB on the right, with the groups interlocking in y. Put J1 centred on the top edge, J2 and J3 on the bottom edge, and pin every part in the placement layout. Keep one relative placement entry so the floorplan is not slid by the placer.

### Checks

- `synth validate` must pass with no error. Warnings are acceptable only if you list them and their reason.
- Export with FreeRouting 2.4.1: `synth export-kicad <file> --out <dir> --router free-routing --allow-unverified-parts --validate-erc --pnp --gerbers --drill`.
- Run `kicad-cli pcb drc --severity-all --refill-zones` on the delivered board: target 0 errors, 0 warnings, 0 unconnected items.
- Run `kicad-cli sch erc --severity-all`: target 0 errors, and explain any warning that remains.
- Compare the schematic and the board pad by pad. Reopen the board in pcbnew. Check that no via sits inside a pad.

### What to write down

Report the measured size, the layer count, footprint and net counts, segment and via counts, copper length, the analog net lengths, the DRC and ERC results, and the router and its version. List what is not verified: no expert SI/PI/RF review; no metrology, calibration or error budget; the RP2350 decoupling is below the recommendation; no USB VBUS protection, no CC TVS and no controlled impedance or length matching; the USB pair is not coupled; there are no test points; the enclosure and connector fit are not checked; no fab house has seen the files; and there is no firmware. Do not present Synth's release gate as a manufacturing sign-off.
