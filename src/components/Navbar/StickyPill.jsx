import React, { useLayoutEffect, useRef } from "react";
import { IS_PRERENDER } from "../../utils/prerender";

const TIME = 950; // ms from one link to the next
const STRANDS = [-0.8, -0.38, 0.42, 0.84]; // where each leaves the body, from top to bottom

const clamp = (v) => Math.max(0, Math.min(1, v));
/* how far through the stretch a..b the move is, eased at both ends */
const part = (p, a, b) => {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const pill = (x, y, w, h) => {
  if (w < 1 || h < 1) return "";
  const r = Math.min(w, h) / 2;
  return `M${x - w / 2 + r} ${y - h / 2}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
};

/** Draws the body part-way (`p`, 0 to 1) from box `a` to box `b`. */
function pull(a, b, p, body, strands) {
  const y = b.y;
  const from = a.x;
  const to = b.x;
  const span = to - from;

  // the old body drains towards the new one, which fills, overshoots and settles
  const left = 1 - part(p, 0.28, 0.72);
  const come = part(p, 0.2, 0.6);
  const shake = p > 0.55 ? Math.sin((p - 0.55) * 30) * Math.exp(-(p - 0.55) * 8) * 0.17 : 0;
  const tail = from + span * 0.3 * (1 - left);
  const neck = b.h * 0.3 * part(p, 0.18, 0.4) * (1 - part(p, 0.46, 0.68));
  const pinch = neck * (0.1 - 0.35 * part(p, 0.3, 0.6));
  const mid = (tail + to) / 2;
  body.setAttribute("d", [
    pill(tail, y, a.w * left, a.h * Math.sqrt(left)),
    pill(to, y, b.w * come * (1 + shake * 0.7), b.h * Math.sqrt(come) * (1 - shake)),
    neck > 0.5 ? `M${tail} ${y - neck}Q${mid} ${y - pinch} ${to} ${y - neck}V${y + neck}Q${mid} ${y + pinch} ${tail} ${y + neck}z` : "",
  ].join(""));

  // strands reach ahead first, then trail behind and thin until they snap
  strands.forEach((el, i) => {
    const lane = STRANDS[i];
    const tip = part(p, 0.02 * i, 0.24 + 0.03 * i);
    const free = part(p, 0.62 + 0.05 * i, 0.9 + 0.025 * i);
    const x1 = from + span * free;
    const x2 = from + span * tip;
    const y1 = y + lane * a.h * 0.42;
    const y2 = y + STRANDS[[1, 0, 3, 2][i]] * b.h * 0.4;
    const sag = lane * 9 * Math.sin(p * Math.PI) + 4 * Math.sin(p * 16 + i * 2);
    el.setAttribute("d", `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag} ${x2} ${y2}`);
    el.setAttribute("stroke-width", p >= 1 ? 0 : (3.5 + (i % 3 ? 0 : 1.7)) * (1 - 0.4 * part(p, 0.5, 0.95)));
  });
}

/** The menu's highlight: a sticky mass that drags itself from link to link. */
export default function StickyPill({ current }) {
  const svg = useRef(null);
  const at = useRef(null);

  useLayoutEffect(() => {
    if (IS_PRERENDER) return;
    const menu = svg.current.closest(".nav-menu");
    const [body, ...strands] = svg.current.querySelectorAll("[data-part]");
    const box = () => {
      const link = menu.querySelector(".nav-link.active");
      return link && {
        link,
        x: link.offsetLeft + link.offsetWidth / 2, y: link.offsetTop + link.offsetHeight / 2,
        w: link.offsetWidth, h: link.offsetHeight,
      };
    };
    /* a word is dark only while the highlight is behind it: the old one until the mass
       leaves, the new one once it lands, and any between them as it passes */
    const ink = (p) => menu.querySelectorAll(".nav-link").forEach((link) => {
      const x = link.offsetLeft + link.offsetWidth / 2;
      const between = from && to && (x - from.x) * (x - to.x) < 0;
      const covered = link === to?.link ? p > 0.42 : link === from?.link ? p < 0.52 : between && p > 0.4 && p < 0.6;
      link.toggleAttribute("data-ink", Boolean(covered));
    });
    const from = at.current;
    let to = box();
    let frame = 0;
    let moving = false;
    const rest = () => {
      to = box();
      if (!to) return body.setAttribute("d", "");
      pull(to, to, 1, body, strands);
      at.current = to;
      ink(1);
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 900px)").matches;
    if (!from || !to || still || Math.abs(from.x - to.x) < 2) rest();
    else {
      moving = true;
      const start = performance.now();
      const run = (now) => {
        const p = clamp((now - start) / TIME);
        // left half-way, the next move starts from wherever the mass is
        at.current = p < 0.45 ? from : to;
        pull(from, to, p, body, strands);
        ink(p);
        if (p < 1) frame = requestAnimationFrame(run);
        else {
          moving = false;
          rest();
        }
      };
      run(start);
    }
    // fonts arriving or the window changing moves the links
    const size = new ResizeObserver(() => !moving && rest());
    size.observe(menu);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
    };
  }, [current]);

  return (
    <svg className="nav-sticky" ref={svg} aria-hidden="true">
      <defs>
        {/* blurring, then hardening the edge, makes parts that come close run together */}
        <filter id="nav-goo" filterUnits="userSpaceOnUse" x="-60" y="-40" width="1000" height="160" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="2.5" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -7" />
        </filter>
        <linearGradient id="nav-ink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="42">
          <stop style={{ stopColor: "var(--btn)" }} /><stop offset="1" style={{ stopColor: "var(--btn-2)" }} />
        </linearGradient>
      </defs>
      <g filter="url(#nav-goo)" fill="url(#nav-ink)" stroke="url(#nav-ink)" strokeWidth="0" strokeLinecap="round">
        <path data-part="body" />
        {STRANDS.map((s) => <path key={s} data-part="strand" fill="none" strokeWidth="0" />)}
      </g>
    </svg>
  );
}
