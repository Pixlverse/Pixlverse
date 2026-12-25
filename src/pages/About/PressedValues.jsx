import React, { useRef } from "react";
import { useInView } from "framer-motion";
import { VALUES } from "../../data/site";

const PAIRS = VALUES.map(({ title, text }) => {
  const [keep, drop] = title.split(" over ");
  return { title, text, keep, drop, fit: Math.max(keep.length, drop.length) };
});
const LETTERS = PAIRS.reduce((sum, { fit }) => sum + fit, 0);

function Pair({ keep, drop, text, fit, turn }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  return (
    <li ref={ref} data-on={seen} style={{ "--fit": fit, "--turn": turn }}>
      <h3>
        <span>{keep}</span><i> over </i><span>{drop}</span>
      </h3>
      <p>{text}</p>
    </li>
  );
}

/** "Clarity over jargon", taken literally: in turn, each word lands on the other and presses it flat. */
export default function PressedValues() {
  return (
    <div className="container ab-press">
      <h2>The Values Behind Every Build</h2>
      {/* every column is as wide as its longest word needs, so all three share one letter size */}
      <ul style={{ "--letters": LETTERS, "--cols": PAIRS.map(({ fit }) => `minmax(0, ${fit}fr)`).join(" ") }}>
        {PAIRS.map((pair, i) => <Pair key={pair.title} {...pair} turn={i} />)}
      </ul>
    </div>
  );
}
