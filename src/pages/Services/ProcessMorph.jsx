import React, { useRef } from "react";
import useCanvas from "../../utils/useCanvas";

const COUNT = 2600;

/* deterministic, so the shapes never differ between visits */
let seed = 7;
const rnd = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

/* a web page as rectangles: x, y, width, height, lift */
const PAGE = [
  [-1.25, -0.85, 2.5, 0.16, 0.1],
  [-1.25, -0.56, 1.15, 0.24, 0.34],
  [-1.25, -0.22, 0.85, 0.1, 0.2],
  [-1.25, 0.0, 0.44, 0.15, 0.5],
  [0.12, -0.56, 1.13, 0.74, 0.42],
  [-1.25, 0.36, 0.74, 0.5, 0.24],
  [-0.37, 0.36, 0.74, 0.5, 0.36],
  [0.51, 0.36, 0.74, 0.5, 0.24],
];

/* Discover: loose ideas */
const cloud = Array.from({ length: COUNT }, () => {
  const a = rnd() * Math.PI * 2;
  const z = rnd() * 2 - 1;
  const r = 0.35 + 1.15 * Math.sqrt(rnd());
  const s = Math.sqrt(1 - z * z);
  return [Math.cos(a) * s * r * 1.15, z * r * 0.8, Math.sin(a) * s * r];
});
/* Design: the outline of a page */
const outline = Array.from({ length: COUNT }, (_, i) => {
  const [x, y, w, h] = PAGE[i % PAGE.length];
  let d = rnd() * 2 * (w + h);
  if (d < w) return [x + d, y, 0];
  d -= w;
  if (d < h) return [x + w, y + d, 0];
  d -= h;
  if (d < w) return [x + w - d, y + h, 0];
  return [x, y + h - (d - w), 0];
});
/* Develop: the same page as solid blocks: filled faces on upright edges */
const built = Array.from({ length: COUNT }, (_, i) => {
  const [x, y, w, h, lift] = PAGE[i % PAGE.length];
  const snap = (v, n) => Math.round(v * n) / n;
  if (rnd() < 0.24) {
    return [x + (rnd() > 0.5 ? w : 0), y + (rnd() > 0.5 ? h : 0), -lift * rnd() * 1.5];
  }
  return [x + snap(rnd(), Math.round(w * 13)) * w, y + snap(rnd(), Math.max(2, Math.round(h * 13))) * h, -lift * 1.5];
});
/* Launch: out in the world */
const globe = Array.from({ length: COUNT }, (_, i) => {
  if (i % 6 === 0) {
    const a = rnd() * Math.PI * 2;
    return [Math.cos(a) * 1.42, Math.sin(a) * 0.42, Math.sin(a) * 1.36];
  }
  const y = 1 - (2 * (i + 0.5)) / COUNT;
  const s = Math.sqrt(1 - y * y);
  const a = i * 2.399963;
  return [Math.cos(a) * s, y, Math.sin(a) * s];
});
const SHAPES = [cloud, outline, built, globe];
const PACE = Array.from({ length: COUNT }, rnd);

/** One body of points that becomes each stage of a project in turn. */
export default function ProcessMorph({ steps, at, go }) {
  const now = useRef(null);
  const target = useRef(0);
  target.current = at;

  const canvas = useCanvas((ctx, w, h, time, still, ink) => {
    const shape = SHAPES[target.current % SHAPES.length];
    if (!now.current) now.current = cloud.map((p) => [...p]);
    const flat = target.current === 1 || target.current === 2;
    const yaw = flat ? -0.5 + Math.sin(time * 0.45) * 0.28 : time * 0.22;
    const pitch = flat ? 0.5 : 0.22;
    const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
    const scale = Math.min(w / 3.3, h / 2.5);
    const light = w < 480;

    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < COUNT; i++) {
      // small screens draw half, taken in runs so no part of a shape is lost
      if (light && (i >> 3) % 2) continue;
      const p = now.current[i];
      const q = shape[i];
      const k = still ? 1 : 0.035 + PACE[i] * 0.06;
      p[0] += (q[0] - p[0]) * k;
      p[1] += (q[1] - p[1]) * k;
      p[2] += (q[2] - p[2]) * k;

      const x = p[0] * cy + p[2] * sy;
      const z0 = p[2] * cy - p[0] * sy;
      const y = p[1] * cp - z0 * sp;
      const z = z0 * cp + p[1] * sp;
      const near = 3.6 / (3.6 + z);
      const glow = Math.max(0.1, Math.min(1, 0.62 - z * 0.42));
      const size = (1.25 + PACE[i] * 1.05) * near;
      ctx.fillStyle = PACE[i] > 0.78 ? ink("spark", glow) : ink("line", glow * 0.9);
      ctx.fillRect(w / 2 + x * scale * near, h / 2 + y * scale * near, size, size);
    }
    ctx.globalCompositeOperation = "source-over";
  }, [at]);

  return (
    <div className="sv-morph">
      <canvas ref={canvas} aria-hidden="true" />
      <ol>
        {steps.map((s, i) => (
          <li key={s.title} data-on={at === i}>
            <button type="button" aria-pressed={at === i} onClick={() => go(i)}>
              <h3>{s.title}</h3>
              <p>{s.descShort}</p>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
