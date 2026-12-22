// The six outlines are drawn in a 100-unit cap height, clockwise in screen
// coordinates. Counter-clockwise contours cut holes in the front and bevel.
function roundedS() {
  const pts = [
    [92, 32],
    [62, 32],
  ];
  function curve(x1, y1, x2, y2, x3, y3) {
    const [x, y] = pts.at(-1);
    for (let j = 1; j <= 8; j++) {
      const t = j / 8,
        u = 1 - t;
      pts.push([
        u ** 3 * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3,
        u ** 3 * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3,
      ]);
    }
  }
  curve(61, 18, 33, 18, 33, 28);
  curve(33, 42, 94, 30, 94, 68);
  curve(94, 92, 74, 102, 48, 102);
  curve(17, 102, 0, 91, 0, 66);
  pts.push([31, 66]);
  curve(32, 83, 62, 82, 62, 72);
  curve(62, 58, 2, 70, 2, 31);
  curve(2, 9, 23, -2, 47, -2);
  curve(75, -2, 92, 9, 92, 32);
  pts.pop();
  return pts;
}

const shapes = [
  [
    110,
    [
      [0, 0],
      [34, 0],
      [55, 68],
      [76, 0],
      [110, 0],
      [74, 100],
      [36, 100],
    ],
  ],
  [
    32,
    [
      [0, 0],
      [32, 0],
      [32, 100],
      [0, 100],
    ],
  ],
  [94, roundedS()],
  [
    98,
    [
      [0, 0],
      [32, 0],
      [32, 36],
      [66, 36],
      [66, 0],
      [98, 0],
      [98, 100],
      [66, 100],
      [66, 63],
      [32, 63],
      [32, 100],
      [0, 100],
    ],
  ],
  [
    110,
    [
      [0, 100],
      [36, 0],
      [74, 0],
      [110, 100],
      [76, 100],
      [71, 83],
      [38, 83],
      [33, 100],
    ],
    [
      [55, 27],
      [44, 61],
      [66, 61],
    ],
  ],
  [
    83,
    [
      [0, 0],
      [32, 0],
      [32, 73],
      [83, 73],
      [83, 100],
      [0, 100],
    ],
  ],
];

function inward([x, y], [x2, y2]) {
  const length = Math.hypot(y2 - y, x2 - x);
  return [(y - y2) / length, (x2 - x) / length];
}

function contour(points) {
  const normals = points.map((p, i) => inward(p, points[(i + 1) % points.length]));
  // Offset the two adjacent edges and intersect them to form a mitered bevel.
  const inset = points.map(([x, y], i) => {
    const [a, b] = normals.at(i - 1);
    const [c, d] = normals[i];
    const m = 1.6 / Math.max(0.22, 1 + a * c + b * d);
    return [x + (a + c) * m, y + (b + d) * m];
  });
  return { points, inset, normals };
}

const gap = 8;
const width = shapes.reduce((n, [w]) => n + w + gap, -gap);
let advance = -width / 2;
const letters = shapes.map(([w, ...rings]) => {
  const center = advance + w / 2;
  advance += w + gap;
  return { center, w, rings: rings.map(contour) };
});

function path(ctx, points) {
  ctx.moveTo(...points[0]);
  for (let j = 1; j < points.length; j++) ctx.lineTo(...points[j]);
  ctx.closePath();
}

function quad(ctx, a, b, c, d, color) {
  ctx.beginPath();
  ctx.moveTo(...a);
  ctx.lineTo(...b);
  ctx.lineTo(...c);
  ctx.lineTo(...d);
  ctx.closePath();
  ctx.fillStyle = ctx.strokeStyle = color;
  ctx.fill();
  ctx.stroke();
}

function gradient(ctx, x1, y1, x2, y2, stops) {
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  return g;
}

