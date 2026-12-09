# Prompt: BLDC power stage

A self-contained prompt for an AI agent that can read and write files and run shell commands. It builds the board shown on this page with Synth. The board, its parts and the design decisions with their reasons are in the prompt. Synth's own documentation covers the exact command options and the `.synth` syntax.

This is a cleaned version of the brief we gave the agent, with our local setup removed. It is not the exact text we ran, and a different run will not produce an identical board. The board comes from an open, unmerged Synth branch, so the files and the design may still change.

## You need

- Synth with its MCP server and part registry.
- KiCad 10 (`kicad-cli`).
- A router. This board was placed by RePlAce and routed with KiCadRoutingTools; it does not use FreeRouting.
- An AI model that can call Synth through MCP, read manufacturer datasheets and place parts on a board.

## The prompt

Using the Synth MCP server, design a complete, manufacturable four-layer BLDC motor power stage for JLCPCB, 90 x 66 mm: a 24 V 10 A input through a P-FET (IRF4905) reverse-polarity stage, an SMBJ30A TVS and 470 uF bulk capacitance, three half bridges of BSC030N08NS5 N-FETs driven by three IR2101 high/low-side gate drivers, 5 mOhm low-side shunts read by MCP6022 gain-40 amplifiers, an overcurrent comparator on all three phases that drives FAULT_N and turns the gate-driver supply off in hardware, and an LMR38010 12 V buck from the bus for the gate drivers and the control board. Bring the three phases out on screw terminals, and connect the control board through a 2x10 board-to-board header carrying the six gate-drive lines, three current-sense lines, bus and 12 V sense, GATE_EN, FAULT_N, 12 V and ground. Give the 12 V rails their own net class with 0.3 mm clearance, put test points on the back side, place the connectors on the edges, and group the schematic by function.

## Checks

- `synth validate` and `synth dump-ir` must finish with no error. Warnings are acceptable only if every one is triaged and its reason recorded.
- Route with KiCadRoutingTools on the four-layer JLCPCB stackup. The board declares `requires via_in_pad` and the `jlc-filled-via` manufacturer profile.
- Run `kicad-cli pcb drc --severity-all --refill-zones`: record every error and warning, including silkscreen and dangling-track warnings.
- Run `kicad-cli sch erc --severity-all`: record every finding and its disposition.
- Simulate the gate dead time, the bootstrap hold-up, the overcurrent trip range and the 12 V buck ripple. These are sub-circuits, not a full-board simulation.
- Solve the routed shunt copper as a resistor network and report the resistance from each FET source to its shunt. This is a DC estimate, not a field solve.

## What to write down

Report the measured size, layer count, footprint and net counts, segment, via and copper-length counts, the DRC and ERC results, the simulation results and the router. State that the two boards do not share standoffs yet, that the overcurrent comparator is not latched, that the IR2101 needs a 3.0 V minimum high input, and that the silkscreen still has overlap warnings. Report the shunt-net resistance and say where a copper zone or wider neck-down is still needed.

List what is not verified: not fabricated, not powered, not hardware-tested; no signal-integrity, EMC, thermal or current-capacity measurement; no full-board simulation; no fabrication review. Do not present the router result or the Gerber preview as a release or a qualification.
