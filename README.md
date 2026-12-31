# W6 · Dual-band Wi-Fi 6 for Flipper Zero

**English** · [简体中文](README.zh-CN.md) · [MITNC-1.0](LICENSE)

**A4 carrier PCB　/　ESP32-C5-Zero-M　/　R2 snap-on pin guard**

W6 plugs into the GPIO socket on top of a Flipper Zero. A removable Waveshare ESP32-C5-Zero-M handles Wi-Fi, and the Flipper communicates with it over UART. When you unplug W6, a snap-on guard covers both rows of exposed pins.

[Download A4 + R2](https://github.com/NullAura/flipper-zero-w6/releases/tag/a4-r2) · [PCB project](hardware/source/W6-A4.epro2) · [STL files](mechanical/stl) · [Parts list](hardware/BOM.csv) · [Assembly guide](docs/assembly.md) · [Design checks](verification/README.md)

![W6 mounted on a Flipper Zero with a cable plugged into the Flipper’s USB-C port on the right](docs/images/mounted.png)

*Hardware prototype. The images are renders, and the screen shows a proposed interface. The repository does not yet include firmware or a Flipper app.*

## Inside W6

The raised section of the front shell houses the **ESP32-C5-Zero-M**. It plugs into two sockets on the carrier, with USB-C on the left and the antenna on the right. The carrier routes power and UART signals to the Flipper while keeping copper clear of the antenna area.

<table>
<tr>
<td width="48%"><img src="docs/images/exploded.png" alt="Exploded view showing the engraved front shell, Waveshare module in two sockets, A4 carrier and rear shell"></td>
<td valign="middle">
<h3>Two Wi-Fi bands</h3>
<p>The module supports Wi-Fi 6 on 2.4 GHz and 5 GHz. Firmware determines which networking features are available.</p>
<h3>Easy to solder and replace</h3>
<p>The carrier uses through-hole parts. You can swap the module without desoldering either socket.</p>
<h3>Flipper controls</h3>
<p>A 3.3 V UART lets a future Flipper app use the existing display and buttons. The carrier adds no extra controls or status LEDs.</p>
<h3>Power and debugging</h3>
<p>JP1 connects the Flipper’s 5 V supply. Unplug W6 from the Flipper before connecting a USB-C cable to the module.</p>
</td>
</tr>
</table>

## Printable enclosure

The pixel art, radio waves and lettering sit about **0.4 mm** below the front surface. Leave the print plain or fill the recesses by hand. The STL files contain the geometry. The black and orange paint is optional.

| Plain print | Hand-painted finish |
| :---: | :---: |
| ![Unpainted shell showing the recessed artwork](docs/images/unpainted.png) | ![Black and orange artwork on the front shell above the two rows of pins](docs/images/front.png) |

### A pin guard for storage

Two flexible arms clip onto the sides of the enclosure. The pockets in the R2 guard cover the 8-pin and 10-pin headers. Gently spread the arms, then slide the guard along the pins to avoid bending them sideways.

| Guard fitted | Ready to plug in |
| :---: | :---: |
| ![R2 guard clipped onto the enclosure and covering both headers](docs/images/guard-on.png) | ![Detached guard beside the exposed 8-pin and 10-pin headers](docs/images/guard-off.png) |

[Front shell](mechanical/stl/01-A4-front.stl) · [Rear shell](mechanical/stl/02-A4-rear.stl) · [Pin guard](mechanical/stl/03-A4-R2-snap-cap.stl) · [Full assembly GLB](models/W6-A4-R2.glb)

## A4 carrier PCB

**67.34 × 35.16 mm** · **1.2 mm** thick · Two-layer FR-4 · Black solder mask · White silkscreen

| Front · module sockets, jumper, diode and resistors | Back · right-angle GPIO headers |
| :---: | :---: |
| ![Front of the PCB with USB-C marked on the left and the antenna on the right](docs/images/pcb-top.png) | ![Back of the PCB showing Flipper pin numbers and the USB reminder](docs/images/pcb-bottom.png) |

| Flipper Zero | A4 carrier | Waveshare module |
| --- | --- | --- |
| 1 · 5 V | JP1 → D1 | 5 V |
| 8, 11, 18 · GND | Common ground | GND |
| 13 · TX | R1 · 1 kΩ → | RX · GPIO12 |
| 14 · RX | ← R2 · 1 kΩ | TX · GPIO11 |

> **Unplug W6 from the Flipper before connecting USB-C to the Waveshare module.** Removing JP1 disconnects only the 5 V path. UART and ground remain connected. The cable in the first image plugs into the Flipper itself.

<details>
<summary>View the schematic and pad map</summary>

[![A4 schematic showing the power path and UART transmit and receive lines](docs/images/schematic.png)](docs/images/schematic.png)

[Net names, hole sizes and coordinates for all 44 pads](hardware/Pins.csv)

</details>

## Build files

| Task | Files | Notes |
| --- | --- | --- |
| Edit the circuit | [JLCEDA Pro project](hardware/source/W6-A4.epro2) · [Unpacked source](hardware/source/W6-A4) | Import a working copy of the project. |
| Order the PCB | [Gerber ZIP](hardware/manufacturing/W6_A4_LC_Gerber.zip) | Select **1.2 mm** board thickness to match the enclosure. |
| Source parts | [Bill of materials](hardware/BOM.csv) · [LCSC list](hardware/LCSC.csv) | The LCSC list covers the carrier components only. Get the module, screws and printed parts separately. |
| Print the enclosure | [Three-part STL ZIP](mechanical/W6-A4-R2-STL.zip) · [Modelling source](mechanical/source) | Import in millimetres at 100% scale. Print each part separately. |
| Inspect the assembly | [Carrier with module](models/W6-A4-PCB.glb) · [Assembly with pin guard](models/W6-A4-R2.glb) | The GLB models simplify the connectors and omit the fasteners. |

## What has been checked?

- **Electronics** — The original design had no reported schematic issues, PCB rule violations or unrouted connections. The public copy passed a file format check.
- **Enclosure** — All three printable parts are closed meshes. Regenerating them from source produced identical STL files. The model leaves about 1.54 mm between the pin tips and the fitted guard.
- **Physical tests pending** — Soldering, power delivery, UART communication, Wi-Fi performance on both bands, plug clearance, screw fit and clip durability.

[Assembly sequence and fasteners](docs/assembly.md) · [Check results and limitations](verification/README.md)

## Licence and credits

W6 uses the [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE). It permits commercial use by eligible users. Section 2 excludes Anthropic and its affiliates, including Claude and Claude Code when operating for their benefit. Section 2(c) preserves independent users’ choice of tools for their own non-Anthropic purposes.

The original A4 + R2 files were also released under CERN-OHL-P-2.0. That earlier grant remains in effect. See [licensing history and third-party notices](NOTICE.md).

W6 is an independent project. The mounted view uses the [Flipper Devices body model](https://github.com/flipperdevices/flipperzero-3d-models). The downloadable 3D models contain only the expansion board and its enclosure parts. See the [Flipper GPIO guide](https://docs.flipper.net/zero/gpio-and-modules) and [Waveshare ESP32-C5-Zero documentation](https://docs.waveshare.com/ESP32-C5-Zero) for interface details.
