# Prompt: Raspberry Pi CM4 industrial carrier

A self-contained prompt for an AI agent that can read and write files and run shell commands. It builds the board shown on this page with Synth. The board, its parts and the design decisions with their reasons are in the prompt. Synth's own documentation covers the exact command options and the `.synth` syntax.

This is a cleaned version of the brief we gave the agent, with our local setup removed. It is not the exact text we ran, and a different run will not produce an identical board. The published board was updated after review: the placement changed, the 1.8 V stage was removed, and the test points were moved to the back. The prompt below describes the published board.

## You need

- Synth with its MCP server and part registry.
- KiCad 10 (`kicad-cli`), and a router. This board was routed with KiCadRoutingTools on the JLCPCB HDI profile; it does not use FreeRouting.
- An AI model that can call Synth through MCP, read manufacturer datasheets and place parts on a board.

## The prompt

Design a complete, manufacturable six-layer Raspberry Pi Compute Module 4 industrial carrier for JLCPCB on the HDI process (0.1 mm drill, 0.25 mm via, 0.1 mm track and clearance), 100 x 80 mm. Mount the module on two Hirose DF40C-100DS-0.4V(51) 100-pin receptacles and use every module interface: Gigabit Ethernet through a UDE RB1-125B8G1A magjack, a USB2514B four-port hub with a TPS2553 current-limited power switch per port (500 mA port limit, fault flag to the hub over-current input) and PRTR5V0U2X ESD on each port to two stacked USB-A receptacles; HDMI0 through an HDMI-A receptacle with PRTR5V0U2X ESD, a TXS0108E DDC level shifter and a TPS2553 current-limited 5 V supply that a CM4 GPIO enables; a microSD socket; two 22-pin 0.5 mm FFC connectors for CAM0 and DSI0; a 40-pin Raspberry Pi GPIO header; a PCF85063ATL RTC with a 32.768 kHz crystal and a CR2032 holder; a fan header; a GLOBAL_EN reset switch; an nRPIBOOT jumper; and a GPIO_VREF selection jumper.

### Power

Power the board from a 12 V two-pin JST XH input through a 2.6 A resettable fuse (maximum ambient 60 C at the 5 V rail rated 3 A), a DMP3098L reverse-polarity P-FET with its drain on the fuse side and its gate returned to ground through 100 k, a 12 V BZT52C12 zener from gate to source, and an SMAJ15A TVS diode. Use an LMR33640 5 V buck rated 3 A and one LMR38010 1 A buck for 3.3 V at 784 kHz. Sequence the rails with power-good between the two stages. Select GPIO_VREF from the module's own 3.3 V and 1.8 V rails. Put the test points on the back side of the board.

### Interface details

- The USB hub is self-powered, with individual port power and over-current sensing. Use a 24 MHz crystal, four TPS2553 switches with a 46.4 k ILIM (506 mA minimum, 629 mA maximum), FAULT wired to the hub OCS_N input with 10 k pull-ups to +3V3, and one PRTR5V0U2X ESD array per port.
- The Ethernet magjack has four PRTR5V0U2X arrays. The four CM4 pairs go to TD1 to TD4, and the centre tap is decoupled with 100 nF.
- HDMI gets an HDMI-A receptacle, a PRTR5V0U2X on each TMDS pair, a TXS0108E for DDC, and a TPS2553 for connector 5 V (60.4 k ILIM, enabled by CM4 GPIO5 as HDMI_5V_EN with a 100 k pull-up to +3V3, FAULT pulled up and brought to a test point). HDMI1 is not connected.
- The microSD socket is 4-bit with no card detect, its VDD switched by a TPS22918 from SD_PWR_ON, with 10 k pull-ups and PRTR5V0U2X ESD.
- The camera and display FFC connectors are 2-lane and share SCL0 and SDA0.
- The 40-pin header is two 1x20 headers carrying all 28 CM4 GPIOs.
- The RTC is a PCF85063ATL with a 32.768 kHz crystal and a CR2032 holder. Its VDD is diode-ORed from +3V3 and the coin cell.
- Add a GLOBAL_EN tactile switch, an nRPIBOOT jumper, a GPIO_VREF selection jumper, a 2-pin fan header with a flyback diode, Ethernet and Pi activity LEDs from the CM4 outputs, and a power LED.
- Put ten 1.5 mm test points on the back side: 5V, 3V3, CM4_3V3, CM4_1V8, RUN_PG, nEXTRST, GLOBAL_EN, PG_5V, PG_3V3 and HDMI_FLT.
- Put the four M2.5 mounting holes in the corners. Place the edge connectors so every cable leaves the board: Ethernet, HDMI and USB1 on the right edge, USB2 on the bottom edge.
- Declare differential-pair net classes for Ethernet, USB, HDMI, CAM and DSI. Declare 100 ohm for Ethernet, HDMI, CAM and DSI and 90 ohm for USB.
- Group the schematic by function, with the design notes explicit.

### Checks

- `synth dump-ir` must lower the source with no netlist errors, and `synth validate` must pass with no error. Warnings are acceptable only if every one is triaged and its reason recorded.
- Route on the six-layer HDI profile. The 0.4 mm DF40 cannot escape on two signal layers; use the CM4 underpad escape on In2 and In3, and keep the fanout.
- Run `kicad-cli pcb drc --severity-all --refill-zones` on the delivered board: target 0 errors, 0 warnings, 0 unconnected items.
- Run `kicad-cli sch erc --severity-all`: record every finding and disposition.
- Simulate the resistor networks: the 5 V and 3.3 V UVLO dividers, both feedback dividers and the pulled-low power-good level.
- Plot the Gerbers, the BOM and the placement file from the delivered board with `kicad-cli`.

### What to write down

Report the measured size, layer stack, part and net counts, segment, via and copper-length counts, the DRC and ERC results, the simulation results and the router. State that the Gerbers and placement files are not release evidence, that `synth check --fab` returns INCOMPLETE, and that the route is a committed artefact that the current tools do not reproduce.

List what is not verified: no eye diagram, TDR or compliance test for Ethernet, USB or HDMI; no EMC, ESD or surge test; no thermal simulation or measurement; no CM4 fitted and no hub enumerated; no card, camera, display or battery fitted; no power-up timing measured; no RTC battery-life or accuracy calculation; no loop, load-transient or efficiency measurement; and no independent review. Say that the 3D model placement was checked by eye, not measured. Do not present Synth's routing gate as a qualification or a manufacturing sign-off.
