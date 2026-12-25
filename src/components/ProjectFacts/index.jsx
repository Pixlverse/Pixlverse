import React from "react";
import { Link } from "react-router-dom";
import { PARTNERS } from "../../data/site";
import "./projectfacts.css";

/* One line drawing per trade. The parts inside <g> are the ones that move, in the way `move` says. */
const TRADES = {
  Advertising: { move: "shake", art: <><g><path pathLength="1" d="M8 20v8h6l18 9V11L14 20Z" /><path pathLength="1" d="M16 29l3 10h5l-3-8" /></g><path pathLength="1" d="M38 18l4-3M39 24h5M38 30l4 3" /></> },
  "Business growth": { move: "rise", art: <><path pathLength="1" d="M6 41h36" /><path pathLength="1" d="M10 41v-9h6v9M21 41V25h6v16M32 41V18h6v23" /><g><path pathLength="1" d="M8 24 18 15l6 4L38 7M30 6h9v9" /></g></> },
  "E-commerce": { move: "roll", art: <g><path pathLength="1" d="M4 9h6l5 22h21l5-16H12" /><circle pathLength="1" cx="18" cy="38" r="3" /><circle pathLength="1" cx="33" cy="38" r="3" /><path pathLength="1" d="M21 21h13" /></g> },
  Restaurant: { move: "slice", art: <><path pathLength="1" d="M24 24V6a18 18 0 1 0 18 18Z" /><circle pathLength="1" cx="17" cy="20" r="2" /><circle pathLength="1" cx="18" cy="31" r="2" /><circle pathLength="1" cx="29" cy="32" r="2" /><g><path pathLength="1" d="M28 20V4a16 16 0 0 1 16 16Z" /><circle pathLength="1" cx="34" cy="14" r="1.6" /></g></> },
  "Personal brand": { move: "shine", art: <><circle pathLength="1" cx="21" cy="17" r="8" /><path pathLength="1" d="M6 42c1-10 7-14 15-14s14 4 15 14" /><g><path pathLength="1" d="M38 5l1.8 4.7L44.5 11.5l-4.7 1.8L38 18l-1.8-4.7-4.7-1.8 4.7-1.8Z" /></g></> },
  Travel: { move: "fly", art: <><path pathLength="1" d="M5 42c8-1 12-5 17-12" strokeDasharray="0.09 0.09" data-trail="" /><g><path pathLength="1" d="M43 5 5 20l13 6 6 14ZM18 26 43 5" /></g></> },
  "Real Estate": { move: "door", art: <><path pathLength="1" d="M5 23 24 7l19 16M10 19v22h28V19" /><path pathLength="1" d="M20 41V28h9v13" /><g><path pathLength="1" d="M20 41V28h9v13Z" /><path pathLength="1" d="M26 35v1" /></g></> },
  Legal: { move: "tip", art: <><path pathLength="1" d="M24 8v32M15 41h18" /><g><path pathLength="1" d="M8 14h32M8 14 3 28h10ZM40 14l-5 14h10ZM3 28c1 5 9 5 10 0M35 28c1 5 9 5 10 0" /></g></> },
  Careers: { move: "climb", art: <><path pathLength="1" d="M4 42h10v-9h10v-9h10v-9h10" /><g><circle pathLength="1" cx="10" cy="17" r="3.5" /><path pathLength="1" d="M10 21v7l-3 5M10 28l4 5M5 25l5-2 5 2" /></g></> },
  "Non-profit": { move: "beat", art: <><g><path pathLength="1" d="M24 25C16 19 14 15 14 12a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 3-2 7-10 13Z" /></g><path pathLength="1" d="M5 30h7c5 0 6 3 10 3h6c4 0 4 5 0 5h-8M28 35l10-5c4-2 7 2 4 5L29 43H12l-7-3" /></> },
  EdTech: { move: "nod", art: <><path pathLength="1" d="M12 22v11c6 6 18 6 24 0V22" /><g><path pathLength="1" d="M24 9 3 18l21 9 21-9Z" /><path pathLength="1" d="M41 20v12" /></g></> },
  Education: { move: "turn", art: <><path pathLength="1" d="M24 13C18 8 11 8 5 10v28c6-2 13-2 19 3 6-5 13-5 19-3V10c-6-2-13-2-19 3Z" /><g><path pathLength="1" d="M24 13v28c5-5 10-6 15-6V7c-6 0-11 1-15 6Z" /></g></> },
};

/* 60 x 40 */
const FLAGS = {
  India: `<path fill="#f93" d="M0 0h60v14H0z"/><path fill="#fff" d="M0 13.3h60v14H0z"/><path fill="#138808" d="M0 26.7h60V40H0z"/><g fill="none" stroke="#000080"><circle cx="30" cy="20" r="5.3" stroke-width="1.1"/><path stroke-width=".7" d="M30 14.7v10.6M24.7 20h10.6M26.25 16.25l7.5 7.5M33.75 16.25l-7.5 7.5"/></g>`,
  UK: `<path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0L0 40"/><path stroke="#c8102e" stroke-width="3" d="M0 0l60 40M60 0L0 40"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="7.5" d="M30 0v40M0 20h60"/>`,
  Qatar: `<path fill="#8a1538" d="M0 0h60v40H0z"/><path fill="#fff" d="M0 0h17${Array.from({ length: 9 }, (_, i) => `L24 ${((i + 0.5) * 40) / 9}L17 ${((i + 1) * 40) / 9}`).join("")}H0z"/>`,
};
const picture = (art) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40" preserveAspectRatio="none">${art}</svg>`)}")`;
const STRIPS = 24; // the cloth is cut into upright strips that rise and fall in turn

/** Business, country and partner, each shown as well as said. `on` while its project is in front. */
export default function ProjectFacts({ project: { category, location, partner }, on }) {
  const trade = TRADES[category];
  const agency = PARTNERS.find((p) => p.name === partner);
  return (
    <dl className="pf" data-on={on}>
      <div>
        <dt>Business</dt><dd>{category}</dd>
        {trade && <dd className="pf-art" aria-hidden="true"><svg viewBox="0 0 48 48" data-move={trade.move}>{trade.art}</svg></dd>}
      </div>
      {location && (
        <div>
          <dt>Country</dt><dd>{location}</dd>
          {FLAGS[location] && (
            <dd className="pf-art pf-flag" aria-hidden="true" style={{ "--cloth": picture(FLAGS[location]) }}>
              {Array.from({ length: STRIPS }, (_, i) => <i key={i} style={{ "--i": i }} />)}
            </dd>
          )}
        </div>
      )}
      {agency && (
        <div className="pf-with">
          <dt>Built with</dt>
          <dd><Link to="/projects#partners" tabIndex={on ? 0 : -1}><img src={agency.logo} alt={agency.name} width="640" height={agency.height} /></Link></dd>
        </div>
      )}
    </dl>
  );
}
