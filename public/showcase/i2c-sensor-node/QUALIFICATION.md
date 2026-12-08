# Qualification matrix: I2C sensor node (Class A, case 2)

**Status: engineering draft. This is not a completed qualification result.**
Nothing here was fabricated or powered. Section A lists what Synth or KiCad checked and the evidence. Section B lists what the checks do not prove. The facts come from the board's own README in absmach/synth and from the KiCad runs made for this page.

The board is `qualification/class-a/i2c-sensor-node/` in absmach/synth as merged by pull request #268 and last changed by df23af47 (a part number edit in the BOM). The source, layout, KiCad project and BOM published here are byte-identical to that folder on `main` f4113658. The 3D model, STEP file, render, copper-layer SVGs and schematic SVG are made from the published board with KiCad 10.0.8. The DRC and ERC reports were rerun with KiCad 10.0.8 for this page.

## Review state

- Pull request #268 was approved by Sammy Kerata Oina (SammyOina) on 2026-11-04 and merged the same day.
- The board's README records a PCB review sign-off by JeffMboya, the pull request author, on 2026-11-04. It covers the fabrication package, which is not published on this page.
- No hardware or SI/PI review is recorded.

## Reproduce

The reports were produced with these tools, from the board's README and the routing report:

- Synth built from `0ceb7b8071d40edadc0fff36584922d6f8c3f917` (the final exports; `synth --version` prints `synth-cli 0.1.1`).
- KiCadRoutingTools `9399bfb29e072bfe60b10d9cdae20c274fc2a17a`, run with the strict-size policy.
- KiCad 10.0.6 for the reports in the board's own folder; KiCad 10.0.8 for the DRC and ERC reports published here.

The routing report has no `source_revision` field, so the Synth build above comes from the README, not from the report.

```sh
kicad-cli pcb drc --severity-all --refill-zones --format json \
  -o reports/i2c_sensor_node.drc.json kicad/i2c_sensor_node.kicad_pcb
kicad-cli sch erc --severity-all --format json \
  -o reports/i2c_sensor_node.erc.json kicad/i2c_sensor_node.kicad_sch
sha256sum -c SHA256SUMS
```

Configure KiCad's footprint and symbol library tables first. Without them, DRC reports a library warning for every footprint and ERC reports one for every symbol. Directory prefixes were removed from the paths in `reports/i2c_sensor_node.routing.json`.

## Section A: what was checked

| ID | Check | Evidence | Result |
| --- | --- | --- | --- |
| A1 | The source validates and exports | Routing report | State `routed`, `fabrication_ready` true, 0 blocking reasons |
| A2 | Every net is connected | `reports/i2c_sensor_node.routing.json` | 35 of 35 nets connected, 0 open |
| A3 | KiCad DRC on the published board | `reports/i2c_sensor_node.drc.json`, KiCad 10.0.8 | 0 errors, 0 unconnected items, 57 warnings: 55 `lib_footprint_mismatch` and 2 `track_dangling` |
| A4 | KiCad ERC on the published schematic | `reports/i2c_sensor_node.erc.json`, KiCad 10.0.8 | 0 errors, 1 warning: `pin_to_pin` on U3 pin 5 |
| A5 | Parts in the bill of materials | `kicad/bom.csv` | 57 parts, including the two mounting holes |
| A6 | Copper in the published board | Counted in `kicad/i2c_sensor_node.kicad_pcb` | 422 track segments, 142 vias (139 of 0.6 mm and 3 of 0.46 mm, all 0.2 mm drill) |
| A7 | Outline | Edge.Cuts bounds, from the SVG export | 83.97 x 49.96 mm, 2 layers |
| A8 | Return-via advisories | Routing report `advisories` | 12 layer changes with no ground return via within 1.53 mm; all on nets whose class declares `edge_rate slow` |

Notes on the results:

- The 55 `lib_footprint_mismatch` warnings are footprints whose silkscreen differs from the library copy. The board's README states that pads, courtyard and fabrication outline are identical to the library file (`reports/footprint_diff.txt`).
- The 2 `track_dangling` warnings are dead-end branches near U2 (nets `GPIO_PB9_MCU` and `GPIO_PA4_MCU`) that join nothing.
- The U3 `pin_to_pin` warning is the SDO pin tied to ground to select I2C address 0x76. KiCad's symbol types the pin bidirectional.
- The routing report says 423 segments and 82 vias. The published board file holds 422 segments and 142 vias. The README says the exporter's repair passes add ground vias. This page has not reconciled the two counts.
- The routing report records `engine_policy_verdict: rejected` next to `fabrication_ready: true`. The router's strict-size policy rejected 3 features below the requested size, and Synth then checked the delivered board itself (connectivity, the 0.127 mm process floor, KiCad DRC, the return-via rule).

## Section B: what no check here proves

| ID | Open item | State |
| --- | --- | --- |
| B1 | Fabrication and assembly | Not fabricated. The board's README records a JLCPCB DFM run and a quote on 2026-11-04 with no order placed; those files are not published here |
| B2 | Hardware behavior | Not tested on hardware: no power-up, I2C, SWD or UART test |
| B3 | Narrow copper at U2 | 28 track segments of 0.127 mm (26.5 mm in all) at the pads of U2, below their class width. The README gives 0.53 A capacity at a 10 C rise for 0.127 mm of 1 oz copper against a 100 mA budget |
| B4 | AMS1117 thermal | The supported load is 100 mA: 0.17 W and a 15.3 C rise at the datasheet's thetaJA of 90 C/W. 300 mA is the part's ceiling and is not a supported load |
| B5 | Zener clamps | The zener leakage and clamp figures come from distributor listings, not an opened datasheet |
| B6 | Return paths | The 12 advisories are accepted by the board's own review. No SI measurement or simulation exists |
| B7 | Surge | D4 clamps at 10.3 V maximum per distributor listings. The board is not surge-tested |
| B8 | Exports differ in bytes | Three exports of the same inputs give a byte-identical schematic, project, symbols, BOM and unrouted board. The routed board differs by random ids and is equal after they are masked |
| B9 | Parts and sourcing | Every part carries a review record by JeffMboya in the board's registry files. No independent sourcing review is recorded |
