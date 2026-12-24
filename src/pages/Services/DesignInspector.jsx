import React from "react";

/* What the canvas shows for each point in SERVICES["website-design"], in order */
const VIEWS = ["wire", "phone", "brand", "review"];
const SHOT = "/images/mio-pizzeria.webp";
const PALETTE = ["#2a0f08", "#7d2c14", "#f4d3b2", "#ffffff"];

/** One real page, looked at four ways: structure, phone, brand, review. */
export default function DesignInspector({ points, at, go }) {
  return (
    <>
      <div className="sv-inspect" data-view={VIEWS[at]}>
        <div className="sv-inspect-page">
          <img src={SHOT} alt="Mio Pizzeria website, designed by Pixlverse" width="1400" height="737" />
          <span className="sv-inspect-wire" aria-hidden="true">
            <i /><i /><i /><i /><i /><i />
          </span>
          <span className="sv-inspect-frame" aria-hidden="true" />
          <span className="sv-inspect-brand" aria-hidden="true">
            {PALETTE.map((c) => (
              <i key={c} style={{ background: c }}><b>{c}</b></i>
            ))}
          </span>
          <span className="sv-inspect-note" aria-hidden="true">Comment on any detail before we build</span>
        </div>
        <span className="sv-inspect-phone" aria-hidden="true" style={{ "--shot": `url(${SHOT})` }}><i /><i /></span>
      </div>
      <ul className="sv-switch">
        {points.map((p, i) => (
          <li key={p}>
            <button type="button" aria-pressed={at === i} onClick={() => go(i)}>
              {p}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
