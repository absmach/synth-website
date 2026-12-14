# One USB-C cable. Two serial ports.

Imagine you're working on an embedded project. You need to connect your computer to a microcontroller to debug it, read its logs or flash new firmware. You also need to communicate with another device over RS-485, perhaps an industrial sensor, a meter or a motor drive.

Normally, you'd reach for different adapters to handle those connections. We wanted to bring them together into one small board.

That was the idea behind this USB-C dual UART and RS-485 adapter.

We wanted the RS-485 side to handle its own transmit and receive direction automatically, without requiring you to control it manually. The design pairs a CH342F USB-to-dual-UART bridge with a THVD1450 RS-485 transceiver to make that possible. We gave Synth a brief that called for protection on the USB connection, selectable serial I/O voltage and automatic RS-485 direction control.
