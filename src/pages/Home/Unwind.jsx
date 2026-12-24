import React from "react";
import Ticks from "../../components/Ticks";
import { PROCESS } from "../../data/site";

/* Strands that start out loose and settle into a single line */
const STRANDS = Array.from({ length: 21 }, (_, k) => {
  const [wave, phase, reach] = [5 + (k % 5) * 1.6, k * 1.37, 26 + ((k * 7) % 11) * 5.2];
  return Array.from({ length: 121 }, (__, i) => {
    const t = i / 120;
    const loose = Math.max(0, 1 - t / 0.78) ** 1.35;
    const y = 86 + loose * reach * (Math.sin(t * wave * 2.4 + phase) + 0.35 * Math.sin(t * wave * 5 + phase * 2));
    return `${i ? "L" : "M"}${(t * 1130).toFixed(1)} ${y.toFixed(1)}`;
  }).join("");
});

/** The process: loose ideas unwind into one live product, and each step hangs from the line where it happens. */
export default function Unwind({ at, go }) {
  return (
    <div className="hm-unwind" data-done={at === PROCESS.length - 1} style={{ "--drawn": (at + 1) / PROCESS.length }}>
      <svg viewBox="0 0 1200 172" aria-hidden="true">
        <g>{STRANDS.map((d) => <path key={d} d={d} />)}</g>
        <g className="hm-drawn">{STRANDS.map((d) => <path key={d} d={d} />)}</g>
        <circle cx="1130" cy="86" r="7" />
      </svg>
      <ol>
        {PROCESS.map((p, i) => (
          <li key={p.title} data-on={i === at} data-past={i < at}>
            <h3><button type="button" aria-current={i === at ? "step" : undefined} onClick={() => go(i)}>{p.title}</button></h3>
            <p>{p.desc}</p>
          </li>
        ))}
      </ol>
      <Ticks names={PROCESS.map((p) => p.title)} at={at} go={go} />
    </div>
  );
}
