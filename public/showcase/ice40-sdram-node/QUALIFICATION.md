# Qualification status: iCE40 SDR SDRAM node (Class C, case 2)

**Status: Class C qualification was not achieved. This is an engineering draft, not a qualification result.**
The independent expert review that Class C needs (Synth issue #40) is still open. Nothing here was fabricated, powered or measured on hardware.

This board claims case 2 of Class C for the routing of the memory lines only: length, skew and impedance of an SDR SDRAM bus. It is single data rate, so it has no DQS strobe, no differential pair and no DDR claim. No controller or bitstream has run on the board, so setup, hold and 143 MHz operation are not claimed.

## Review state of the merged board

- Source: absmach/synth#446, merged 2026-11-30, `qualification/class-c/ice40-sdram-node/`.
- Last board commit: `26b113f4`. Published files are copies of that folder at Synth `main` `f4113658`.
- GitHub review: rodneyosodo approved the pull request on 2026-11-26 and it was merged. He had requested changes on earlier revisions.
- No independent PCB or signal-integrity expert has signed the interface claims.

## What was run for this page

KiCad 10.0.8 on the published board, with `--refill-zones` for DRC. The reports are in `reports/`.

| Check | Result | Record |
| --- | --- | --- |
| KiCad DRC | 0 errors, 1 warning, 0 unconnected items | `reports/ice40_sdram_node.kicad-drc.json` |
| KiCad ERC | 0 errors, 18 warnings | `reports/ice40_sdram_node.kicad-erc.json` |

- The DRC warning is a `via_dangling` on a `CRESET_B` via.
- The ERC warnings are 17 `lib_symbol_issues` and 1 `lib_symbol_mismatch`.
- These match the numbers in the board's own README.
- No Synth release-gate record and no routing report is published for this board.

## Figures from the board's README

These come from the board's README in the Synth repository. They were not rerun for this page, except the counts under "Counted on the file".

| Item | Value |
| --- | --- |
| Outline | 70.0 x 61.0 mm, six copper layers |
| Stackup | JLCPCB JLC06161H-3313 |
| Address and command skew | 57.6 mm against a 60 mm limit |
| Longest address or command net | `SD_RAS`, 68.6 mm against an 80 mm limit |
| Data bus spread | 6.3 mm against a 10 mm limit |
| `SDCLK` impedance | 49.8 ohm, closed-form microstrip estimate, not a field solve |
| `U1` junction temperature | 61 degC at 25 degC ambient, 106 degC at 70 degC (calculated) |
| 3.3 V total load | 196.5 mA, without the FPGA's dynamic current |

Counted on the file: 913 track segments, 197 vias and 85 footprints in `kicad/ice40_sdram_node.kicad_pcb`.

## Not verified

- Interface timing: no controller or bitstream has run on the board.
- Return paths: three of the four clock-group vias are farther from a ground via than the 0.8 mm fast-net window, and the export lists 115 return-via advisories.
- 3.3 V budget: the FPGA's dynamic current depends on the bitstream and is not counted. The core and I/O figures are startup peaks.
- Surge: in a sustained over-voltage the regulator input sees about 6.8 V, 0.3 V over its rating. The pulse rating of `R_SURGE` was not read.
- SDRAM figures: read from a mirror copy of the ISSI datasheet, so check them against ISSI's own copy.
- Class skew check `E-SYNTH-DRC-019`: not run by Synth's export gate.
- Routing engine policy verdict: `rejected`. Its counters differ from the counts measured on the board.
- Synth validate reports `W-SYNTH-THERMAL-001` on `Q2`, which applies a generic package rating to an LED switch.
- Fabrication: no JLCPCB DFM or BOM-matching run is recorded for the Gerber package. Stock is not firm.

## Files

- `ice40_sdram_node.synth` and `ice40_sdram_node.placement.layout.toml`: the source and the placement.
- `kicad/` and `models/`: the KiCad project and the part 3D models. The board's 85-part BOM with sourcing status is `bom.csv`.
- The Gerber package and the pick-and-place file are in the Synth repository under `qualification/class-c/ice40-sdram-node/fab/`, not here.
