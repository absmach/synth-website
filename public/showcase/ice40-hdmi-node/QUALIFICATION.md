# Qualification status: iCE40HX4K HDMI (DVI-style TMDS) node

**Status: Class C qualification was not achieved. This is an engineering draft.**
Nothing here was fabricated, powered or tested on hardware. No independent expert has signed off the interface claims, and the independent PCB review required by synth#40 is still open. The board's own README, which this file follows, says what is not met. This board is "Class C, case 3": the board declares impedance, pair spacing and skew for its TMDS pairs, and the delivered copper is measured against those declarations.

## Source of the facts

- Board, sidecar, KiCad project, Gerber package and BOM: `qualification/class-c/ice40-hdmi-node/` in absmach/synth, as merged by synth#448 (merge commit `6fe60b09`, 2026-12-02). The files in this folder match `main` at `f4113658`.
- Figures in sections A and B come from that README, except the DRC and ERC counts, which were re-run for this page (below).
- Reviews: synth#448 was approved on GitHub by `rodneyosodo` (last approval 2026-12-02). A GitHub approval of a pull request is not an independent expert sign-off.

## A. Checked by tools

| # | Claim | Evidence | Result |
| --- | --- | --- | --- |
| A1 | No KiCad DRC error | `kicad-cli pcb drc --severity-all --refill-zones`, KiCad 10.0.8, `reports/ice40_hdmi_node.kicad-drc.json` | 0 errors, 0 unconnected items, 5 warnings: 3 `silk_overlap` and 2 `silk_over_copper` (reference text) |
| A2 | No KiCad ERC error | `kicad-cli sch erc --severity-all`, KiCad 10.0.8, `reports/ice40_hdmi_node.kicad-erc.json` | 0 errors, 26 warnings: 19 `lib_symbol_issues`, 5 `lib_symbol_mismatch`, 2 `pin_to_pin` (`CBSEL0`, `CBSEL1`, tied to ground on purpose) |
| A3 | Every net is routed | KiCadRoutingTools, per the board's README | 49 of 49 nets; 780 track segments and 164 vias (counted in the PCB file for this page); 1306.1 mm of track |
| A4 | Skew budget | Sums of track segments, per the README | 25 mm declared, met on all four lanes; worst is `D1` at 14.51 mm |
| A5 | Return vias | Per the README | Distances 0.63 to 4.70 mm, all inside the 6 mm window of `W-SYNTH-DRC-016` |
| A6 | Gerbers plotted from refilled zones | `fab/gerbers.zip` | 18 files in the zip |

## B. Not met or not verified

| # | Area | State |
| --- | --- | --- |
| B1 | Pair spacing | Not met. The median gap between the legs is 0.91 to 2.01 mm, wider than the declared 0.15 mm gap (synth#447) |
| B2 | Coupling | Not met. The pairs are routed as independent nets on different layers, not as coupled pairs |
| B3 | Impedance | Not met. Only an analytic microstrip estimate for an outer layer is given: 54.5 ohm single-ended, 96.7 ohm differential |
| B4 | HDMI compliance | None is claimed. The interface is DVI-style: LVCMOS33 outputs through 270 ohm resistors, because the iCE40 cannot source TMDS levels |
| B5 | Sustained over-voltage | While `D1` holds the rail near 7.0 V until `F1` opens, the regulator input is about 6.75 V, 0.25 V over its 6.5 V rating |
| B6 | `R_SURGE` pulse rating | The 5.8 A, 60 ns event is not checked against the resistor's pulse-load curve |
| B7 | Back-drive | A powered sink back-powers the FPGA banks through the 270 ohm resistors when the board is off. Do not connect a powered sink to an unpowered board |
| B8 | Fabrication checks | No JLCPCB DFM or BOM-matching run is recorded. Synth's own DFM check flags 7 pad-to-pad dangers, mask slivers at `D8` and 8 through-hole shield pads of `J2` under its 2.1 mm minimum |
| B9 | Build | The board, Gerbers and fab files come from PR #545 build `a81ec372` with a hand-written placement sidecar and KiCadRoutingTools v0.24.2; a plain `main` build has not been run on this sidecar |
| B10 | Independent sign-off | Open. No independent expert has reviewed the interface claims |
