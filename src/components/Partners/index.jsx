import React from "react";
import { Link } from "react-router-dom";
import { PARTNERS, PROJECTS, projectId } from "../../data/site";
import "./partners.css";

const Agency = ({ name, logo, height, kind, note }) => {
  const { url } = PROJECTS.find((p) => p.name === name);
  const shared = PROJECTS.filter((p) => p.partner === name);
  return (
    <li>
      <h3><img src={logo} alt={name} width="640" height={height} loading="lazy" /></h3>
      <p className="sv-lock-kind">{kind}</p>
      <p>{note}</p>
      <p className="sv-lock-links">
        {shared.map((p) => (
          <Link key={p.name} to={`/projects#${projectId(p.name)}`}>{p.name}</Link>
        ))}
        {!shared.length && <a href={url} target="_blank" rel="noopener noreferrer">Visit {name}</a>}
      </p>
    </li>
  );
};

/** The agencies whose clients we build for, and us: three pieces that lock together. */
export default function Partners() {
  const [first, second] = PARTNERS;
  return (
    <section className="sv-section" id="partners">
      <div className="container">
        <div className="sv-pair">
          <h2>The Build Team Behind Growing Agencies</h2>
          <p className="sv-lock-lead">
            Agencies lead on strategy, brand and marketing. When their clients
            need a website, an app or a platform, we step in as part of their team.
          </p>
        </div>
        <ul className="sv-lock">
          <Agency {...first} />
          <li>
            <h3><img src="/images/pixlverse-wordmark-white.png" alt="Pixlverse" width="475" height="120" loading="lazy" /></h3>
            <p className="sv-lock-kind">The build, start to finish</p>
            <ul>
              <li>Websites</li><li>Apps</li><li>Software</li><li>Support</li>
            </ul>
            <Link to="/contact" className="sv-btn">Become a partner</Link>
          </li>
          <Agency {...second} />
        </ul>
      </div>
    </section>
  );
}
