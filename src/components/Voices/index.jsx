import React from "react";
import { TESTIMONIALS } from "../../data/site";
import "./voices.css";

/** Client words set as a newspaper page. */
export default function Voices() {
  return (
    <div className="container vc-desk">
      <div className="vc-paper">
        <h2>What Our Clients Say</h2>
        <div className="vc-folio"><span>In their own words</span><span>Pixlverse, building since 2023</span></div>
        <div className="vc-page">
          {TESTIMONIALS.map((t) => (
            <article key={t.name}>
              <h3>{t.headline}</h3>
              <figure>
                <img src={t.img} alt="" width="160" height="190" loading="lazy" />
                <figcaption><b>{t.name}</b>{t.role}</figcaption>
              </figure>
              <blockquote>{t.message}</blockquote>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
