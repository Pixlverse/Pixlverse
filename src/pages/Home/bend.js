/* Draws words as they look through a curved lens: largest in the middle, smaller and
   bent towards the rim. Every letter is placed and stretched on its own, so the text stays sharp. */
const CURVE = 1.25; // how soon the edge starts to squeeze; lower is a rounder glass
const STRAIGHT = 0.95; // how straight the shown word gets
const ARC = 0.03; // the slight bend it keeps: the rise of its middle, as a share of its width
const FONT = '"Familjen Grotesk", system-ui, sans-serif';

/** Where a point (px from the middle of the view) lands, and how it is stretched there. */
export const through = (sx, sy, r, power) => {
  const q = Math.hypot(sx, sy);
  const bend = 1 + ((power * q) / r / CURVE) ** 2;
  const across = power / Math.sqrt(bend);
  return { x: sx * across, y: sy * across, across, along: power / bend ** 1.5, ux: q ? sx / q : 1, uy: q ? sy / q : 0 };
};

const cache = new Map();
/* the letters of a text, each with its distance from the text's centre */
const letters = (ctx, text, size, weight) => {
  const key = `${weight}|${size}|${text}`;
  if (cache.has(key)) return cache.get(key);
  if (cache.size > 300) cache.clear();
  ctx.font = `${weight} ${size}px ${FONT}`;
  const tight = -0.015 * size;
  const all = [...text];
  const total = ctx.measureText(text).width + tight * (all.length - 1);
  const list = all.map((ch, i) => {
    const w = ctx.measureText(ch).width;
    const end = ctx.measureText(all.slice(0, i + 1).join("")).width; // keeps the kerning
    return { ch, x: end - w / 2 + tight * i - total / 2 };
  });
  const made = { list, total };
  cache.set(key, made);
  return made;
};
export const forget = () => cache.clear();

/* a shown line sits on a shallow arc `span` px wide: how far x px from its middle has dropped, and the tilt there */
const arc = (x, span) => ({ drop: ARC * span * ((2 * x) / span) ** 2 - (ARC * span) / 3, tilt: Math.atan((8 * ARC * x) / span) });

/** words: [{ x, y, made, note, glow }] in wall px. The view is centred on (fx, fy). */
export function drawThrough(ctx, { r, scale, fx, fy, power, size, words, ink, mark }) {
  /* `flat` is how far a line has straightened: { by: 0..1, k: its even size, x, y: where its middle sits, span } */
  const put = (sx, sy, dx, flat) => {
    const p = through(sx, sy, r, power);
    const d = p.along - p.across;
    const { drop, tilt } = arc(dx * flat.k, flat.span);
    const [cos, sin] = [Math.cos(tilt) * flat.k, Math.sin(tilt) * flat.k];
    const to = (bent, straight) => scale * (bent + (straight - bent) * flat.by);
    ctx.setTransform(
      to(p.across + d * p.ux * p.ux, cos), to(d * p.ux * p.uy, sin),
      to(d * p.ux * p.uy, -sin), to(p.across + d * p.uy * p.uy, cos),
      to(p.x, flat.x + dx * flat.k) + scale * r, to(p.y, flat.y + drop) + scale * r
    );
  };
  const write = (text, cx, cy, px, weight, flat) => {
    const { list } = letters(ctx, text, px, weight);
    ctx.font = `${weight} ${px}px ${FONT}`;
    list.forEach((l) => {
      put(cx + l.x, cy, l.x, flat);
      ctx.fillText(l.ch, 0, 0);
    });
  };
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  words.forEach((word) => {
    const cx = word.x - fx;
    const cy = word.y - fy - size * 0.2 * word.glow;
    if (Math.abs(cy) > r * 1.7 || Math.abs(cx) > r * 1.7 + size * 6) return;
    // the word being shown straightens so it reads easily; the rest stay bent
    const mid = through(cx, cy, r, power);
    const wide = letters(ctx, word.made, size, 600).total;
    const flat = { by: word.glow * STRAIGHT, k: Math.min(power, (r * 1.76) / wide), x: mid.x, y: mid.y };
    flat.span = wide * flat.k;
    if (word.glow > 0.02) {
      // the marker stroke behind the word bends with it
      const half = wide / 2 + size * 0.14;
      const points = [];
      for (let i = 0; i <= 24; i++) points.push([-half + (2 * half * word.glow * i) / 24, size * 0.12]);
      for (let i = 24; i >= 0; i--) points.push([-half + (2 * half * word.glow * i) / 24, size * 0.5]);
      ctx.setTransform(scale, 0, 0, scale, scale * r, scale * r);
      ctx.beginPath();
      points.forEach(([px, py]) => { const p = through(cx + px, cy + py, r, power); 
        ctx.lineTo(p.x + (flat.x + px * flat.k - p.x) * flat.by, p.y + (flat.y + py * flat.k + arc(px * flat.k, flat.span).drop - p.y) * flat.by);
      });
      ctx.globalAlpha = 1;
      ctx.fillStyle = mark;
      ctx.fill();
    }
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.36 + 0.64 * word.glow;
    write(word.made, cx, cy, size, 600, flat);
    if (word.glow > 0.02) {
      ctx.globalAlpha = word.glow;
      const small = letters(ctx, word.note, size * 0.5, 600).total;
      write(word.note, cx, cy + size * 0.92, size * 0.5, 600, {
        by: flat.by, span: flat.span, k: Math.min(1.5, (r * 1.6) / small), x: mid.x, y: mid.y + size * (0.5 * flat.k + 0.52),
      });
    }
  });
  ctx.globalAlpha = 1;
}
