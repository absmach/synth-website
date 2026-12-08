# Qualification record: protected power hub (Class A, case 3)

**Status: engineering draft. This is not a completed qualification result.**
Nothing here was fabricated, powered or measured on hardware. This file restates what the
board's own package in absmach/synth (qualification/class-a/protected-power-entry/) records,
and what it does not. It adds no new measurement.

## Review state

- The board was merged in absmach/synth#269 on 2026-11-04, by SammyOina.
- GitHub shows no approving review on that pull request. The only formal review
  (SammyOina, 2026-10-29) requested changes, and the review comments up to 2026-11-04
  requested further changes (final-package regeneration and STEP geometry). The author replied with new commits; no later review is recorded.
- The board's README records a PCB review sign-off by JeffMboya, 2026-11-04, who is
  also the author. It is the author's own sign-off, not an independent review.
- Every part in the package's user registry is recorded as reviewed by JeffMboya.
  The generic passives have no manufacturer part number.

## What the package records

| Item | Result | Source |
|---|---|---|
| Outline | 114.9 x 76.0 mm, two layers, 84 parts (70 excluding four holes and ten test points) | README |
| Routing | 34 of 34 nets connected, 0 open; 288 segments, 44 vias, 873.4 mm of track | reports/protected_power_entry.routing.json, reports/delivered_board_counts.json |
| KiCad DRC | 0 errors, 0 unconnected, 80 lib_footprint_mismatch warnings (silkscreen cut back from pads and vias; pads, courtyard and fab outline match the library) | reports/protected_power_entry.kicad-drc.json, reports/footprint_diff.txt |
| KiCad ERC | 0 errors, 2 warnings (Q1 symbol not in KiCad's library; BUCK_EN label on a wire of its own net) | reports/protected_power_entry.kicad-erc.json |
| Return path | 1 non-blocking advisory: +12V_PROT changes layer 2.69 mm from the nearest ground via | routing report, README |
| STEP model | 80 components match the 80 footprints with a body; positions match to 0.0000 mm | reports/step_verify.txt |
| Input protection | SMAJ13A: 13.0 V standoff against a 12.6 V maximum input; 21.5 V clamp at 18.6 A against the MP2307 23 V recommended input and 26 V absolute maximum | README |
| JLCPCB DFM | The package's own run on 2026-11-04 reports 0 Danger items (not re-run for this page) | README |

Tool versions in the package: KiCad 10.0.6 for DRC and ERC, Synth commit 7d418281 for the
final exports, KiCadRoutingTools 9399bfb2.

## Not verified

- No hardware test, no thermal measurement, no surge test.
- The AMS1117 envelope (0.35 A, 0.60 W, 71 C ambient) is arithmetic from datasheet values.
- The MP2307 feedback result (5.01 V) is arithmetic from the datasheet reference.
- The DRC and ERC reports were not re-run for this page. The 3D model, render, layer SVGs
  and schematic SVG were made from the merged board with KiCad 10.0.8.
- The package was exported with a board-local registry copy of the TPS22918 part.
  The current Synth registry entry differs (it names no KiCad symbol and types the CT pin as output). The board was not
  re-exported with it.
- A JLCPCB quote and BOM match were recorded in the package on 2026-11-04. No order was placed.
  Three radial electrolytics and the header are hand-fitted parts.
- This page has no independent review.

## Files

The Gerber, drill, pick-and-place, orderable BOM, user registry, reproduction scripts and the
agent trace stay in absmach/synth. They are not copied here.
