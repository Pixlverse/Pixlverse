import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { KINDS, Desk, Phone } from "../../components/SiteSketch";
import { HERO_TRUST } from "../../data/site";
import { IS_PRERENDER } from "../../utils/prerender";

const HOLD = 5600; // how long each example stays, in ms
const LETTER = 55;

/**
 * The opening. A visitor names their business or idea, says what it should be,
 * and it takes shape. Until they do, it works through examples by itself.
 */
export default function LiveHero() {
  const [at, setAt] = useState(0);
  const [own, setOwn] = useState("");
  const [taken, setTaken] = useState(false); // the visitor has taken over
  const [shown, setShown] = useState(KINDS[0].sample.length);
  const stage = useRef(null);
  const kind = KINDS[at];
  const name = own.trim() || kind.sample.slice(0, shown) || " ";

  useEffect(() => {
    if (IS_PRERENDER || taken || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = setTimeout(() => {
      setShown(0);
      setAt((n) => (n + 1) % KINDS.length);
    }, HOLD);
    return () => clearTimeout(next);
  }, [at, taken]);

  useEffect(() => {
    if (shown >= kind.sample.length) return;
    const type = setTimeout(() => setShown((n) => n + 1), shown ? LETTER : 420);
    return () => clearTimeout(type);
  }, [shown, kind]);

  const pick = (i) => {
    setTaken(true);
    setShown(KINDS[i].sample.length);
    setAt(i);
  };

  const lean = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    stage.current.style.setProperty("--x", ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
    stage.current.style.setProperty("--y", ((e.clientY - box.top) / box.height - 0.5).toFixed(3));
  };

  // what they tried goes with them, so the form is already started
  const brief = own.trim() ? { business: own.trim(), ask: kind.ask, enquiry: kind.enquiry } : undefined;

  return (
    <section className="container hm-hero" onPointerMove={lean}>
      <div className="hm-pitch">
        <h1>Bring the Idea. We'll Build the Product.</h1>
        <p>
          We're a web and app development company. Websites, mobile apps, online
          stores and software, designed and built by one team. Name yours and
          watch it take shape.
        </p>
        <div className="hm-try">
          <label>
            <span>Your business or idea</span>
            <input
              type="text" value={own} maxLength={26} autoComplete="organization" placeholder={kind.sample} spellCheck="false"
              onFocus={() => { setTaken(true); setShown(kind.sample.length); }}
              onChange={(e) => setOwn(e.target.value)}
            />
          </label>
          <Link to="/contact" state={brief} className="sv-btn">{brief ? "Get this built" : "Get a free quote"}</Link>
        </div>
        <div className="hm-kinds" role="group" aria-label="What to build">
          {KINDS.map((k, i) => (
            <button key={k.id} type="button" aria-pressed={i === at} onClick={() => pick(i)}>{k.label}</button>
          ))}
        </div>
        <dl className="sv-facts">
          {HERO_TRUST.map((f) => (
            <div key={f.label}><dt>{f.label.toLowerCase()}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
      </div>

      <div className="hm-live" ref={stage}>
        <div aria-hidden="true">
          <Desk kind={kind} name={name} />
          <Phone kind={kind} name={name} />
        </div>
        <p>A quick sketch. <Link to="/projects" className="sv-link">See the real ones we've built</Link></p>
      </div>
    </section>
  );
}
