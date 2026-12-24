import React from "react";
import ScrollSteps from "../../components/ScrollSteps";
import Ticks from "../../components/Ticks";
import { NEXT_STEPS } from "../../data/site";

/* what is on the desk at each step of NEXT_STEPS; an invented example */
const SHEETS = [
  <>
    <p>Dear Pixlverse,</p>
    <p>I run a small bakery and <mark>orders come in by phone all day</mark>. I'd like <mark>customers to order online</mark> and choose <mark>a time to collect</mark>.</p>
    <p>Maya</p>
  </>,
  <>
    <p>Hi Maya,</p>
    <p>Thanks, that's really clear. Two quick questions: do you deliver as well, and how many orders do you take on a busy day?</p>
    <p>A short call is fine too, whichever suits you.</p>
  </>,
  <>
    <p>Your quote</p>
    <dl>
      <div><dt>Design and prototype</dt><dd>Included</dd></div>
      <div><dt>Online ordering</dt><dd>Included</dd></div>
      <div><dt>Collection times</dt><dd>Included</dd></div>
      <div><dt>Launch and support</dt><dd>Included</dd></div>
    </dl>
    <p>One clear price, in plain English.</p>
  </>,
];

/** A request on its way from being read, to a reply, to a quote. */
export default function AfterSend() {
  return (
    <ScrollSteps count={NEXT_STEPS.length}>
      {(at, go) => (
        <div className="container ct-after">
          <div className="ct-desk" aria-hidden="true">
            {SHEETS.map((page, i) => (
              <div key={i} className="ct-page" data-state={i === at ? "on" : i < at ? "past" : "next"} style={{ "--k": i - at }}>{page}</div>
            ))}
          </div>
          <div>
            <h2>What Happens After You Send It</h2>
            <ul className="sv-swap">
              {NEXT_STEPS.map((s, i) => (
                <li key={s.title} data-on={i === at}><h3>{s.title}</h3><p>{s.text}</p></li>
              ))}
            </ul>
            <Ticks names={NEXT_STEPS.map((s) => s.title)} at={at} go={go} />
          </div>
        </div>
      )}
    </ScrollSteps>
  );
}
