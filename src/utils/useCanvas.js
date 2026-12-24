import { useEffect, useRef } from "react";
import { IS_PRERENDER } from "./prerender";

/**
 * Drives a canvas at device resolution, only while it is on screen.
 * `draw(ctx, w, h, seconds, still, ink)` gets CSS pixels, and `ink(name, alpha)`
 * returns a palette colour from styles/theme.css. With reduced motion it paints
 * still frames: one on mount, and one whenever `deps` change.
 */
export default function useCanvas(draw, deps = []) {
  const ref = useRef(null);
  const latest = useRef(draw);
  latest.current = draw;
  const paint = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas && !IS_PRERENDER && canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const style = getComputedStyle(canvas);
    const palette = Object.fromEntries(
      ["line", "mid", "spark"].map((n) => [n, style.getPropertyValue(`--${n}`).trim().replace(/\s+/g, ",")])
    );
    const ink = (name, alpha) => `rgba(${palette[name]},${alpha})`;
    let w = 0;
    let h = 0;
    let frame = 0;

    const render = (ms) => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      latest.current(ctx, w, h, ms / 1000, still, ink);
    };
    const loop = (ms) => {
      render(ms);
      frame = requestAnimationFrame(loop);
    };
    paint.current = still ? () => render(4000) : null;

    const size = new ResizeObserver(([entry]) => {
      w = entry.contentRect.width;
      h = entry.contentRect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(still ? 4000 : performance.now());
    });
    size.observe(canvas);

    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    seen.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
    };
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => paint.current?.(), deps);

  return ref;
}
