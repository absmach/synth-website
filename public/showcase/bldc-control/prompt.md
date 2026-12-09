# Prompt: BLDC control board

A self-contained prompt for an AI agent that can read and write files and run shell commands. It builds the board shown on this page with Synth. The board, its parts and the design decisions with their reasons are in the prompt. Synth's own documentation covers the exact command options and the `.synth` syntax.

This is a cleaned version of the brief we gave the agent, with our local setup removed. It is not the exact text we ran, and a different run will not produce an identical board. The board comes from an open, unmerged Synth branch, so the files and the design may still change.

## You need

- Synth with its MCP server and part registry.
- KiCad 10 (`kicad-cli`).
- A router. This board was placed by RePlAce and routed with KiCadRoutingTools; it does not use FreeRouting.
- An AI model that can call Synth through MCP, read manufacturer datasheets and place parts on a board.

## The prompt

Using the Synth MCP server, design a complete, manufacturable six-layer BLDC motor control board for JLCPCB, 64 x 36 mm, that stacks on the power board through a 2x10 board-to-board header. Use an STM32G030K8T6 (LQFP-32) with three complementary PWM pairs from TIM1 with hardware dead time and FAULT_N on its break input for the phase gate drives, three Hall inputs, four ADC channels for phase current, bus and 12 V sense, and USART1 on a half-duplex THVD1450D RS-485 transceiver with ESD diodes. Take the 12 V logic rail from the power board through an LMR38010 buck to 3.3 V, with an SWD header and a BOOT button, test points on the back side, and the 12 V rail on its own net class with 0.3 mm clearance. Keep the header pinout identical to the power board's, place the connectors on the edges, and group the schematic by function.

## Checks

- `synth validate` and `synth dump-ir` must finish with no error. Warnings are acceptable only if every one is triaged and its reason recorded.
- Route with KiCadRoutingTools on the six-layer JLCPCB stackup. Use `escape { off }` on the LQFP-32 so the router does not put vias in its pads.
- Run `kicad-cli pcb drc --severity-all --refill-zones`: record every error and warning, including silkscreen warnings.
- Run `kicad-cli sch erc --severity-all`: record every finding, including isolated labels and no-connect pins.
- Check the cross-board mapping against the power board: every mapped pin exactly once, the same signal names, and no 12 V net on a 3.3 V pin.

## What to write down

Report the measured size, layer count, footprint and net counts, segment, via and copper-length counts, the DRC and ERC results, and the router. State that the two boards do not share standoffs yet, that the overcurrent comparator is not latched, that the IR2101 needs a 3.0 V minimum high input, and that the silkscreen still has overlap warnings. Report which cross-board checks pass and which negative mapping fails.

List what is not verified: not fabricated, not powered, not hardware-tested; no signal-integrity, EMC or thermal measurement; no firmware run on hardware; no full-board simulation; no fabrication review. Do not present the router result or the Gerber preview as a release or a qualification.
