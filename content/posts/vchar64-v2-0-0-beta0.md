---
author: ricardoquesada
category: retro computing
tag:
  - commodore 64
  - vchar64
date: "2026-12-30T06:55:00-08:00"
title: "VChar64 v2.0.0-beta0"
url: /vchar64-v2-0-0-beta0/
---

VChar64 `v2.0.0-beta0` is out!
VChar64 started in [2015](/2015/02/10/vchar64-character-editor-for-the-commodore-64/) as a character and font editor for the Commodore 64.
In `v2.0.0-beta0`, VChar64 is now a full-featured map editor and still a full-featured font editor.

## Create Any Kind of Map

Commodore 64 games build worlds in many ways.
VChar64 `v2.0.0-beta0` handles them all in one project.
Build tiles up to 32×32 characters, store up to 255 maps and 128 Charset Banks, and organize rooms on a Room Grid.
Edit Extended Color Mode (`ECM`), Bitmap Hi-Res, and Bitmap Multicolor alongside Hi-Res and Multicolor text.

![VChar64 editing the 20-room Bruce Lee map with Room Grid and 3 Charset Banks](/images/vchar64_v2_bruce_lee_room_grid.png)

*Bruce Lee in VChar64: a 5×4 Room Grid map with per-room palettes and 3 Charset Banks.*

Explore over 40 example projects in the [Examples Gallery](https://retro.moe/vchar64/examples/):

- **Room Grids**: [Bruce Lee](https://retro.moe/vchar64/examples/#bruce-lee) and [Cauldron II](https://retro.moe/vchar64/examples/#cauldron-ii)
- **Extended Color Mode (`ECM`)**: [H.E.R.O.](https://retro.moe/vchar64/examples/#hero)
- **Bitmap Modes**: [Zorro](https://retro.moe/vchar64/examples/#zorro), [The Goonies](https://retro.moe/vchar64/examples/#the-goonies), and [Lode Runner](https://retro.moe/vchar64/examples/#lode-runner)
- **Multi-Map Games**: [Maniac Mansion](https://retro.moe/vchar64/examples/#maniac-mansion), [Sam's Journey](https://retro.moe/vchar64/examples/#sams-journey), [Commando](https://retro.moe/vchar64/examples/#commando), and [Lemmings Reloaded](https://retro.moe/vchar64/examples/#lemmings-reloaded)

## Import TrueType Fonts

VChar64 remains a full-featured font editor for pixel and demoscene fonts.
Now you can also import `.ttf` and `.otf` fonts into C64 charsets and tiles, with 8-pixel grids and optical kerning.
See the [TrueType kerning example](https://github.com/ricardoquesada/vchar64/blob/main/examples/demo_ttf_font_kerning_2x2.vchar64proj) and the [Comic Sans 7×8 example](https://github.com/ricardoquesada/vchar64/blob/main/examples/font_comic_sans_8x7.vchar64proj).

![VChar64 TrueType Font Importer with live 8x7 C64 preview and optical kerning](/images/vchar64_v2_import_ttf.png)

*Importing Georgia Bold into 8×7 C64 tiles in Bitmap Hi-Res mode with live optical kerning.*

## Also in v2.0.0-beta0

- **Level Layers**: Character collision Materials, 4-bit autotiled Terrains, Entities, Trigger Zones, and PAL/NTSC animations.
- **Imports and Ripper**: VICE Snapshot Studio (`.vsf`), PNG/BMP/JPG/Koala images, and CharPad CTM v6 through v9.
- **Export and Tools**: Export to `64tass`, `KickAssembler`, `ACME`, `ca65`, `DASM`, C, RAW, PRG, and PNG. Use `vchar64-cli`, CRT preview, and profiles for C128, C16/Plus4, Atari 8-bit, and ZX Spectrum.

## Download

Download signed macOS (`vchar64-macos.dmg`), Windows (`vchar64-windows.zip`), and Linux (`vchar64-linux-x86_64.AppImage`) binaries.
Existing `.vchar64proj` v1 through v5 projects still open cleanly.

- Release: [GitHub Release v2.0.0-beta0](https://github.com/ricardoquesada/vchar64/releases/tag/v2.0.0-beta0)
- Source Code: [github.com/ricardoquesada/vchar64](https://github.com/ricardoquesada/vchar64)
- User Guide: [retro.moe/vchar64](https://retro.moe/vchar64/)
- Examples: [retro.moe/vchar64/examples](https://retro.moe/vchar64/examples/)
- Discord: [Join Discord](https://discord.gg/r5aMn6Cw5q)

Happy hacking!
