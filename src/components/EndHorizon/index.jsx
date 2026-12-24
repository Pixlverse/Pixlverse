import React from "react";
import { Link } from "react-router-dom";

/** The last thing on a page: a horizon with one action on it. */
export default function EndHorizon({ title, text, action = "Get a free quote" }) {
  return (
    <section className="sv-end">
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
        <Link to="/contact" className="sv-btn">{action}</Link>
      </div>
    </section>
  );
}
