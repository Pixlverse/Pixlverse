import React from "react";
import { Desk, Phone, kindOf } from "../../components/SiteSketch";

const KIND = kindOf("booking");
const STAGES = ["A rough idea", "A prototype to click through", "The first version", "Growing with its users"];

/** One idea on its way to being a product: sketched, outlined, built, then growing. */
export default function IdeaBuild({ points, at, go }) {
  return (
    <>
      <div className="sv-idea" data-stage={at} aria-hidden="true">
        <div>
          <Desk kind={KIND} name={KIND.sample} />
          {/* drawn by hand, before anything exists */}
          <svg viewBox="0 0 400 290" fill="none">
            <path pathLength="1" d="M14 20C120 13 270 17 386 14c4 80 1 170 3 258-118 6-250 1-374 5C9 190 16 100 12 19" />
            <path pathLength="1" d="M14 50c120-5 250 3 372-3M34 34c18-3 34 2 52-1" />
            <path pathLength="1" d="M36 92c40-6 96 3 142-3M35 112c36 4 70-5 112 0M36 142c44-3 80 3 120-1M37 156c30 2 62-3 92 0" />
            <path pathLength="1" d="M38 182c28-5 58-3 82-1 3 10 2 18 0 27-26 3-56 2-81 0-3-9-3-17 0-28" />
            <path pathLength="1" d="M228 246c-2-52-6-104 14-132 28-36 88-34 108 2 16 32 10 86 11 130-44 4-88-1-134 1" />
            <path pathLength="1" d="M232 226c24-34 38-52 52-42s22 24 32 14 28-20 42 8M322 134c10-7 20 2 17 12s-20 9-21-2 6-10 8-10" />
            <path pathLength="1" d="M130 214c26 22 52 24 82 6M202 214l12 5-4 13" />
          </svg>
          <Phone kind={KIND} name={KIND.sample} />
        </div>
        <p>{STAGES[at]}</p>
      </div>
      <ul className="sv-switch">
        {points.map((p, i) => (
          <li key={p}><button type="button" aria-pressed={at === i} onClick={() => go(i)}>{p}</button></li>
        ))}
      </ul>
    </>
  );
}
