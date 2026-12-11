---
author: ricardoquesada
category: embroidery
tag:
  - embroidery
  - machine embroidery
  - pixel art
  - pixem
date: "2026-12-10T15:55:00-08:00"
title: "Announcing Pixem v0.5.1"
url: /pixem-v0-5-1/
---

**Pixem `v0.5.1`** is out! This is the **first public release** of Pixem.

Pixem is a desktop application that turns pixel art into machine embroidery patterns. It runs on macOS, Windows, and Linux. Pixem uses Python and PySide6 under the Apache 2.0 license.

If you read my earlier embroidery posts, you might remember Pixem. I mentioned it in posts about [Ransome the Clown](/posts/embroidery-thimbleweed-park/), [LeChuck](/posts/embroidery-le-chuck/), and the [Angler Fish](/posts/embroidery-angler-fish-blinking-led/). Back then, it was my custom editor, and I promised to release it once it was stable. Earlier versions exported SVGs for Inkscape and Ink/Stitch. Now Pixem includes its own digitizing engine and exports directly to embroidery machines.

![Pixem Realistic Stitch View](/images/pixem_v0_5_1_realistic_view.png)

## Main Features

- **Pixel-Art and Text Digitizing**: Import pixel art or add 8-bit `PETSCII` and `ATASCII` text layers. Digitize layers with five fill modes, including `Auto Fill`, `Contour Fill`, and `Cross Stitch (X)`.
- **Canvas and Built-in Editors**: Arrange layers in your hoop with rulers and snapping. Edit pixels in the Pixel Editor, and reduce jump stitches in the Partition Editor.
- **Stitch Views and Simulator**: Switch between pixel, realistic thread, and technical stitch views. Step through designs stitch-by-stitch in the `Stitch Simulator`.

![Pixem Stitch Simulator](/images/pixem_v0_5_1_stitch_simulator.png)

- **Machine Export and Thread Palettes**: Export to popular embroidery formats like `.pes`, `.dst`, and `.jef`. Match colors with built-in or custom thread palettes.
- **Reports and 1:1 Scale Printing**: Print or export PDF reports with color sequences and `1:1` placement templates.

![Pixem Embroidery Report and 1:1 Placement Template](/images/pixem_v0_5_1_report_dialog.png)

## Download and Links

Download pre-built binaries for **macOS** (code-signed and notarized `pixem-macos.zip`), **Windows** (`pixem-windows.exe`), and **Linux** (`pixem-linux.AppImage`). You can also run Pixem from source with Python 3.12+ and PySide6.

- Download (`v0.5.1`): [GitHub Release v0.5.1](https://github.com/ricardoquesada/pixem/releases/tag/v0.5.1)
- Homepage and Source Code: [github.com/ricardoquesada/pixem](https://github.com/ricardoquesada/pixem)
- Documentation and User Guide: [retro.moe/pixem](https://retro.moe/pixem/)

Happy stitching!
