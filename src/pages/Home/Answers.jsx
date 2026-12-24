import React, { useState } from "react";

/** A big Q and a big A, with every question as a key underneath. On phones each answer opens under its question. */
export default function Answers({ items }) {
  const [at, setAt] = useState(0);
  return (
    <div className="hm-answers">
      {items.map((f, i) => (
        <div key={f.q} data-on={i === at}>
          <strong aria-hidden="true">{f.q}</strong>
          <h3>
            <button type="button" aria-expanded={i === at} aria-controls={`answer-${i}`} onClick={() => setAt(i)}>{f.q}</button>
          </h3>
          <p id={`answer-${i}`}>{f.a}</p>
        </div>
      ))}
    </div>
  );
}
