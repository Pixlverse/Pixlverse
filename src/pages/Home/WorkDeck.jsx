import React from "react";
import ProjectFacts from "../../components/ProjectFacts";
import Ticks from "../../components/Ticks";

/** Featured sites one behind another; scrolling sends the front one past you. */
export default function WorkDeck({ projects, at, go }) {
  return (
    <div className="hm-work">
      <div>
        <ul className="sv-swap hm-plate">
          {projects.map((p, i) => (
            <li key={p.name} data-on={i === at}>
              <h3>{p.name}</h3>
              <ProjectFacts project={p} on={i === at} />
              <p>{p.blurb}</p>
              <a
                href={p.url} className="sv-btn" target="_blank" rel="noopener noreferrer"
                aria-label={`Visit the ${p.name} website`} tabIndex={i === at ? 0 : -1}
              >
                Visit website
              </a>
            </li>
          ))}
        </ul>
        <Ticks names={projects.map((p) => p.name)} at={at} go={go} />
      </div>
      <div className="hm-deck">
        {projects.map((p, i) => (
          <img
            key={p.name} src={p.image} alt={`${p.name} website designed by Pixlverse`} width="1400" height="720"
            data-past={i < at} style={{ "--d": Math.max(0, i - at) }}
          />
        ))}
      </div>
    </div>
  );
}
