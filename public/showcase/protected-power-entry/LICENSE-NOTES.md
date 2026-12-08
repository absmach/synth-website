The `.synth` sources, layout files, prompt, KiCad project and images on this page are published in the Synth website repository (github.com/absmach/synth-website), which is licensed under Apache-2.0. The Synth compiler that made them is Apache-2.0 too. The LICENSE file in the zip has the full text, including its disclaimer of warranty.

The KiCad project and the 3D model use footprints and component 3D models from KiCad's official libraries. Those libraries are licensed under CC BY-SA 4.0 with an exception: a design that uses them does not have to be shared under that license (see kicad.org/libraries/license). The zip contains this board only, not the libraries.

The KiCad library ships no 3D model for the 1.5 mm test pad or the 1812 fuse, and its MP2307 model has a larger exposed pad than the footprint. The STEP model uses simple envelope models for those three, written by the board's own tooling: the test pad as a 1.5 mm copper disc, the fuse from the Littelfuse 1812L datasheet dimensions, and the library SOIC-8 model with its pad cut to the footprint size. They are not manufacturer CAD.

This is a description of how the files are published, not legal advice. The board is not fabricated and not tested on hardware.
