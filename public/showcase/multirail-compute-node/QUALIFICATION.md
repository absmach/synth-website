# Qualification status: multi-rail compute node (Class C, case 4)

**Status: not a case-4 pass. This is not a completed qualification result.**
Nothing here was fabricated, powered or tested on hardware. The board's own README says it "does not claim a case-4 pass" and that the items under "Not verified by Synth" are open. This page copies that state and adds the checks that were rerun for the website.

Source: absmach/synth pull request 450 (Class C case 4), merged 2026-12-08 as commit `f4113658`. Review state: Rodney Osodo approved the merged pull request on 2026-12-08. No other reviewer is claimed. The independent PCB expert sign-off required by issue 40 is still open: none is recorded.

## A. Checked by tools

| # | Check | Result |
| --- | --- | --- |
| A1 | KiCad DRC, `kicad-cli pcb drc --severity-all --refill-zones` (10.0.8, rerun for this page, `reports/multirail_compute_node.drc.json`) | 0 errors, 7 warnings (3 `lib_footprint_mismatch`, 4 `silk_over_copper`), 0 unconnected items |
| A2 | KiCad ERC, `kicad-cli sch erc --severity-all` (10.0.8, rerun for this page, `reports/multirail_compute_node.erc.json`) | 0 errors, 2 warnings (2 `lib_symbol_mismatch`: `TPD4E05U06DQA`, `AP2112K-1.8`) |
| A3 | Routing, from the board's README | 44 nets, all routed; 520 track segments; 137 vias (135 of 0.46/0.2 mm, 2 of 0.6/0.3 mm); 1201.4 mm of track |
| A4 | `synth validate`, from the board's README | 0 errors, 40 warnings; 17 are schematic-layout findings |
| A5 | Schematic parity, from the board's README | 0 errors, 39 `net_conflict` warnings on unused pins that the board leaves without a net |
| A6 | Fab package, from the board's README | `fab/gerbers.zip` (16 files), `fab/bom.csv` (89 lines: 75 parts and 14 board features) and `fab/cpl.csv` (77 placements) exist and are listed in `SHA256SUMS` |

The Synth build that made the board is `main` `26331a6e`, per the board's README. The board package has no routing or release report, so this page publishes none.

## B. Open items

| # | Item | State |
| --- | --- | --- |
| B1 | JLCPCB DFM and BOM-matching run | Not run. The package is not claimed manufacturable. Synth's own DFM check lists 13 through-hole-to-SMD, 20 silk-to-hole, 13 silk-to-pad, 15 solder-mask-opening and 2 pad-to-pad dangers |
| B2 | `F1` (Bourns MF-MSMF110/33X) | No LCSC listing: it is a consigned part |
| B3 | Independent PCB expert sign-off (issue 40) | Open |
| B4 | 3 mm component-to-edge setback | Not met: 20 courtyards are closer than 3 mm to the outline (`J1` 0.05 mm). Meeting it needs a larger board |
| B5 | Via annular ring | 0.13 mm for the 0.46/0.2 mm vias; a 0.20 mm ring is not met |
| B6 | Thermal | `U1` junction temperature is estimated from an assumed 80 to 85 % efficiency; nothing was measured. `U3` and `U4` exceed 125 C at their rated current |
| B7 | USB-only LDO margin | At 250 mA the 3.3 V rail can drop out; treat 250 mA on `J4` as not guaranteed |
| B8 | VBUS inrush | About 30 uF is charged at attach, above the 10 uF of USB 2.0; no soft-start switch is fitted |
| B9 | Courtyard fill | 50.9 % on the top (54.1 % with the mounting-hole keepouts); Synth's own fill metric was not re-run |
| B10 | Stock and sourcing | Not firm; `L1` is at risk (one distributor lists it as discontinued); `J4` has no LCSC listing |
| B11 | Hardware | Nothing was powered, programmed or measured |

The README's "Design figures", "Layout distances" and "Sourcing" tables carry the calculations behind these rows.

## Reproduce the reports

Run in the `kicad/` folder with KiCad 10.0.8 and its footprint, symbol and 3D libraries installed:

```
kicad-cli pcb drc --severity-all --refill-zones --format json -o reports/multirail_compute_node.drc.json multirail_compute_node.kicad_pcb
kicad-cli sch erc --severity-all --format json -o reports/multirail_compute_node.erc.json multirail_compute_node.kicad_sch
(cd .. && sha256sum -c SHA256SUMS)
```
