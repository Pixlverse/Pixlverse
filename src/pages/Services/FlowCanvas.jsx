import React from "react";
import useCanvas from "../../utils/useCanvas";

const IN = [["Phone", 0.16], ["Tablet", 0.5], ["Desktop", 0.84]];
const OUT = [["Payments", 0.1], ["Forms", 0.36], ["Booking", 0.64], ["CRM", 0.9]];
const THREADS = 13;

const at = (t, a, b, c, d) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

function draw(ctx, w, h, time, still, ink) {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const pad = Math.min(96, w * 0.2);
  const links = [
    ...IN.map(([, y]) => [pad, y * h, cx, cy]),
    ...OUT.map(([, y]) => [cx, cy, w - pad, y * h]),
  ];
  ctx.globalCompositeOperation = "lighter";

  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, h * 0.5);
  glow.addColorStop(0, ink("spark", 0.42));
  glow.addColorStop(0.25, ink("mid", 0.24));
  glow.addColorStop(1, ink("mid", 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  links.forEach(([x1, y1, x2, y2], l) => {
    for (let k = 0; k < THREADS; k++) {
      // threads leave together, fan out mid-way and gather again
      const f = (k - (THREADS - 1) / 2) * (h * 0.017);
      const sway = Math.sin(time * 0.7 + k * 0.6 + l) * 5;
      const mx = (x1 + x2) / 2;
      const p = [x1, y1, mx, y1 + f * 2 + sway, mx, y2 + f * 2 - sway, x2, y2];
      ctx.beginPath();
      ctx.moveTo(p[0], p[1]);
      ctx.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]);
      ctx.strokeStyle = ink("line", 0.11 + 0.06 * (k % 3));
      ctx.lineWidth = 0.8;
      ctx.stroke();

      if (k % 3 === 0) {
        const head = (time * (0.2 + (k % 4) * 0.035) + k * 0.31 + l * 0.17) % 1;
        for (let s = 0; s < 12; s++) {
          const t = head - s * 0.011;
          if (t < 0) break;
          ctx.fillStyle = ink("spark", (1 - s / 12) * 0.9);
          const r = 1.7 * (1 - s / 16);
          ctx.beginPath();
          ctx.arc(at(t, p[0], p[2], p[4], p[6]), at(t, p[1], p[3], p[5], p[7]), r, 0, 7);
          ctx.fill();
        }
      }
    }
  });
  ctx.globalCompositeOperation = "source-over";
}

/** Requests from every device, through the site, out to the services it uses. */
export default function FlowCanvas() {
  const ref = useCanvas(draw);
  return (
    <div className="sv-flow" role="img" aria-label="Phones, tablets and desktops connect through your website to payments, forms, booking and CRM">
      <canvas ref={ref} />
      {IN.map(([n, y]) => <span key={n} style={{ left: 0, top: `${y * 100}%` }}>{n}</span>)}
      <b>Your website</b>
      {OUT.map(([n, y]) => <span key={n} style={{ right: 0, top: `${y * 100}%` }}>{n}</span>)}
    </div>
  );
}
