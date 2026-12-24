import React from "react";
import { TESTIMONIALS } from "../../data/site";

export default function Voices() {
  return (
    <div className="container sv-voices">
      {TESTIMONIALS.map((t) => (
        <figure key={t.name}>
          <blockquote>{t.message}</blockquote>
          <figcaption>
            <img src={t.img} alt="" width="52" height="52" />
            <span><b>{t.name}</b><br />{t.role}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
