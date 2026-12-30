"""Read front-side assembly locations using KiCad's own PCB parser."""

import json
import sys

import pcbnew as k

board = k.LoadBoard(sys.argv[1])
pads = []
chips = []
for part in board.GetFootprints():
    if part.IsFlipped() or part.IsDNP():
        continue
    for pad in part.Pads():
        if not pad.IsOnLayer(k.F_Paste) or not pad.IsOnLayer(k.F_Cu):
            continue
        if pad.GetShape() not in (k.PAD_SHAPE_RECT, k.PAD_SHAPE_ROUNDRECT):
            continue
        pos, size = pad.GetPosition(), pad.GetSize()
        pads.append([pos.x, -pos.y, size.x, size.y, pad.GetOrientationDegrees()])
    value = part.GetValue().strip()
    if part.GetReference().startswith("U") and value and value != "(no value)":
        pos = part.GetPosition()
        chips.append([pos.x, -pos.y, value, part.GetOrientationDegrees()])
print(json.dumps({"pads": pads, "chips": chips}))
