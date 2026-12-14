# One 12 V supply. Three power outputs.

Most electronic projects need more than one voltage. You might have a controller that needs 3.3 V, a sensor or accessory that needs 5 V, and another part that should only get power when you ask for it. We wanted one board that brings those jobs together.

Connect a 12 V supply and you get three outputs: a regular 5 V rail, a second 5 V rail you can switch on and off, and a 3.3 V rail. Each has its own connector, so you don't need a separate power circuit for every part of your project.

It's more than a collection of voltage regulators. It's a small power-entry stage that sits between a 12 V supply and the electronics that depend on it. We started with a straightforward brief for Synth: a two-layer 12 V power-entry board with input protection, a 5 V buck converter, a switchable 5 V output, a 3.3 V regulator and a header for control and voltage sensing.
