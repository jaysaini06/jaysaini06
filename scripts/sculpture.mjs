import { writeFileSync } from "node:fs";
const { sin, cos, PI } = Math;
// Project a tube around a trefoil and paint cross-sections back to front.
function point(t) {
  return [sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -sin(3 * t)];
}
function ring(t) {
  const [x, y, z] = point(t),
    [a, b, c] = point(t + 0.0001);
  const theta = Math.atan2(b - y, a - x),
    tilt = Math.atan2(c - z, Math.hypot(b - y, a - x));
  return {
    z,
    pts: Array.from({ length: 44 }, (_, i) => {
      const u = (i * PI) / 22,
        r = 0.72;
      return [
        (
          340 +
          94 *
            (x + r * (-sin(theta) * cos(u) - cos(theta) * sin(tilt) * sin(u)))
        ).toFixed(1),
        (
          293 +
          94 * (y + r * (cos(theta) * cos(u) - sin(theta) * sin(tilt) * sin(u)))
        ).toFixed(1),
      ].join(",");
    }),
  };
}
const rings = Array.from({ length: 320 }, (_, i) => ring((i * PI) / 160));
const paths = rings
  .map(({ z, pts }, i) => {
    const next = rings[(i + 1) % rings.length].pts;
    return {
      z,
      path:
        '<path fill="hsl(16 100% ' +
        (55 + z * 6).toFixed(1) +
        '%)" d="M' +
        pts.join(" ") +
        'Z"/><path fill="none" d="' +
        pts.map((p, j) => (j % 2 ? "" : "M" + p + "L" + next[j])).join("") +
        '"/>',
    };
  })
  .sort((a, b) => a.z - b.z);
writeFileSync(
  "public/knot.svg",
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -85 720 720" stroke="#38190f" stroke-width=".95">' +
    '<path fill="none" stroke="#ff621f" stroke-width="134" d="M' +
    rings
      .map((_, i) => {
        const [x, y] = point((i * PI) / 160);
        return [340 + 94 * x, 293 + 94 * y].join(",");
      })
      .join(" ") +
    'Z"/>' +
    paths.map((p) => p.path).join("") +
    "</svg>",
);
