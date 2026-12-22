// Orbital planes behind the portrait. The z coordinate controls apparent
// size and intensity as a light approaches the front of its orbit.
const TAU = Math.PI * 2;
const orbits = [
  { radius: 1, pitch: 0.188, tilt: -0.155, period: 26, start: 3.51, size: 1 },
  { radius: 0.87, pitch: 0.235, tilt: 0.196, period: -33, start: 0.78, size: 0.75 },
];
const stars = Array.from({ length: 104 }, (_, i) => ({
  angle: i * 2.39996,
  depth: ((i * 79) % 103) / 103,
  phase: i * 7.13,
  u: ((i * 43) % 107) / 107,
  v: ((i * 61) % 109) / 109,
}));

function glow(ctx, x, y, radius, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,20,24,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function sphere(ctx, x, y, r, lightX, lightY) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(lightY - y, lightX - x) + Math.PI * 0.67);
  glow(ctx, 0, 0, r * 2.5, 'rgba(255,20,28,.38)');
  const paint = ctx.createRadialGradient(-r * 0.18, -r * 0.23, 0, 0, 0, r);
  paint.addColorStop(0, '#9d1a28');
  paint.addColorStop(0.4, '#40040e');
  paint.addColorStop(0.7, '#0c0208');
  paint.addColorStop(0.86, '#57030b');
  paint.addColorStop(0.98, '#ff202a');
  paint.addColorStop(1, '#ff8b71');
  ctx.fillStyle = paint;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#ffb89c';
  ctx.lineWidth = Math.max(0.8, r * 0.115);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.93, 3.35, 5.4);
  ctx.stroke();
  ctx.fillStyle = '#fff4e9';
  ctx.beginPath();
  ctx.ellipse(-r * 0.38, -r * 0.5, r * 0.27, r * 0.12, -0.65, 0, TAU);
  ctx.fill();
  ctx.restore();
}

export function drawOrbit(ctx, scene) {
  const { w, h, time, x, y, mobile, age } = scene;
  const radius = mobile ? Math.min(w * 0.47, h * 0.46) : Math.min(w * 0.435, h * 0.79, 860);
  const cy = h * (mobile ? 0.505 : 0.61) - y * 7;
  const cx = w * 0.5 - x * 9;
  const fade = Math.min(1, age * 1.6);
  ctx.save();
  ctx.globalAlpha = fade;
  const red = Math.min(w * 0.31, h * 0.48);
  glow(ctx, cx + x * radius * 0.38, cy - h * 0.16, red, 'rgba(255,24,32,.26)');

  for (const [i, star] of stars.entries()) {
    if (mobile && i % 2) continue;
    const z = star.depth;
    const sx = star.u * w + Math.sin(star.angle + time * 0.28) * 10 - x * (10 + z * 28);
    const sy = (1.07 - ((star.v + time * (0.006 + z * 0.018)) % 1) * 1.14) * h - y * z * 18;
    const r = 0.38 + z * z * 1.55;
    ctx.globalAlpha = fade * (0.42 + 0.31 * Math.sin(star.phase + time * 1.5) + z * 0.2);
    if (z > 0.78) glow(ctx, sx, sy, r * 4.7, 'rgba(255,43,48,.66)');
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, TAU);
    ctx.fillStyle = i % 3 ? '#ffe6de' : '#ff4145';
    ctx.fill();
  }

  for (const orbit of orbits) {
    const tilt = orbit.tilt + x * 0.064 + 0.032 * Math.sin(time * 0.53);
    const pitch = orbit.pitch + y * 0.085;
    const cosT = Math.cos(tilt),
      sinT = Math.sin(tilt);
    const R = radius * orbit.radius;
    const phase = orbit.start + (TAU * time) / orbit.period;
    const at = (angle) => {
      const z = Math.sin(angle) * Math.cos(pitch);
      const zoom = 1 / (1 - z * 0.165);
      const dx = R * Math.cos(angle) * zoom;
      const dy = R * Math.sin(angle) * Math.sin(pitch) * zoom;
      return [cx + dx * cosT - dy * sinT, cy + dx * sinT + dy * cosT, z];
    };
    ctx.globalAlpha = fade * (mobile ? 0.55 : 0.78);
    ctx.beginPath();
    for (let j = 0; j < 180; j++) {
      const [px, py] = at((j * TAU) / 180);
      if (j === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const line = ctx.createLinearGradient(cx - R, 0, cx + R, 0);
    line.addColorStop(0, '#ff3436');
    line.addColorStop(0.16, '#f6343c9c');
    line.addColorStop(0.49, '#f933351c');
    line.addColorStop(0.84, '#f6343c9c');
    line.addColorStop(1, '#ff5042');
    ctx.lineWidth = mobile ? 0.9 : 1;
    ctx.strokeStyle = line;
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.globalAlpha = fade * 0.085;
    ctx.stroke();
    for (let j = 0; j < 22; j++) {
      const [px, py, depth] = at((j * TAU) / 22 + phase * 0.36);
      ctx.globalAlpha = fade * (0.48 + depth * 0.23);
      ctx.fillStyle = '#ff7374';
      ctx.beginPath();
      ctx.arc(px, py, 0.9 + depth * 0.38, 0, TAU);
      ctx.fill();
    }

    // A short, tapered light trail leads the eye along the orbit.
    const direction = Math.sign(orbit.period);
    for (let j = 0; j < 2; j++) {
      const angle = phase + j * Math.PI;
      const [px, py, depth] = at(angle);
      const bright = 0.77 + depth * 0.2;
      const r = Math.max(6, Math.min(15, w * 0.0105)) * orbit.size * (1 + depth * 0.35);
      ctx.globalAlpha = bright * fade;
      if (j === 1) {
        sphere(ctx, px, py, r, cx + x * R * 0.8, cy - R * 0.64 + y * R * 0.4);
        continue;
      }
      let last = at(angle - 0.93 * direction);
      for (let k = 1; k <= 36; k++) {
        const amount = k / 36;
        const next = at(angle - 0.93 * (1 - amount) * direction);
        ctx.globalAlpha = bright * fade * amount ** 2;
        ctx.beginPath();
        ctx.moveTo(last[0], last[1]);
        ctx.lineTo(next[0], next[1]);
        ctx.lineWidth = 0.6 + amount * 1.4;
        ctx.strokeStyle = k > 31 ? '#ffe0c7' : '#ff4942';
        ctx.stroke();
        last = next;
      }
      ctx.globalAlpha = fade;
      glow(ctx, px, py, r * 2.3, '#ff1e22d9');
      glow(ctx, px, py, r * 0.75, '#ffb38d');
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(px, py, Math.max(1.5, r * 0.22), 0, TAU);
      ctx.fill();
    }
  }
  ctx.restore();
}
