import React, { useRef } from "react";
import useCanvas from "../../utils/useCanvas";

/* One set of solid blocks that rebuilds itself for each reason. */
const N = 49;
const TAU = Math.PI * 2;
/* a block looks the same after half a turn, so angles stay short */
const turn = (a) => a - Math.PI * Math.round(a / Math.PI);
const NONE = [0, 0, 0, 0, 0, 0, 0, 0, 0];

/* Each form gives block `i`: centre x y z (y points down), size x y z,
   tilt, spin, and how warm it is. The order matches WHY_POINTS. */
const FORMS = [
  // details: every block cut to fit, and the last one sliding into place
  (i, t) => {
    if (i === 48) return NONE;
    const lift = i === 3 ? 0.42 * Math.max(0, Math.sin(t * 1.1)) ** 2 : 0;
    return [
      ((i % 4) - 1.5) * 0.43, (Math.floor(i / 16) - 1) * 0.43 + 0.08 - lift, ((Math.floor(i / 4) % 4) - 1.5) * 0.43,
      0.41, 0.41, 0.41, 0, 0, i === 3 ? 1 : 0,
    ];
  },
  // found: one tower standing clear of everything around it
  (i, t) => {
    const x = (i % 7) - 3;
    const z = Math.floor(i / 7) - 3;
    const r = Math.hypot(x, z);
    const h = r === 0 ? 1.65 : 0.16 + 0.42 * Math.exp(-r * 0.55) + 0.05 * Math.sin(t * 1.3 + x + z * 1.7);
    return [x * 0.31, 0.72 - h / 2, z * 0.31, 0.26, h, 0.26, 0, 0, r === 0 ? 1 : 0];
  },
  // plain English: what we say, and what we do, matching bar for bar
  (i, t) => {
    if (i === 48) return NONE;
    const n = i >> 1;
    const done = i % 2;
    const h = 0.14 + 0.85 * Math.abs(Math.sin(n * 0.42 + t * 0.7) * Math.cos(n * 0.19 - t * 0.4));
    return [(n - 11.5) * 0.112, 0.5 - h / 2, done ? -0.36 : 0.36, 0.082, h, 0.26, 0, 0, done];
  },
  // one roof: design and engineering wound round each other
  (i) => {
    if (i === 48) return NONE;
    const n = i >> 1;
    const a = n * 0.3 + (i % 2) * Math.PI;
    return [(n - 11.5) * 0.114, 0.52 * Math.cos(a), 0.52 * Math.sin(a), 0.1, 0.2, 0.24, turn(a), 0, i % 2];
  },
  // after launch: a ring with a crest that never stops going round
  (i, t) => {
    const a = (i / N) * TAU;
    const behind = (((t * 0.9 - a) % TAU) + TAU) % TAU;
    const crest = Math.max(0, 1 - behind / 2.2) * Math.min(1, (TAU - behind) / 0.3 + behind * 4);
    const h = 0.24 + 0.55 * crest;
    return [Math.cos(a), 0.3 - h / 2, Math.sin(a), 0.36, h, 0.075, 0, turn(a), crest > 0.12 ? 1 : 0];
  },
];

/* corners of a block, and its faces wound to point outwards */
const CORNERS = [...Array(8).keys()].map((c) => [c & 1 ? 0.5 : -0.5, c & 2 ? 0.5 : -0.5, c & 4 ? 0.5 : -0.5]);
const FACES = [[0, 1, 3, 2], [5, 4, 6, 7], [4, 0, 2, 6], [1, 5, 7, 3], [4, 5, 1, 0], [2, 3, 7, 6]];
/* lit face colours, in step with --mid and --hi in styles/theme.css */
const STONE = [150, 142, 135];
const ORANGE = [255, 138, 48];
const LIGHT = [-0.42, -0.78, -0.46];

export default function ReasonForm({ at }) {
  const blocks = useRef(null);
  const last = useRef(0);
  const aim = useRef([0, 0]);
  const lean = useRef([0, 0]);

  const canvas = useCanvas((ctx, w, h, t, still) => {
    const fresh = !blocks.current;
    if (fresh) blocks.current = FORMS[at] && [...Array(N).keys()].map((i) => FORMS[at](i, t));
    const dt = Math.min(0.05, Math.max(0, t - last.current));
    last.current = t;
    lean.current = lean.current.map((v, k) => v + (aim.current[k] - v) * (1 - Math.exp(-dt * 5)));

    // sways instead of spinning, so each form keeps its best side in view
    const yaw = 0.6 + 0.26 * Math.sin(t * 0.35) + lean.current[0] * 0.8;
    const tilt = 0.5 + lean.current[1] * 0.5;
    const [cy, sy, cx, sx] = [Math.cos(yaw), Math.sin(yaw), Math.cos(tilt), Math.sin(tilt)];
    const size = Math.min(w / 3, h / 2.5);
    const view = (x, y, z) => {
      const rz = z * cy - x * sy;
      return [x * cy + z * sy, y * cx - rz * sx, rz * cx + y * sx];
    };

    const solid = blocks.current.map((b, i) => {
      const to = FORMS[at](i, t);
      // each block moves at its own pace, so the set streams between forms
      const k = still ? 1 : 1 - Math.exp(-dt * (3 + (i % 7) * 0.55));
      for (let j = 0; j < 9; j++) b[j] += (to[j] - b[j]) * k;
      const [x, y, z, bx, by, bz, rx, ry, warm] = b;
      const [ca, sa, cb, sb] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry)];
      const points = CORNERS.map(([u, v, q]) => {
        const [lx, ly, lz] = [u * bx, v * by, q * bz];
        const ty = ly * ca - lz * sa;
        const tz = ly * sa + lz * ca;
        return view(x + lx * cb - tz * sb, y + ty, z + lx * sb + tz * cb);
      });
      return { points, warm, deep: view(x, y, z)[2], seen: Math.min(bx, by, bz) > 0.01 };
    });

    solid.filter((b) => b.seen).sort((a, b) => b.deep - a.deep).forEach(({ points, warm, deep }) => {
      const flat = points.map(([x, y, z]) => {
        const near = 4.4 / (4.4 + z);
        return [w / 2 + x * size * near, h / 2 + y * size * near];
      });
      FACES.forEach((f) => {
        const [a, b, c] = f.map((n) => flat[n]);
        if ((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) <= 0) return;
        const [p, q, r] = f.map((n) => points[n]);
        const u = q.map((v, k) => v - p[k]);
        const v = r.map((m, k) => m - q[k]);
        const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        const len = Math.hypot(...n) || 1;
        // the winding puts the outward normal on the far side of this product
        const lit = Math.abs(n.reduce((s, m, k) => s + (m / len) * LIGHT[k], 0));
        const shade = (0.24 + 0.78 * lit) * (1 - Math.max(0, deep) * 0.16);
        ctx.fillStyle = `rgb(${STONE.map((m, k) => Math.round((m + (ORANGE[k] - m) * warm) * shade)).join(",")})`;
        ctx.strokeStyle = ctx.fillStyle;
        ctx.beginPath();
        f.forEach((k, j) => ctx[j ? "lineTo" : "moveTo"](flat[k][0], flat[k][1]));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    });
  }, [at]);

  const follow = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    aim.current = [(e.clientX - box.left) / box.width - 0.5, (e.clientY - box.top) / box.height - 0.5];
  };

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      onPointerMove={follow}
      onPointerLeave={() => { aim.current = [0, 0]; }}
    />
  );
}
