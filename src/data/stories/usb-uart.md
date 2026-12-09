# One USB-C cable. Two serial ports.

Imagine you're working on an embedded project. You need to connect your computer to a microcontroller to debug it, read its logs or flash new firmware. You also need to communicate with another device over RS-485, perhaps an industrial sensor, a meter or a motor drive.

Normally, you'd reach for different adapters to handle those connections. We wanted to bring them together into one small board.

That was the idea behind this USB-C dual UART and RS-485 adapter.

## One connection, two ways to communicate

The board takes a single USB-C connection from your computer and turns it into two independent serial interfaces.

The first is a standard TTL serial port, which you can use to communicate with microcontroller boards. It works at either 3.3 V or 5 V, selected with a jumper. It's useful for the everyday things you do when developing embedded hardware: debugging, flashing firmware and reading device logs.

The second port is RS-485. This is the interface you'd use to communicate with equipment such as Modbus sensors, industrial meters and motor drives.

We wanted the RS-485 side to handle its own transmit and receive direction automatically, without requiring you to control it manually. The design uses the CH342F USB-to-dual-UART bridge alongside a THVD1450 RS-485 transceiver to make that possible.

Power comes directly from USB-C, so there's no separate power supply to worry about.

## Building the board with Synth

We gave Synth the job of designing a real USB-C adapter that combined dual UART connectivity with an RS-485 interface.

The brief also called for protection on the USB connection, selectable serial I/O voltage and automatic RS-485 direction control. Just as importantly, we wanted the design to be inspectable. We didn't want a board that simply looked convincing in a 3D render; we wanted the actual circuit, components, connections and engineering checks behind it.

Synth turned that brief into a circuit design, represented it in its own plain-text source format, and compiled it into a KiCad project.

From there, the board was placed and routed. Synth generated the schematic and PCB layout, and the resulting project could be opened in KiCad for further inspection and work.

The source file is 198 lines long. You can read it yourself, follow how the components are connected, and see how the original requirements are represented in the design.

## Taking a closer look

The finished board measures approximately 41 × 32 mm and uses two copper layers.

At its centre is the CH342F, which handles the USB connection and provides the two UART interfaces. One UART goes directly to the TTL serial header. The other connects to the THVD1450 transceiver, which provides the RS-485 connection.

There is also a small 3.3 V regulator, a jumper for selecting the serial I/O voltage, and a set of LEDs that indicate power and serial transmission activity.

We included protection components around the USB connection too. An ESD protection array sits on the USB data lines, while TVS diodes protect VBUS and the USB-C configuration pins.

The board also has four mounting holes, making it easier to secure in a suitable enclosure or on a workbench.

You can explore the schematic, inspect the copper layers, look at the individual components and rotate the 3D model. All of these views come from the same KiCad design files.

## What the checks tell us

Once the board was routed, we ran it through KiCad's design-rule checks and inspected the generated engineering reports.

All 26 nets were connected, with no open connections. The PCB design-rule check reported zero errors and zero warnings. The schematic check reported zero errors and one warning relating to a label appearing more than once on the same net.

The board contains 273 track segments and 43 vias, with a total routed track length of approximately 515 mm. Synth's router completed the routing in 211 seconds.

Those results are encouraging, but they don't tell the whole story.

The USB data pair has not been designed to a declared impedance target, and the RS-485 bus still needs additional external protection. The 120 Ω termination resistor is permanently connected rather than selectable. There is also a via beneath the USB bridge's exposed pad that needs to be filled and capped by the manufacturer.

These are important details because passing a design-rule check doesn't automatically mean a board is ready to manufacture or use.

We have documented the outstanding items alongside the design, so anyone inspecting it can see what has been checked and what still needs attention.

## An engineering design you can actually inspect

One of the things we wanted to demonstrate with this project is that Synth produces more than a picture of a PCB.

You can download the complete KiCad project, including the schematic, routed board, component libraries, bill of materials and 3D models. You can also get the original `.synth` source, routing records, design-rule reports and qualification notes.

The design is published openly, so you can inspect the files, understand how the board was put together and use the cleaned-up design brief as a starting point for your own experiment.

The board is an engineering draft. It hasn't been fabricated or tested on hardware, and the remaining design considerations need to be addressed before it can be treated as a finished product.

But it gives you a concrete look at what happens when you describe an electronics problem to Synth and work through the design that comes back.

**A USB-C connection. Two serial interfaces. A complete, inspectable PCB design.**

That's one way to build something with Synth.
