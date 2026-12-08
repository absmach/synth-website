# Qualification status: iCE40HX4K BGA node (Class C, case 1)

**Status: Class C qualification was not achieved. This is an engineering draft.**
Nothing here was fabricated, powered or measured on hardware. The board was
reviewed by its author and by Rodney Osodo, who approved the merged change
(absmach/synth#442). No independent expert has signed off on the interface
claims, and the independent PCB review that Class C requires (absmach/synth#40)
is still open.

This is case 1 only: a BGA part escaped under the pads, with via and fanout
rules. The board has no firmware and no USB data path.

## What was checked

| Check | Result | Source |
| --- | --- | --- |
| KiCad DRC | 0 errors, 0 unconnected items, 2 warnings (1 `silk_overlap`, 1 `silk_over_copper`) | `reports/ice40_bga_node.kicad-drc.json`, KiCad 10.0.8, `--refill-zones`, run again for this page |
| KiCad ERC | 0 errors, 13 warnings (8 `lib_symbol_issues`, 5 `lib_symbol_mismatch`) | `reports/ice40_bga_node.kicad-erc.json`, KiCad 10.0.8, run again for this page |
| Routing | 31 nets, all routed; 371 track segments; 83 vias; 980.2 mm of track | Board README, measured on the board file |
| BGA escape | `escape { method underpad }` on `U1`; 18 filled and capped vias at 0.35/0.2 mm in the ball pads | Board README |
| DRC rules file | Required for a clean DRC: it scopes the 0.35 mm via and 0.075 mm ring floor to vias inside the courtyard of `U1` | Board README |
| Dog-bone escape | Does not fit: an export without `requires via_in_pad` stopped at the plane stage | Board README |
| 3.3 V budget | 226 mA total, 0.38 W in `U3`, Tj 60 degC at 25 degC ambient | Calculated from datasheet maxima in the board README |

## What is not verified

| Area | What is not verified |
| --- | --- |
| Independent sign-off | The independent PCB review required by absmach/synth#40 is still open. |
| USB data | The board has no USB data path. `J1` is a power-only USB-C input. |
| Return paths | The return-path rule is applied by the export gate, and no per-via check is recorded. |
| CC attach | No attach test on a 3 A charger was run with the CC diodes `D8` and `D9` fitted. |
| ESD level | The board is a bench programming node. No IEC 61000-4-2 level is claimed. |
| Thermal | The 3.3 V budget is calculated from datasheet figures. No temperature was measured. |
| DFM | No JLCDFM or BOM-matching run is recorded. Synth's own DFM check flags a same-net gap of 0.078 mm between `U1.A1` and a via, and three vias with a trace 0.236 to 0.242 mm from the hole. |
| Sourcing | The stock of `U1` is unclear on LCSC. Stock figures changed between page reads in 2026-11. The `D2` Lite-On datasheet was not fetched. |

## Review state of absmach/synth#442

- Rodney Osodo approved on 2026-11-25, 2026-11-26 and 2026-12-01, the last approval on the merged head.
- Earlier reviews from Rodney Osodo requested changes between 2026-11-10 and 2026-11-25. Those were addressed before the approvals.
- Sammy Oina left one comment review on 2026-11-06.

## Reproduce

Run from the repository root of absmach/synth, with `main` at the revision on the page.

```
B=qualification/class-c/ice40-bga-node
synth validate $B/ice40_bga_node.synth
kicad-cli pcb drc --severity-all --refill-zones --format json -o drc.json $B/kicad/ice40_bga_node.kicad_pcb
kicad-cli sch erc --severity-all --format json -o erc.json $B/kicad/ice40_bga_node.kicad_sch
(cd $B && sha256sum -c SHA256SUMS)
```

The board's own `README.md`, `PROMPT.md` and `SHA256SUMS` are in absmach/synth under `qualification/class-c/ice40-bga-node/`. `SHA256SUMS` in this folder is the hash list of the files published here.
