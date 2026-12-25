import React, { useEffect, useRef } from "react";
import useCanvas from "../../utils/useCanvas";
import { SECTORS } from "../../data/site";

const half = Math.ceil(SECTORS.length / 2);
const LINES = [SECTORS.slice(0, half), SECTORS.slice(half)];

/* Only this strip uses the typeface, so only its letters are fetched. */
const LETTERS = [...new Set(SECTORS.join(""))].sort().join("");
const FONT = `https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap&text=${encodeURIComponent(LETTERS)}`;
const face = (italic, size) => `${italic ? "italic " : ""}400 ${size}px "Instrument Serif", Georgia, serif`;

/** The sectors we work in, gliding along a slow wave that swells under the pointer. */
export default function SectorFlow() {
  const letters = useRef({});
  const swell = useRef({ x: 0, aim: 0, on: 0, lift: 0 });

  /* Where each letter sits along its line, measured once per size. Measuring
     whole beginnings of words keeps the typeface's own letter spacing. */
  const layout = (ctx, size) => {
    if (letters.current.size === size) return letters.current.lines;
    const lines = LINES.map((words) => {
      let x = 0;
      const set = words.flatMap((word, w) => {
        const italic = w % 2 === 1;
        ctx.font = face(italic, size);
        const placed = [...word].map((char, i) => {
          const from = ctx.measureText(word.slice(0, i)).width;
          const to = ctx.measureText(word.slice(0, i + 1)).width;
          return { char, italic, x: x + (from + to) / 2 };
        });
        x += ctx.measureText(word).width + size * 0.62;
        return placed;
      });
      return { set, length: x };
    });
    letters.current = { size, lines };
    return lines;
  };

  const canvas = useCanvas((ctx, w, h, t, still, ink) => {
    const size = Math.round(Math.max(46, Math.min(92, w * 0.066)));
    const lines = layout(ctx, size);
    const s = swell.current;
    s.x += (s.aim - s.x) * 0.05;
    s.lift += (s.on - s.lift) * 0.04;
    const time = still ? 0 : t;
    const wave = (x) =>
      Math.sin(x / Math.max(190, w * 0.17) + time * 0.32) * size * 0.3 -
      s.lift * size * 0.34 * Math.exp(-(((x - s.x) / (w * 0.13)) ** 2));

    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    lines.forEach(({ set, length }, n) => {
      const base = h * (n ? 0.83 : 0.42);
      const shift = (n ? 1 : -1) * time * 34 + n * size * 2;
      const copies = Math.ceil(w / length) + 1;
      [false, true].forEach((italic) => {
        ctx.font = face(italic, size);
        ctx.fillStyle = italic ? ink("spark", 1) : "#faf9f9";
        set.forEach((l) => {
          if (l.italic !== italic) return;
          for (let c = 0; c < copies; c++) {
            const span = length * copies;
            const x = ((((l.x + c * length + shift) % span) + span) % span) - size;
            if (x > w + size) continue;
            // letters come up out of nothing at one side and settle back at the other
            const edge = Math.max(0, Math.min(1, Math.min(x, w - x) / (w * 0.26)));
            ctx.globalAlpha = edge * edge * (3 - 2 * edge);
            if (ctx.globalAlpha < 0.01) continue;
            const y = wave(x);
            ctx.save();
            ctx.translate(x, base + y);
            ctx.rotate(Math.atan2(wave(x + 2) - y, 2));
            ctx.fillText(l.char, 0, 0);
            ctx.restore();
          }
        });
      });
    });
    ctx.globalAlpha = 1;
  });

  useEffect(() => {
    // measure again once the typeface has arrived
    Promise.all([false, true].map((i) => document.fonts.load(face(i, 40), LETTERS)))
      .then(() => { letters.current = {}; })
      .catch(() => {});
  }, []);

  const follow = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    swell.current.aim = ((e.clientX - box.left) / box.width) * e.currentTarget.clientWidth;
    if (!swell.current.on) swell.current.x = swell.current.aim;
    swell.current.on = 1;
  };

  return (
    <>
      <link rel="stylesheet" href={FONT} precedence="default" />
      <canvas ref={canvas} className="ab-flow" aria-hidden="true" onPointerMove={follow} onPointerLeave={() => { swell.current.on = 0; }} />
      <ul className="ab-sectors">{SECTORS.map((s) => <li key={s}>{s}</li>)}</ul>
    </>
  );
}
