# A4 + R2 · Design checks and pending physical tests

[Project overview](../README.md) · [Assembly guide](../docs/assembly.md) · [简体中文](README.zh-CN.md)

## Electronics

| Record | Result |
| --- | --- |
| [Original design checks](LCEDA.json) | The schematic check reported no issues. The PCB had zero design-rule violations and zero unrouted connections. |
| [Original archive reimport](Reimport.json) | After reimport into JLCEDA Pro (嘉立创 EDA 专业版), all nine geometry comparisons matched. These covered copper, silkscreen and solder mask on both sides, the board outline, and the plated and non-plated drill files. |
| [Public archive format check](format.json) | After replacing account identifiers, the format check on the EPRU file inside the archive reported 944 records, zero errors and zero warnings. |
| [Manufacturing file geometry](Gerber.txt) | The board outline is closed. All 44 plated holes, 2 non-plated holes and 34 copper connectivity groups matched the design. The calculated minimum clearance between copper on different nets was about 0.322 mm. |

The reimport report covers the project before account identifiers were replaced. The public copy has yet to go through a full import and export in the desktop app. The published Gerber archive is byte-for-byte identical to the one checked. For the manufacturer’s design-for-manufacture assessment, consult the online DFM report generated when you upload the production files.

## Enclosure

- The [mesh report](mesh.txt) shows three separate closed solids. The front shell has 23,498 triangles, the rear shell 3,006 and the pin guard 31,624.
- With the guard seated, the [clearance calculations](clearances.json) give minimum gaps of 0.31 mm to the enclosure, 0.57 mm to the PCB and 1.54 mm to the metal pins.
- The `straight.shell` entries show that the guard catches the shell if pulled straight off with its clips engaged. With the clips spread, the sampled removal path showed no intersections. The calculation did not model material stress or fatigue.
- The GLB models and renders show the layout. They simplify component and connector shapes and omit screws. Use the Gerber and STL files for manufacturing dimensions.

## Rebuild the printable parts

Run the following commands from the repository root using Bash, Node.js and npm. The lockfile pins the modelling dependencies. The script writes the generated files to `mechanical/source/build/`.

```bash
cd mechanical/source
npm ci --ignore-scripts
npm run build
for file in ../stl/*.stl; do
  cmp "$file" "build/${file##*/}" || exit 1
done
```

For this revision, all three regenerated files matched the published STLs byte for byte. After changing the source, recheck the meshes, clearances and physical fit.

## Pending physical tests

1. Check continuity after soldering, voltage drop across the diode, power delivery at peak load and temperature rise.
2. Test UART in both directions, firmware behaviour, wireless performance on each band and the effect of nearby parts on the antenna.
3. Check the fit of the Flipper sockets, the moulded USB-C cable plugs and the screws. Measure print tolerances, the force needed to fit and remove the guard, and clip life over repeated cycles.
