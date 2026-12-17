// Render transparent, seeded mountain ranges at build-asset time. Run with node scripts/ridges.mjs.
import sharp from "sharp";
let seed = 515;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const field = Float32Array.from({ length: 65536 }, () => random() - 0.5);
function noise(x, y) {
  const a = Math.floor(x),
    b = Math.floor(y);
  const at = (i, j) => field[(i + 257 * j) & 65535];
  const row = (j) => at(a, j) * (1 - x + a) + at(a + 1, j) * (x - a);
  return row(b) * (1 - y + b) + row(b + 1) * (y - b);
}
const width = 2400,
  height = 900;
// A series of receding cross sections. The sun grazes the west faces.
const ranges = [
  [
    [
      0.54, 0.48, 0.54, 0.44, 0.59, 0.58, 0.46, 0.31, 0.43, 0.22, 0.33, 0.24,
      0.39, 0.24, 0.32, 0.19, 0.23,
    ],
    [147, 119, 159],
    [59, 66, 124],
  ],
  [
    [
      0.33, 0.49, 0.51, 0.62, 0.65, 0.59, 0.57, 0.42, 0.32, 0.46, 0.38, 0.32,
      0.16, 0.38, 0.5, 0.36, 0.29,
    ],
    [102, 90, 152],
    [34, 45, 98],
  ],
  [
    [
      0.52, 0.51, 0.65, 0.69, 0.78, 0.74, 0.69, 0.66, 0.58, 0.55, 0.61, 0.5,
      0.45, 0.55, 0.42, 0.33, 0.26,
    ],
    [57, 68, 131],
    [17, 27, 71],
  ],
  [
    [
      0.46, 0.56, 0.58, 0.62, 0.7, 0.71, 0.73, 0.81, 0.77, 0.72, 0.66, 0.68,
      0.73, 0.61, 0.53, 0.48, 0.4,
    ],
    [31, 40, 86],
    [8, 14, 37],
  ],
  [
    [
      0.72, 0.73, 0.8, 0.82, 0.87, 0.92, 0.92, 0.87, 0.85, 0.85, 0.81, 0.75,
      0.72, 0.66, 0.62, 0.56, 0.48,
    ],
    [11, 18, 43],
    [6, 10, 24],
  ],
];
for (const [layer, [base, light, dark]] of ranges.entries()) {
  const buf = Buffer.alloc(width * height * 4);
  const point = (x, y, c) => {
    const k = (Math.floor(y) * width + x) * 4;
    for (let i = 0; i < 3; i++) buf[k + i] = Math.max(0, Math.min(255, c[i]));
    buf[k + 3] = 255;
  };
  for (let z = 0; z < 510; z++) {
    let prev = 0;
    for (let x = 0; x < width; x++) {
      const t = (x / width) * 16,
        i = Math.floor(t);
      let y =
        height * (base[i] * (1 - t + i) + base[i + 1] * (t - i)) + z * 1.6;
      for (let s = 160; s >= 1; s /= 2)
        y += s ** 0.86 * noise((x + z * 0.47) / s, (z / s) * 0.36 + layer * 11);
      const slope = Math.max(
        0,
        Math.min(1, 0.22 - (y - prev) * 0.21 + random() * 0.13),
      );
      prev = y;
      if (y >= height) continue;
      const fog = Math.min(1, z / 190),
        glint =
          layer < 3
            ? Math.max(0, 1 - Math.abs(t - 11) * 0.18) * Math.max(0, 1 - z / 95)
            : 0;
      const color = dark.map(
        (v, j) =>
          v +
          (light[j] - v) * (slope * (1 - fog) + fog * 0.48) +
          (random() - 0.5) * 11 +
          glint * [132, 73, 30][j] * slope,
      );
      for (let r = 0; r < 6 && y + r < height; r++) point(x, y + r, color);
    }
  }
  if (layer >= 3) {
    const ground = Buffer.from(buf);
    for (let x = 12; x < width - 12; x += 1 + Math.floor(random() * 6)) {
      let y = 0;
      while (y < height && !ground[(y * width + x) * 4 + 3]) y++;
      const h = (0.3 + random()) * (layer === 4 ? 50 : 17);
      for (let j = 0; j < h + 5; j++) {
        const w = Math.floor(j * (0.03 + random() * 0.12));
        for (let a = -w; a <= w; a++) point(x + a, y - h + j, dark);
      }
    }
  }
  await sharp(buf, { raw: { width, height, channels: 4 } })
    .webp({ quality: 88 })
    .toFile("public/range-" + layer + ".webp");
}
