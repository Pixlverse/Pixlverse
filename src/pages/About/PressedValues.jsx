import React from "react";
import ScrollSteps from "../../components/ScrollSteps";
import Ticks from "../../components/Ticks";
import { VALUES } from "../../data/site";

/** "Clarity over jargon", taken literally: one word lands on the other and presses it flat. */
export default function PressedValues() {
  return (
    <ScrollSteps count={VALUES.length} step="45vh">
      {(at, go) => (
        <div className="container ab-press">
          <h2>The Values Behind Every Build</h2>
          <ul>
            {VALUES.map(({ title, text }, i) => {
              const [keep, drop] = title.split(" over ");
              return (
                <li key={title} data-on={i === at} style={{ "--fit": Math.max(keep.length, drop.length) }}>
                  <h3>
                    <span>{keep}</span><i> over </i><span>{drop}</span>
                  </h3>
                  <p>{text}</p>
                </li>
              );
            })}
          </ul>
          <Ticks names={VALUES.map((v) => v.title)} at={at} go={go} />
        </div>
      )}
    </ScrollSteps>
  );
}
