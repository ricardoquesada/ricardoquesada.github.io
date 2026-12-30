---
author: ricardoquesada
category: retro computing
tag:
  - c64
  - assembly
  - 6502
  - regenerator2000
  - disassembler
date: "2026-12-30T11:25:00-08:00"
title: "Regenerator 2000 v1.0.0"
url: /regenerator-2000-v1-0-0/
---

Regenerator 2000 `v1.0.0` is out!
After [announcing v0.5.0](/announcing-regenerator-2000/) in January and shipping [v1.0.0-beta0](/regenerator-2000-v1-0-0-beta0/) in November, the first stable release is ready.

Regenerator 2000 is an interactive 6502 disassembler for Commodore 8-bit machines.
Analyze binaries by hand in the terminal UI, debug live with VICE, or connect an AI assistant over the MCP server.

![Regenerator 2000 showing Address Regions and Blocks view on Moving Tubes](/images/regenerator2000_v1_0_0_regions.png)

*Relocated code in an Address Region (`$0340`) with the Blocks tree view on C64 Moving Tubes.*

## What Changed Since Beta

Since `v1.0.0-beta0`, I added a few things before calling it 1.0:

- Address Regions map relocated code (overlays, zero-page routines, or 1541 drive code) to its runtime address.
- Cartridge support loads `.crt` files for C64, VIC-20, C128, and Plus/4, with header detection and a bank picker.
- The 6502 unpacker now ships as its own `regenerator2000-unpacker` Rust crate.
- More MCP tools improve AI analysis, and dialogs now support mouse clicks and Vim keys.

I also fixed many edge cases across the disassembler, VICE debugger, and project saves.

![Regenerator 2000 showing Commodore 128 disassembly and multicolor sprites on H.E.R.O. Is Back](/images/regenerator2000_v1_0_0_sprites.png)

*Commodore 128 disassembly side by side with multicolor sprites on H.E.R.O. Is Back!*

Browse pre-disassembled games in your browser on the [Live Examples](https://retro.moe/regenerator2000/examples/) page.

## Download and Install

Install `v1.0.0` from Crates.io, or download pre-built binaries for Linux, macOS (signed and notarized), and Windows.

```bash
cargo install regenerator2000
```

- Release and Binaries: [GitHub Release v1.0.0](https://github.com/ricardoquesada/regenerator2000/releases/tag/v1.0.0)
- Source Code: [github.com/ricardoquesada/regenerator2000](https://github.com/ricardoquesada/regenerator2000)
- Documentation: [retro.moe/regenerator2000](https://retro.moe/regenerator2000/)
- Live Examples: [retro.moe/regenerator2000/examples](https://retro.moe/regenerator2000/examples/)
- Crates.io: [crates.io/crates/regenerator2000](https://crates.io/crates/regenerator2000)
- Discord: [Join Discord](https://discord.gg/r5aMn6Cw5q)

Happy hacking!