export function drawName(ctx, scene) {
  const { w, h, x, y, time, age, scroll, mobile } = scene;
  const size = mobile ? Math.min(w * 0.89, h * 0.93) : Math.min(w * 0.69, h * 1.33, 1420);
  const scale = size / width;
  const centerY = h * (mobile ? 0.307 : 0.385) + scroll * h * 0.095 - y * 7;
  const yaw = x * 0.16 + 0.035 * Math.sin(0.73 * time);
  const pitch = 0.34 + y * 0.12 + 0.022 * Math.sin(0.93 * time);
  ctx.save();
  ctx.translate(w / 2 - x * size * 0.018, centerY);
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  ctx.lineWidth = 0.42;
  const shine = 210 * x + 145 * Math.sin(time * 0.68);
  const face = gradient(ctx, 0, -51, 0, 54, [
    [0, '#ffffff'],
    [0.24, '#f9f8f9'],
    [0.51, '#dfdfe5'],
    [0.7, '#fffafa'],
    [1, '#d5bec2'],
  ]);
  const reflection = gradient(ctx, shine - 83, -38, shine + 83, 25, [
    [0, '#ffffff00'],
    [0.36, '#ffffff2a'],
    [0.53, '#ffffffc4'],
    [0.65, '#ffffff42'],
    [1, '#ffffff00'],
  ]);
  const rim = gradient(ctx, -width / 2, 0, width / 2, 0, [
    [0, '#760008'],
    [0.18, '#ff4147'],
    [0.33, '#940510'],
    [0.58, '#5f020b'],
    [0.85, '#ff2937'],
    [1, '#680410'],
  ]);

  for (const [i, letter] of letters.entries()) {
    const { center, w: glyphWidth, rings } = letter;
    const t = Math.min(1, Math.max(0, (age - i * 0.056) / 0.93));
    if (!t) continue;
    const enter = (1 - t) ** 4;
    const focus = Math.exp(
      -(((x * w * 0.5 - center * scale) / (size * 0.15)) ** 2) -
        (((y * 0.5 + 0.5) * h - centerY) / (scale * 94)) ** 2,
    );
    const ry = yaw + enter * 0.72 + 0.02 * Math.sin(time * 0.97 + i * 0.67);
    const rx = pitch - enter * 0.8;
    const sinX = Math.sin(rx),
      cosX = Math.cos(rx),
      sinY = Math.sin(ry),
      cosY = Math.cos(ry);
    const lift = 45 * enter - 5 * focus + 1.1 * Math.sin(0.88 * time + i * 0.62);
    const depth = -center * Math.sin(yaw) - enter * 104 + 18 * focus;
    // Rotate the solid around its own axis. Positive z points at the eye.
    const project = ([gx, gy], z) => {
      const px = gx - glyphWidth / 2;
      const py = gy - 50;
      const z1 = py * sinX + z * cosX;
      const perspective = 1000 / (1000 - depth - z1 * cosY + px * sinY);
      return [
        (center * Math.cos(yaw) + px * cosY + z1 * sinY) * perspective,
        (py * cosX - z * sinX + lift) * perspective,
      ];
    };
    ctx.globalAlpha = Math.min(1, t * 4) * (1 - scroll * 0.55);
    const pieces = rings.map(({ points, inset, normals }) => ({
      outer: points.map((p) => project(p, 0)),
      back: points.map((p) => project(p, -30)),
      lip: points.map((p) => project(p, -5)),
      front: inset.map((p) => project(p, 1.6)),
      normals,
    }));
    ctx.beginPath();
    for (const part of pieces) path(ctx, part.back);
    ctx.fillStyle = '#320409';
    ctx.fill('evenodd');
    for (const { outer, back, lip, normals } of pieces) {
      for (let j = 0; j < outer.length; j++) {
        const k = (j + 1) % outer.length;
        const a = outer[j],
          b = outer[k],
          c = back[k];
        if ((b[0] - a[0]) * (c[1] - a[1]) >= (b[1] - a[1]) * (c[0] - a[0])) continue;
        const [nx, ny] = normals[j];
        const spec = Math.pow(Math.max(0, nx * (x * 0.55 - 0.35) - ny * 0.88), 6);
        const light = 16 + 9 * -ny + 19 * spec + 6 * focus;
        quad(ctx, a, b, c, back[j], 'hsl(355 87% ' + light + '%)');
        quad(ctx, a, b, lip[k], lip[j], rim);
      }
    }
    ctx.beginPath();
    for (const part of pieces) path(ctx, part.outer);
    ctx.fillStyle = '#cdaab0';
    ctx.fill('evenodd');
    for (const { outer, front, normals } of pieces) {
      for (let j = 0; j < outer.length; j++) {
        const k = (j + 1) % outer.length;
        const [nx, ny] = normals[j];
        const light = Math.min(100, 77 + 23 * ny + 15 * nx * Math.sin(time * 0.9 + i * 0.48 + x));
        quad(ctx, outer[j], outer[k], front[k], front[j], 'hsl(354 32% ' + light + '%)');
      }
    }
    ctx.beginPath();
    for (const part of pieces) path(ctx, part.front);
    ctx.fillStyle = face;
    ctx.fill('evenodd');
    ctx.fillStyle = reflection;
    ctx.fill('evenodd');
  }
  ctx.restore();
}
