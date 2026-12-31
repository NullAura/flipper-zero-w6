// SPDX-FileCopyrightText: 2026 NullAura and the W6 contributors
// SPDX-License-Identifier: LicenseRef-MITNC-1.0
// Provided without warranty. See ../../LICENSE and ../../NOTICE.md.
// Source: https://github.com/NullAura/flipper-zero-w6

/**
 * W6 A4 enclosure, revision R2. Units throughout: mm.
 *
 * The PCB reference frame is shared by all three STL files.
 * Board Y increases towards the pins. STL Y is its negative.
 * The PCB component side faces positive Z.
 *
 * npm ci && npm run build
 * Generated files are placed in ./build next to this script.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import Module from 'manifold-3d';

const lib = await Module();
lib.setup();
const { CrossSection: C, Manifold: M } = lib;
const PI = Math.PI;
const ctr = 33.67; // Centre line of the 67.34 mm PCB
const outDir = new URL('./build/', import.meta.url);
mkdirSync(outDir, { recursive: true });

// A binary STL has an 80 byte label, a triangle count, and a 50 byte
// record for every facet. Keep the original normal calculation for
// each revision to permit byte-for-byte comparisons to the print files.
function writeSTL(name, body, isCap = false) {
  if (body.status() !== 'NoError' || body.decompose().length !== 1) {
    throw Error(name + ' must be one solid');
  }
  const { triVerts: index, vertProperties: xyz } = body.getMesh();
  const count = index.length / 3;
  const out = Buffer.alloc(84 + 50 * count);
  out.write(
    isCap
      ? 'W6 A4 R2 | detachable snap-on pin guard | mm | prototype'
      : 'W6 A4 concept fit only - mm - ' + name,
  );
  out.writeUInt32LE(count, 80);
  let offset = 84;
  for (let i = 0; i < index.length; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => {
      const p = 3 * index[i + k];
      return [xyz[p], xyz[p + 1], xyz[p + 2]];
    });
    const u = b.map((x, k) => x - a[k]);
    const v = c.map((x, k) => x - a[k]);
    const normal = [
      u[1] * v[2] - u[2] * v[1],
      u[2] * v[0] - u[0] * v[2],
      u[0] * v[1] - u[1] * v[0],
    ];
    const [x, y, z] = normal;
    const length = isCap ? Math.hypot(x, y, z) : Math.sqrt(x * x + y * y + z * z);
    if (!length) throw Error(name + ' contains a degenerate triangle');
    const n = normal.map((f) => (isCap ? f / length : f * (1 / length)));
    for (const value of [...n, ...a, ...b, ...c]) {
      out.writeFloatLE(value, offset);
      offset += 4;
    }
    offset += 2;
  }
  writeFileSync(new URL(name + '.stl', outDir), out);
  console.log(name + '.stl', count, 'triangles,', body.volume().toFixed(2), 'mm³');
}

// The two shells retain their R1 geometry. Keep their original rounding
// resolutions separate from those used for the snap-on guard.
function shells() {
  const rect = (x, y, w, d, r) =>
    C.square([w - r * 2, d - r * 2], true)
      .offset(r, 'Round', 2, 64)
      .translate(x, y);
  const box = (x, y, z, w, d, h) => M.cube([w, d, h], true).translate(x, y, z);
  function slab(cx, cy, w, d, r, z1, z2, b = 0) {
    if (b === 0)
      return rect(cx, -cy, w, d, r)
        .extrude(z2 - z1)
        .translate(0, 0, z1);
    let rings = [];
    for (let i = 0; i <= 6; i++) {
      let a = (PI * i) / 12,
        dr = b * (1 - Math.cos(a)),
        dz = b * Math.sin(a);
      let cs = rect(cx, -cy, w - 2 * dr, d - 2 * dr, r - dr);
      rings.push(cs.extrude(0.01).translate(0, 0, z2 - b + dz - 0.01));
      if (i === 0 || i === 6) rings.push(cs.extrude(0.01).translate(0, 0, z1 + b - dz));
    }
    return M.hull(rings);
  }
  function alongX(y, z, width, thick, r, x1, x2) {
    return rect(0, 0, thick, width, r)
      .extrude(x2 - x1)
      .rotate(0, 90, 0)
      .translate(x1, y, z);
  }
  const cy = 9.6,
    cz = 14.31;
  const fasteners = [2.24, 65.1];
  const post = (x, y, z1, z2, r) => M.cylinder(z2 - z1, r, r, 48).translate(x, -y, z1);

  const low = slab(ctr, 26.555, 71.44, 17.69, 3.46, -5.34, 11.3, 1.32);
  const tall = slab(ctr - 0.275, 9.61, 33.59, 23.18, 3.15, -5.34, 19.7, 1.28);
  let solid = low.add(tall);

  // cavity at the board end, roof over the solder tips and a raised lip ahead of the tips
  let nest = slab(ctr - 0.345, 9.64, 31.01, 20.58, 1.07, -3.98, 18.24)
    .add(slab(ctr, 24.6, 68.84, 11.22, 1.35, -3.98, 9.92))
    .add(slab(ctr, 30.92, 68.62, 6.72, 1.36, -3.98, 2.66))
    .add(slab(ctr, 31.7, 68.54, 4.54, 1.15, -3.99, 2.68))
    .add(box(ctr, -34.01, -0.5, 65.9, 3.4, 2.08));
  // Only the two seats emerge. Keep the bearing face free.
  for (let [x, L] of [
    [13.36, 20.32],
    [51.46, 25.4],
  ]) {
    nest = nest.add(box(x, -35.79, -1.76, L + 1.1, 6.42, 5.08));
  }
  solid = solid.subtract(nest);
  const port = alongX(-cy, cz, 15.1, 8.7, 2.13, 13.5, 20.0);
  solid = solid.subtract(port);
  for (let y of [3.66, 15.54]) solid = solid.subtract(post(21.61, y, 16.3, 22, 0.86));
  for (let side of [1, -1])
    for (let i = 0; i < 3; i++) {
      const grip = slab(ctr + side * 35.7, 22.44 + i * 2.39, 0.65, 1.25, 0.27, 0.87, 6.13, 0.2);
      solid = solid.add(grip);
    }
  for (let i = 0; i < 6; i++)
    solid = solid.add(
      slab(0, 0, 1.28, 5.14, 0.62, 11.14, 11.77, 0.23)
        .rotate(0, 0, 17)
        .translate(52.75 + i * 2.28, -23.48, 0),
    );
  // Smooth grip channel. Open on the bottom of the unit only.
  const inlay = slab(ctr, 32.82, 62.62, 0.85, 0.405, 10.9, 11.75, 0);
  solid = solid.subtract(inlay);
  // Pilot holes in the front bosses are unthreaded. The rear has a
  // clearance bore and a flat-bottomed seat for the screw head.
  for (const x of fasteners) {
    const front = post(x, 28.02, 0.19, 10.38, 2.12)
      .subtract(post(x, 28.02, -0.5, 7.26, 0.85))
      .subtract(M.cylinder(0.38, 1.16, 0.85, 48).translate(x, -28.02, 0.18));
    const back = post(x, 28.02, -4.77, -1.39, 2.34).subtract(post(x, 28.02, -6, -0.87, 1.16));
    solid = solid
      .add(front)
      .add(back)
      .subtract(post(x, 28.02, -5.88, -3.77, 2.07))
      .subtract(post(x, 28.02, -6, -1, 1.16));
  }
  // Two shells meet at the PCB back. A short lip aligns the top edge.
  let roof = solid.intersect(box(ctr, -15, 12.9, 90, 60, 28.3));
  let rear = solid.intersect(box(ctr, -15, -5.13, 90, 60, 7.76));
  const key = slab(ctr, -0.87, 15.5, 1.38, 0.4, -3.15, -0.1, 0.12);
  const keyseat = slab(ctr, -0.9, 16.16, 1.88, 0.43, -3.36, -0.75, 0.14);
  roof = roof.add(key);
  rear = rear.subtract(keyseat);
  let gasket = alongX(-cy, cz, 16.5, 9.94, 2.73, 16.4, 16.655).subtract(port);
  // Recess the artwork 0.40 mm below the corresponding exterior face.
  const marks = [];
  function line(points, w, z = 11.3) {
    for (let i = 1; i < points.length; i++) {
      let [x, y] = points[i - 1],
        [u, v] = points[i];
      marks.push(
        M.hull([post(x, y, z - 0.4, z + 0.3, w / 2), post(u, v, z - 0.4, z + 0.3, w / 2)]),
      );
    }
  }
  const cx = 34;
  for (let side of [-1, 1]) {
    let path = [
      [0, 6.5],
      [2, 6.5],
      [2, 7.5],
      [3, 7.5],
      [3, 8.5],
      [4, 8.5],
      [4, 9.5],
      [6, 9.5],
      [6, 10.5],
      [7.3, 10.5],
      [7.3, 9.5],
      [9.3, 9.5],
      [9.3, 12.2],
      [8, 12.2],
      [8, 13.5],
      [7, 13.5],
      [5, 13.5],
      [5, 14.5],
      [2, 14.5],
      [2, 15.5],
      [0, 15.5],
    ];
    for (let i = 1; i < path.length; i++) {
      let [x, y] = path[i - 1],
        [u, v] = path[i];
      marks.push(
        box(
          cx + (side * (x + u)) / 2,
          -(y + v) / 2,
          19.65,
          Math.abs(x - u) + 0.84,
          Math.abs(y - v) + 0.84,
          0.7,
        ),
      );
    }
    marks.push(
      box(cx + side * 2, -10.8, 19.65, 0.95, 1.6, 0.7),
      box(cx + side * 4.75, -12, 19.65, 1.65, 0.75, 0.7),
    );
    line(
      [
        [33.67, 26.1],
        [33.67 + side * 2.95, 28],
      ],
      0.83,
    );
  }
  line(
    [
      [33, 13.25],
      [35, 13.25],
    ],
    0.72,
    19.7,
  );
  line(
    [
      [34, 15.5],
      [34, 17.25],
      [32.3, 17.25],
    ],
    0.78,
    19.7,
  );
  for (let r of [5, 7.2])
    line(
      Array.from({ length: 13 }, (_, i) => [
        cx + r * Math.sin((i - 6) * 0.108),
        8 - r * Math.cos((i - 6) * 0.108),
      ]),
      0.82,
      19.7,
    );
  line(
    [
      [3, 21.6],
      [4.65, 27.5],
      [6.8, 23.6],
      [8.95, 27.5],
      [10.6, 21.6],
    ],
    1.29,
  );
  line(
    [
      [17.1, 21.6],
      [13, 21.6],
      [12.3, 22.3],
      [12.3, 26.8],
      [13, 27.5],
      [16.7, 27.5],
      [17.4, 26.8],
      [17.4, 25],
      [16.8, 24.4],
      [12.3, 24.4],
    ],
    1.2,
  );
  const letters = {
    2: [
      [0, 0],
      [2, 0],
      [2, 1.6],
      [0, 1.6],
      [0, 3.2],
      [2, 3.2],
    ],
    4: [
      [0, 0],
      [0, 1.8],
      [2, 1.8],
      [2, 0],
      [2, 3.2],
    ],
    5: [
      [2, 0],
      [0, 0],
      [0, 1.6],
      [2, 1.6],
      [2, 3.2],
      [0, 3.2],
    ],
    G: [
      [2, 0],
      [0, 0],
      [0, 3.2],
      [2, 3.2],
      [2, 1.7],
      [1.25, 1.7],
    ],
    '/': [
      [0, 3.2],
      [1.45, 0],
    ],
  };
  for (let [x, k] of [
    [47, '2'],
    [52, '4'],
    [55.6, '/'],
    [58.8, '5'],
    [62.25, 'G'],
  ])
    line(
      letters[k].map(([a, b]) => [x + a, 27.25 + b]),
      0.64,
    );
  marks.push(post(50.5, 30.36, 10.9, 11.6, 0.38));
  roof = roof.subtract(M.union(marks));
  writeSTL('01-A4-front', roof.add(gasket).simplify(0.0005));
  writeSTL('02-A4-rear', rear.simplify(0.0005));
}

function snapCap() {
  const wall = 1.3;
  const rect = (x, y, w, d, r) =>
    C.square([w - r * 2, d - r * 2], true)
      .offset(r, 'Round', 2, 56)
      .translate(x, y);

  function radiusExtrude(profile, z1, z2, b) {
    if (!b) return profile.extrude(z2 - z1).translate(0, 0, z1);
    let cuts = [];
    for (let i = 0; i <= 6; i++) {
      let a = (PI * i) / 12,
        dr = b * (1 - Math.cos(a)),
        dz = b * Math.sin(a);
      let cs = profile.offset(-dr, 'Round', 2, 48);
      cuts.push(cs.extrude(0.01).translate(0, 0, z2 - b + dz - 0.01));
      cuts.push(cs.extrude(0.01).translate(0, 0, z1 + b - dz));
    }
    return M.hull(cuts);
  }
  const slab = (x, y, w, d, r, z1, z2, b = 0) => radiusExtrude(rect(x, -y, w, d, r), z1, z2, b);
  const seg = (x, y, u, v, r, z1, z2) =>
    M.hull([
      M.cylinder(z2 - z1, r, r, 36).translate(x, -y, z1),
      M.cylinder(z2 - z1, r, r, 36).translate(u, -v, z1),
    ]);
  // Two independent blind wells. Solid stop against the shell, never the contacts.
  const parts = [],
    cuts = [];
  parts.push(slab(ctr, 36.56, 75.46, 1.66, 0.8, -7.08, 13.02, 0.58));
  for (const [x, w] of [
    [13.36, 20.32],
    [51.46, 25.4],
  ]) {
    parts.push(slab(x, 40.49, w + 5.32, 9.52, 1.6, -7.08, 1.36, 0.83));
    // Small blind marks indicate the 8 and 10 pin groups. No through holes.
    let qty = Math.round(w / 2.54);
    for (let i = 0; i < qty; i++)
      cuts.push(
        M.cylinder(0.75, 0.64, 0.64, 36).translate(x + (i - (qty - 1) / 2) * 2.54, -41.63, 1.055),
      );
    cuts.push(slab(x, 38.25, w + 2.52, 11.06, 0.66, -5.0, 0.0, 0.28));
  }
  // Rails register on both faces. Stop short of the original engraving.
  parts.push(slab(ctr, 34.55, 69.5, 5.68, 2.2, 11.61, 13.02, 0.46));
  parts.push(slab(ctr, 34.32, 69.5, 6.14, 2.2, -7.08, -5.65, 0.44));
  for (let x of [15.4, 51.94]) {
    parts.push(slab(x, 31.9, 11.4, 10.1, 2.86, -7.08, -5.65, 0.46));
  }
  parts.push(slab(ctr, 31.035, 12.2, 12.71, 2.83, 11.61, 13.02, 0.48));
  // Entrance ramps ride over R1's rounded shoulders, with 0.36 nominal relief at ribs.
  // The outer two arms are the only areas which are meant to deflect.
  const armInside = -2.73,
    armOutside = armInside - wall;
  let outline = [
    [armOutside, 35.8],
    [armOutside, 16.42],
    [-2.95, 15.16],
    [-0.88, 17.97],
    [-1.02, 18.53],
    [-2.73, 20.8],
    [-2.73, 33.23],
    [-2.52, 34.24],
    [-1.83, 35.08],
    [-0.45, 35.82],
    [-0.4, 36.82],
    [-3.95, 36.82],
  ];
  let profile = new C([outline.map(([x, y]) => [x, -y])], 'EvenOdd');
  profile = profile.subtract(rect(ctr, -26.555, 72.1, 18.35, 3.79));
  profile = profile.offset(-0.42, 'Round', 2, 72).offset(0.42, 'Round', 2, 72);
  let arm = profile.extrude(6.9).translate(0, 0, 0.44);
  for (let y of [17.6, 19.53, 21.46]) {
    arm = arm.add(slab(-4.065, y, 0.78, 0.88, 0.36, 1.49, 6.29, 0.24));
  }
  parts.push(arm, arm.mirror([1, 0, 0]).translate(2 * ctr, 0, 0));
  // Recessed pull marking, staggered anti-slip ribs, no separate inserts.
  for (let side of [-1, 1]) {
    cuts.push(seg(ctr, 32.82, ctr + side * 2.88, 30.86, 0.55, 12.64, 13.48));
    cuts.push(seg(ctr, 30.33, ctr + side * 2.88, 28.37, 0.55, 12.64, 13.48));
    for (let k = 0; k < 5; k++) {
      let obj = slab(0, 0, 1.14, 3.66, 0.55, 12.86, 13.52, 0.26)
        .rotate(0, 0, side * 24)
        .translate(ctr + side * (17 + k * 2.8), -34.57, 0);
      parts.push(obj);
    }
  }
  let cap = M.union(parts).subtract(M.union(cuts)).simplify(0.00035);
  writeSTL('03-A4-R2-snap-cap', cap, true);
}

shells();
snapCap();
