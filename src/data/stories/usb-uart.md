# One USB-C cable. Two serial ports.

Imagine you're working on an embedded project. You need to connect your computer to a microcontroller to debug it, read its logs or flash new firmware. You also need to communicate with another device over RS-485, perhaps an industrial sensor, a meter or a motor drive.

Normally, you'd reach for different adapters to handle those connections. We wanted to bring them together into one small board.

That was the idea behind this USB-C dual UART and RS-485 adapter.

## One connection, two ways to communicate

The TTL serial port is for the everyday work of embedded development: debugging, flashing firmware and reading device logs. The RS-485 port is for equipment such as Modbus sensors, industrial meters and motor drives.

We wanted the RS-485 side to handle its own transmit and receive direction automatically, without requiring you to control it manually. The design pairs a CH342F USB-to-dual-UART bridge with a THVD1450 RS-485 transceiver to make that possible.

## Building the board with Synth

We gave Synth the job of designing a real USB-C adapter that combined dual UART connectivity with an RS-485 interface.

The brief also called for protection on the USB connection, selectable serial I/O voltage and automatic RS-485 direction control. Just as importantly, we wanted the design to be inspectable. We didn't want a board that simply looked convincing in a 3D render; we wanted the actual circuit, components, connections and engineering checks behind it.

Synth turned that brief into a circuit design, represented it in its own plain-text source format, and compiled it into a KiCad project. The board was then placed and routed, and the schematic and PCB layout came out of the same design.

## What the checks tell us

All 26 nets were connected, with no open connections. KiCad's PCB design-rule check reported zero errors and zero warnings. The schematic check reported zero errors and one warning relating to a label appearing more than once on the same net.

Those results are encouraging, but they don't tell the whole story.

The USB data pair has not been designed to a declared impedance target, and the RS-485 bus still needs additional external protection. The 120 Ω termination resistor is permanently connected rather than selectable. There is also a via beneath the USB bridge's exposed pad that needs to be filled and capped by the manufacturer.

Passing a design-rule check doesn't automatically mean a board is ready to manufacture or use. We have documented the outstanding items alongside the design, so anyone inspecting it can see what has been checked and what still needs attention.

The board is an engineering draft. It hasn't been fabricated or tested on hardware, and the remaining design considerations need to be addressed before it can be treated as a finished product.
