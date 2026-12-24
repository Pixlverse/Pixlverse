import React from "react";
import useCanvas from "../../utils/useCanvas";

/* cheap, repeatable noise */
const noise = (n) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};
const pulse = (x, every, width) => {
  const d = Math.abs((((x % every) + every) % every) - every / 2);
  return Math.exp(-(d * d) / width);
};

/* One signature per job, matching the order of the service's points:
   backups land on a schedule, monitoring never rests, audits rise and
   settle, updates step things forward. */
const SIGNALS = [
  (x) => pulse(x, 150, 14) - 0.35 * pulse(x + 9, 150, 20) + noise(Math.round(x)) * 0.04,
  (x) => (noise(Math.round(x / 2)) - 0.5) * (0.5 + 0.5 * Math.sin(x / 60)) * 1.3 + 0.3,
  (x) => 0.45 + 0.32 * Math.sin(x / 34) + 0.16 * Math.sin(x / 11),
  (x) => {
    const k = Math.floor(x / 74);
    const f = Math.min(1, (x / 74 - k) * 9);
    return noise(k) * (1 - f) + noise(k + 1) * f;
  },
];

function draw(ctx, w, h, time, still, ink) {
  const row = h / SIGNALS.length;
  const fade = ctx.createLinearGradient(0, 0, w, 0);
  fade.addColorStop(0, ink("mid", 0));
  fade.addColorStop(0.55, ink("line", 0.6));
  fade.addColorStop(1, ink("spark", 1));
  const under = ctx.createLinearGradient(0, 0, w, 0);
  under.addColorStop(0, ink("mid", 0));
  under.addColorStop(1, ink("mid", 0.3));

  SIGNALS.forEach((f, i) => {
    const base = row * (i + 1) - 10;
    const amp = row - 24;
    const y = (x) => base - Math.max(-0.2, Math.min(1, f(x + time * 46 + i * 400))) * amp;
    const end = w - 8;

    ctx.beginPath();
    ctx.moveTo(0, base);
    for (let x = 0; x <= end; x += 1.5) ctx.lineTo(x, y(x));
    ctx.lineTo(end, base);
    ctx.fillStyle = under;
    ctx.fill();

    ctx.beginPath();
    for (let x = 0; x <= end; x += 1.5) ctx.lineTo(x, y(x));
    ctx.strokeStyle = fade;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    const g = ctx.createRadialGradient(end, y(end), 0, end, y(end), 15);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.18, ink("spark", 0.8));
    g.addColorStop(1, ink("spark", 0));
    ctx.fillStyle = g;
    ctx.fillRect(end - 15, y(end) - 15, 30, 30);
  });
}

export default function SignalMonitor({ points }) {
  const ref = useCanvas(draw);
  return (
    <div className="sv-signal">
      <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
      <canvas ref={ref} aria-hidden="true" />
    </div>
  );
}
