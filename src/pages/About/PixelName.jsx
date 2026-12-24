import React, { useEffect, useRef } from "react";
import useCanvas from "../../utils/useCanvas";

const FONT = (px) => `700 ${px}px "Familjen Grotesk", system-ui, sans-serif`;

/* where the squares go so that together they spell the name */
function spell(w, h) {
  const page = document.createElement("canvas");
  page.width = w;
  page.height = h;
  const c = page.getContext("2d", { willReadFrequently: true });
  c.font = FONT(100);
  const px = Math.min((w * 0.985 * 100) / c.measureText("pixlverse").width, h * 1.02);
  c.font = FONT(px);
  c.textBaseline = "alphabetic";
  c.fillText("pixlverse", 0, h * 0.74);
  const { data } = c.getImageData(0, 0, w, h);
  const gap = Math.max(2.6, w / 300);
  const dots = [];
  for (let y = gap / 2; y < h; y += gap) {
    for (let x = gap / 2; x < w; x += gap) {
      if (data[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 120) {
        const n = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
        dots.push({ hx: x, hy: y, x: x + (n - 0.5) * w * 0.5, y: h * ((n * 7) % 1), n });
      }
    }
  }
  return { dots, gap };
}

/** The studio's name in pixels. They part around the pointer and drift off as you scroll. */
export default function PixelName() {
  const made = useRef(null);
  const size = useRef("");
  const hand = useRef(null);
  const ref = useCanvas((ctx, w, h, time, still, ink) => {
    const [W, H] = [Math.floor(w), Math.floor(h)];
    if (size.current !== `${W}x${H}`) {
      size.current = `${W}x${H}`;
      made.current = spell(W, H);
    }
    const { dots, gap } = made.current;
    const gone = still ? 0 : Math.max(0, Math.min(1, (90 - ctx.canvas.getBoundingClientRect().top) / (h * 1.3)));
    const reach = Math.min(90, w * 0.12);
    const [gold, blue] = [ink("spark", 1), ink("line", 1)];
    let last;
    for (const d of dots) {
      let tx = d.hx + gone * (d.n - 0.4) * 260;
      let ty = d.hy - gone * (30 + d.n * 220);
      if (hand.current) {
        const [dx, dy] = [d.hx - hand.current[0], d.hy - hand.current[1]];
        const far = Math.hypot(dx, dy) || 1;
        if (far < reach) {
          const push = (1 - far / reach) ** 2 * 62;
          tx += (dx / far) * push;
          ty += (dy / far) * push;
        }
      }
      const k = still ? 1 : 0.06 + d.n * 0.07;
      d.x += (tx - d.x) * k;
      d.y += (ty - d.y) * k;
      const shine = still ? 0 : Math.max(0, Math.sin(d.hx * 0.011 - time * 1.1 + d.n * 0.7)) ** 6;
      const s = gap * (0.66 + 0.12 * d.n + shine * 0.12);
      // one colour, with gold only where the light passes over
      const tone = shine > 0.35 + d.n * 0.4 ? gold : blue;
      if (tone !== last) ctx.fillStyle = last = tone;
      ctx.globalAlpha = (0.62 + d.n * 0.22 + shine * 0.3) * (1 - gone * 0.8);
      ctx.fillRect(d.x - s / 2, d.y - s / 2, s, s);
    }
    ctx.globalAlpha = 1;
  });

  useEffect(() => {
    // the letters are measured again once the real typeface has arrived
    document.fonts?.load(FONT(100), "pixlverse").then(() => { size.current = ""; }).catch(() => {});
  }, []);

  const move = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const zoom = box.width / e.currentTarget.offsetWidth;
    hand.current = [(e.clientX - box.left) / zoom, (e.clientY - box.top) / zoom];
  };
  return (
    <canvas
      className="ab-name" ref={ref} aria-hidden="true"
      onPointerMove={move} onPointerLeave={() => { hand.current = null; }}
    />
  );
}
