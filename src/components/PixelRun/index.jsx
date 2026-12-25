import React, { useRef, useState } from "react";
import useCanvas from "../../utils/useCanvas";
import { PLANTS, leap, newRun, step } from "./run";
import "./pixelrun.css";

const COLOURS = { g: "#fe8025", d: "#c04a07", w: "#ffe6cf", k: "#111110", b: "#918780", c: "#524c47" };

const BODY = [
  ".................d...d..",
  ".................gd.gd..",
  ".................ggggg..",
  ".ww.............gggggg..",
  "wwwgg...........ggkgggg.",
  "wwgggggd.......ggggggggk",
  ".wgggggggggggggggggwwww.",
  "...ggggggggggggggggww...",
  ".....dgggggggggggww.....",
  "......ggggggggggggw.....",
];
const LEGS = {
  wide: ["....ggg.g......gg.gg....", "...gg....g......g...gg..", "...d.....dd......d....d."],
  close: ["......ggg......ggg......", ".......g.gg..gg.g.......", "........dd.dd...dd......"],
  leap: ["....gggg........gggg....", "..dgg..............ggd..", "........................"],
};

const paint = (ctx, art, x, y, px) =>
  art.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      const ink = row[c];
      if (ink === ".") continue;
      let end = c;
      while (row[end + 1] === ink) end++;
      ctx.fillStyle = COLOURS[ink];
      ctx.fillRect(Math.round(x) + c * px, Math.round(y) + r * px, (end - c + 1) * px, px);
      c = end;
    }
  });

/** A pixel fox leaping over plants along the top of the footer. It runs by itself; a tap takes over. */
export default function PixelRun() {
  const run = useRef(null);
  if (!run.current) run.current = newRun();
  const then = useRef(0);
  const acted = useRef(0);
  const count = useRef(null);
  const [mode, setMode] = useState("auto");

  const canvas = useCanvas((ctx, w, h, t, still) => {
    const r = run.current;
    const px = w < 600 ? 3 : 4;
    const ground = h - 5 * px;
    const foxX = Math.max(20, Math.min(w * 0.14, 190));
    if (still) r.plants = [0.34, 0.6, 0.84].map((x, kind) => ({ x: w * x, kind }));
    else step(r, Math.min(0.04, Math.max(0, t - then.current)), w, px, foxX);
    then.current = t;

    // low hills far behind, cut from the same pixels
    const tile = px * 5;
    const from = Math.floor((r.far * 0.16) / tile);
    ctx.fillStyle = "rgba(122,113,106,.13)";
    for (let i = 0; i <= w / tile + 1; i++) {
      const n = from + i;
      const up = Math.round(5 + 4 * Math.sin(n * 0.21) + 3 * Math.sin(n * 0.083 + 2)) * px * 1.5;
      if (up > 0) ctx.fillRect(Math.round(i * tile - ((r.far * 0.16) % tile)), ground - up, tile, up);
    }

    ctx.fillStyle = "rgba(196,187,180,.55)";
    ctx.fillRect(0, ground, w, px / 2);
    ctx.fillStyle = "rgba(196,187,180,.26)";
    for (let i = 0; i < w / 90 + 2; i++) {
      const n = Math.floor(r.far / 90) + i;
      ctx.fillRect(Math.round(i * 90 - (r.far % 90) + ((n * 37) % 50)), ground + px * (1.5 + (n % 2) * 1.25), px * (3 + (n % 3) * 2), px / 2);
    }

    r.plants.forEach((p) => paint(ctx, PLANTS[p.kind], p.x, ground - PLANTS[p.kind].length * px, px));
    const legs = r.y > 0 ? LEGS.leap : Math.floor(r.far / 26) % 2 ? LEGS.close : LEGS.wide;
    paint(ctx, [...BODY, ...legs], foxX, ground - 13 * px - r.y, px);

    if (count.current) count.current.textContent = r.leaps;
    if (r.mode !== mode) setMode(r.mode);
  });

  const act = () => {
    if (performance.now() - acted.current < 250) return; // one press can arrive as two events
    acted.current = performance.now();
    leap(run.current);
  };

  return (
    <button
      type="button"
      className="px-run"
      aria-label="A small game: press to make the pixel fox leap over the plants"
      onPointerDown={(e) => {
        // a finger may only be scrolling past, so touch starts the game on a full tap
        if (e.pointerType === "mouse" || mode === "play") act();
      }}
      onClick={act}
      onKeyDown={(e) => {
        if (![" ", "Enter", "ArrowUp"].includes(e.key)) return;
        e.preventDefault();
        if (!e.repeat) act();
      }}
    >
      <canvas ref={canvas} aria-hidden="true" />
      <span aria-hidden="true">
        {mode === "auto" && "Tap to help the fox leap"}
        {mode === "play" && <>Leaps <b ref={count}>0</b></>}
        {mode === "over" && <>Tangled! Leaps <b>{run.current.leaps}</b>. Tap to run again</>}
      </span>
    </button>
  );
}
