# W6 · A4 + R2 assembly guide

[Project overview](../README.md) · [Schematic](images/schematic.png) · [Bill of materials for one board](../hardware/BOM.csv) · [Pad map](../hardware/Pins.csv) · [简体中文](assembly.zh-CN.md)

This guide uses the design dimensions. Test-fit one set before making a batch. During assembly, keep the expansion board detached from the Flipper Zero and unplug both USB cables.

## Parts for one unit

| Part | Quantity | What to check |
| --- | ---: | --- |
| [A4 carrier PCB](../hardware/manufacturing/W6_A4_LC_Gerber.zip) | 1 | 67.34 × 35.16 mm, two-layer FR-4, 1.2 mm thick, 1 oz copper, black solder mask and white silkscreen |
| [Waveshare ESP32-C5-Zero-M](https://www.waveshare.net/shop/ESP32-C5-Zero-M.htm) | 1 | The M version comes with headers soldered in place. SKU 34598 |
| [Carrier components](../hardware/LCSC.csv) | 1 set | Two 1×9 sockets, one 1×8 and one 1×10 right-angle pin header, a 1×2 header with a jumper cap, a 1N5819 diode and two 1 kΩ resistors |
| [Printed parts](../mechanical/W6-A4-R2-STL.zip) | 3 | One front shell, one rear shell and one R2 pin guard. Import in millimetres at 100% scale |
| [M2 × 8 mm pan-head machine screws](https://item.szlcsc.com/mro/51850938.html) | 2 | Reference part C49350505. Measure the head diameter, head height and printed holes before tapping or assembly |

**Check the socket height first.** Each 1×9 socket has an 8.5 mm plastic body. Socket height and PCB thickness determine whether the module’s USB-C port lines up with the opening. Check alignment again if you change the sockets or use a 1.6 mm PCB.

## 1 · Check orientation before soldering

| Front · component side | Back · Flipper connector side |
| --- | --- |
| ![Front silkscreen and 5 V marking](images/pcb-top.png) | ![Rear 8-pin and 10-pin connectors](images/pcb-bottom.png) |

1. Find the W6 label and the U1 outline on the front. Solder R1, R2 and D1 first. The resistors can face either way. The band on D1 goes on the right, next to the **square pad marked K**.
2. Fit JP1 and both 1×9 sockets on the front. Tack one pin on each socket, check that the sockets are upright and correctly spaced, then solder the remaining pins. Leave the jumper cap off for now.
3. Fit J1 and J2 on the back, matching the 8P and 10P markings. The long pins should run parallel to the board and extend past its lower edge into the top of the Flipper. Check that both rows are parallel and that about 6 mm of each pin is exposed for insertion. Never use a powered Flipper as a soldering jig.
4. Inspect the joints for solder bridges, poor connections and excess lead length. With a multimeter, check each connection against the [pad map](../hardware/Pins.csv). Check for shorts between power and ground, verify D1 polarity and confirm that each UART signal passes through a 1 kΩ resistor.
5. Orient the module with USB-C on the left and the antenna on the right. Align its 5 V pin with the square pad at the lower left of U1. Press both rows into the sockets evenly. Check both ends for a one-pin offset.

## 2 · Test-fit the enclosure

<p align="center"><img width="450" src="images/exploded.png" alt="Exploded view of the engraved front shell, module, carrier PCB and rear shell"></p>

- The assembled front and rear shells measure approximately 72.05 × 37.38 × 25.04 mm in the model. The separate pin guard measures about 76.25 × 29.84 × 20.60 mm. The clips flex repeatedly, so consider material toughness and shrinkage when printing.
- Remove support material and burrs. Close the empty shells and check the seam. If you paint the recessed artwork, test the colour first and let the paint dry fully before fitting the electronics. Keep paint off the clip arms and mating surfaces.
- Install the electronics and leave the screws out. Check USB-C alignment and clearance around the jumper cap, header bases and soldered leads, especially near the rear shell. The shells should close easily. Never pull them together by tightening the screws.
- The rear shell has screw-head recesses 4.14 mm in diameter and 1.57 mm deep. The reference screw head can be up to 1.50 mm tall, leaving just 0.07 mm of nominal clearance. Print tolerances may leave the heads protruding.
- The front shell has **unthreaded blind holes 1.70 mm in diameter**. Before tapping for M2 × 0.4 mm threads, remove the electronics, measure the holes and confirm that the material can be tapped. Limit the tap depth and clear away debris before reassembly. Insert both screws from the rear and tighten them gently, alternating between them. Stop if you feel resistance. The ST2 × 8 mm self-tapping alternative has yet to be tried. Avoid switching between the two screw types in the same hole.

## 3 · Connect and store the board

![Two rows of pin recesses and the side clips inside the guard](images/guard-detail.png)

**To attach the board**, gently spread the guard’s side clips and slide it off along the pins. Locate pins 1 and 18 on the top of the Flipper. Align both headers before pushing straight down. The render shows a bare Flipper. If you use a silicone case, check the fit separately.

**To power the board from the Flipper**, fit the JP1 jumper cap with power off. Then enable 5 V as described in the [Flipper GPIO guide](https://docs.flipper.net/zero/gpio-and-modules). Before testing under wireless load, check the Flipper’s output capacity, the voltage after D1 and the module’s peak current draw. R1 and R2 are series resistors on the signal lines. Use 3.3 V logic for UART.

**Before connecting USB-C to the module**, turn off GPIO power and unplug the entire expansion board from the Flipper. Removing JP1 disconnects only the 5 V supply. UART remains connected. The cable in the assembly render goes to the Flipper’s own USB-C port on the right.

**For storage**, align both rows of recesses with the pins. Gently spread the clips, slide the guard along the pins and release the clips. The model shows that the clips catch on the shell if you pull the guard straight off while they are engaged. If the guard binds, stop to avoid bending the pins. Check the printed dimensions and look for leftover material.
