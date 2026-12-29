import React, { useEffect, useRef, useState } from "react";
import ProjectFacts from "../../components/ProjectFacts";
import Ticks from "../../components/Ticks";
import { PROJECTS, projectId } from "../../data/site";
import { IS_PRERENDER } from "../../utils/prerender";

const LAST = PROJECTS.length - 1;

/* The first two are on screen at once; the rest wait behind the page's script. */
const rush = (i) => (i < 2 ? "high" : "low");

/** Our work on a curved wall. The page holds still while scrolling walks you along it. */
export default function Gallery() {
  const track = useRef(null);
  const wall = useRef(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    if (IS_PRERENDER) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // held here because React empties the refs a moment before cleanup runs
    const el = track.current;
    const pinned = el.firstElementChild;
    const screens = [...wall.current.children];
    let where = null;
    let frame = 0;
    const walk = () => {
      const box = el.getBoundingClientRect();
      const pin = pinned.getBoundingClientRect().height;
      const raw = Math.max(0, Math.min(1, -box.top / (box.height - pin))) * LAST;
      // rests on each project, and moves quickest halfway between two
      const f = raw - Math.floor(raw);
      const to = Math.floor(raw) + f * f * f * (f * (f * 6 - 15) + 10);
      where = where === null || still ? to : where + (to - where) * 0.11;
      screens.forEach((screen, i) => {
        const d = i - where;
        const far = Math.abs(d);
        screen.style.visibility = far > 2.4 ? "hidden" : "visible";
        if (far > 2.4) return;
        const side = Math.sign(d) * Math.min(1, far);
        screen.style.transform = `translate3d(${side * 74 + (d - side) * 34}%, 0, ${-Math.min(far, 2) * 230}px) rotateY(${side * -46}deg)`;
        screen.style.filter = `brightness(${1 - Math.min(far, 1.6) * 0.42})`;
        screen.style.opacity = Math.max(0, Math.min(1, 2.4 - far));
        screen.style.zIndex = 20 - Math.round(far * 4);
      });
      setAt(Math.round(where));
      frame = requestAnimationFrame(walk);
    };
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) frame = requestAnimationFrame(walk);
    });
    seen.observe(el);
    return () => { cancelAnimationFrame(frame); seen.disconnect(); };
  }, []);

  const go = (i) => document.getElementById(projectId(PROJECTS[i].name)).scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });

  return (
    <section className="pj-track" ref={track} style={{ "--n": PROJECTS.length }}>
      <div className="pj-pin">
        <div className="pj-glow" aria-hidden="true">
          {PROJECTS.map((p, i) => <img key={p.name} src={p.image} alt="" width="1400" height="720" fetchPriority={rush(i)} data-on={i === at} />)}
        </div>
        <div className="pj-wall" ref={wall}>
          {PROJECTS.map((p, i) => (
            <img
              key={p.name} src={p.image} alt={`${p.name} website, designed and built by Pixlverse`} width="1400" height="720" fetchPriority={rush(i)}
              onClick={() => go(i)} style={{ visibility: i > 2 ? "hidden" : undefined }}
            />
          ))}
        </div>
        <div className="container pj-info">
          <ul className="sv-swap">
            {PROJECTS.map((p, i) => (
              <li key={p.name} data-on={i === at}>
                <div>
                  <h2>{p.name}</h2>
                  <ProjectFacts project={p} on={i === at} />
                </div>
                <div>
                  <p>{p.blurb}</p>
                  {p.url && (
                    <a
                      className="sv-btn" href={p.url} target="_blank" rel="noopener noreferrer"
                      aria-label={`Visit the ${p.name} website`} tabIndex={i === at ? 0 : -1}
                    >
                      Visit website
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <Ticks names={PROJECTS.map((p) => p.name)} at={at} go={go} />
        </div>
      </div>
      {/* where each project sits along the scroll, for links straight to it */}
      {PROJECTS.map((p, i) => <i key={p.name} id={projectId(p.name)} style={{ "--i": i / LAST }} />)}
    </section>
  );
}
