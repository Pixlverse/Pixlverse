import React from "react";

/** Where you are in a set of scroll steps. Each mark jumps to its step. */
export default function Ticks({ names, at, go }) {
  return (
    <div className="sv-ticks">
      {names.map((name, i) => (
        <button key={name} type="button" aria-label={name} aria-current={i === at} data-past={i <= at} onClick={() => go(i)} />
      ))}
    </div>
  );
}
