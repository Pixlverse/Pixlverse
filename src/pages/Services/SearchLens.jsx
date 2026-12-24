import React, { useEffect, useRef } from "react";

const TERMS = [
  "coffee shop london", "hotel near me", "best brunch dubai", "dentist open now",
  "lawyer in doha", "wedding photographer", "travel agency", "gym near me",
  "flats for rent", "car service", "online tuition", "interior designer",
];
const WORDS = Array.from({ length: 60 }, (_, i) =>
  i % 7 === 3 ? "your business" : TERMS[(i * 5) % TERMS.length]
);
const Words = () =>
  WORDS.map((t, i) => (
    <React.Fragment key={i}>
      {t === "your business" ? <b>{t}</b> : <span>{t}</span>}{" "}
    </React.Fragment>
  ));

/** A lens over a crowd of searches. It drifts until a pointer takes it. */
export default function SearchLens() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let held = false;
    let frame = 0;
    const put = (x, y) => {
      el.style.setProperty("--x", x);
      el.style.setProperty("--y", y);
    };
    const move = (e) => {
      held = true;
      const r = el.getBoundingClientRect();
      const zoom = r.width / el.offsetWidth;
      put(`${(e.clientX - r.left) / zoom}px`, `${(e.clientY - r.top) / zoom}px`);
    };
    const leave = () => { held = false; };
    const drift = (t) => {
      if (!held) put(`${50 + 27 * Math.sin(t / 2900)}%`, `${50 + 14 * Math.sin(t / 1900)}%`);
      frame = requestAnimationFrame(drift);
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(drift);
    });
    seen.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <div className="sv-lens" ref={ref} aria-hidden="true">
      <div className="sv-lens-far"><Words /></div>
      <div className="sv-lens-near"><Words /></div>
      <i />
    </div>
  );
}
