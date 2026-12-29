import React, { useEffect, useRef } from "react";
import { PROJECTS } from "../../data/site";

const FLOATING = [
  "Alisha Tours & Travels",
  "Mio Pizzeria",
  "AJ Homes & Lettings Ltd",
  "Komath & Associates",
].map((n) => PROJECTS.find((p) => p.name === n)).filter(Boolean);

/** Client sites hanging in space; the group turns with the pointer. */
export function FloatingSites() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e) => {
      const s = ref.current?.style;
      if (!s) return;
      s.setProperty("--ry", `${-18 + (e.clientX / window.innerWidth - 0.5) * 28}deg`);
      s.setProperty("--rx", `${7 - (e.clientY / window.innerHeight - 0.5) * 18}deg`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <div className="sv-float">
      <div ref={ref}>
        {FLOATING.map((p) => (
          <img key={p.name} src={p.image} alt={`${p.name} website`} width="1400" height="720" />
        ))}
      </div>
    </div>
  );
}

/* The loop slides by half its length, and four sites are narrower than the
   screen, so each half holds the set twice. */
const Strip = ({ items }) => (
  <div className="sv-strip">
    <div>
      {[...items, ...items, ...items, ...items].map((p, i) => (
        <img
          key={`${p.name}-${i}`}
          src={p.image}
          alt={i < items.length ? `${p.name} website` : ""}
          width="1400"
          height="720"
        />
      ))}
    </div>
  </div>
);

export function Strips() {
  const half = Math.ceil(PROJECTS.length / 2);
  return (
    <div className="sv-strips">
      <Strip items={PROJECTS.slice(0, half)} />
      <Strip items={PROJECTS.slice(half)} />
    </div>
  );
}

export function ProjectRing() {
  return (
    <div className="sv-ring">
      <div style={{ "--n": PROJECTS.length }}>
        {PROJECTS.map((p, i) => (
          <img
            key={p.name}
            src={p.image}
            alt={`${p.name} website`}
            width="1400"
            height="720"
            style={{ "--turn": `${(i * 360) / PROJECTS.length}deg` }}
          />
        ))}
      </div>
    </div>
  );
}
