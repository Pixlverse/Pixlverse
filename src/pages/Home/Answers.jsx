import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useInView } from "framer-motion";
import { IS_PRERENDER } from "../../utils/prerender";

/* where each bubble floats: top (px), width (px), how far in from the edge (0 to 1), tilt, scale */
const LEFT = [[26, 306, 0.5, -2, 1], [168, 262, 0.1, 1.5, 0.95], [296, 288, 0.9, -1, 1.02], [446, 292, 0.25, 2, 0.96]];
const RIGHT = [[48, 304, 0.7, 2, 1], [194, 266, 0.1, -1.5, 0.95], [322, 292, 0.8, 1, 1.02], [466, 280, 0.35, -2, 0.96]];
const FLY = 480; // ms a question takes to reach the phone
const TYPE = 950; // ms before its answer appears

const isStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The questions float around a phone. Tap one and it is sent, and the answer comes back as a message. */
export default function Answers({ items }) {
  const [asked, setAsked] = useState([0]); // tapped, perhaps still on its way
  const [talk, setTalk] = useState([0]); // what the phone shows, in order
  const [typing, setTyping] = useState(null);
  const root = useRef(null);
  const phone = useRef(null);
  const thread = useRef(null);
  const timers = useRef([]);
  const sent = useRef(new Set([0])); // known at once, so a double tap cannot send twice
  const seen = useInView(phone, { once: true, amount: 0.5 });

  const later = useCallback((fn, ms) => timers.current.push(setTimeout(fn, ms)), []);
  const answer = useCallback((i) => later(() => setTyping((t) => (t === i ? null : t)), TYPE), [later]);

  // the first answer waits until somebody is looking
  useEffect(() => {
    if (!IS_PRERENDER && !isStill()) setTyping(0);
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);
  useEffect(() => { if (seen) answer(0); }, [seen, answer]);

  useEffect(() => {
    const box = thread.current;
    box.scrollTo({ top: box.scrollHeight, behavior: isStill() ? "auto" : "smooth" });
  }, [talk, typing]);

  const ask = (i, e) => {
    const still = isStill();
    if (sent.current.has(i)) {
      const line = thread.current.querySelector(`[data-q="${i}"]`);
      if (line) thread.current.scrollTo({ top: line.offsetTop - 14, behavior: still ? "auto" : "smooth" });
      return;
    }
    sent.current.add(i);
    setAsked((list) => [...list, i]);
    if (still) return setTalk((list) => [...list, i]);

    // a copy of the bubble makes the trip
    const area = root.current;
    const [a, from, to] = [area, e.currentTarget, phone.current].map((el) => el.getBoundingClientRect());
    const zoom = a.width / area.offsetWidth;
    const copy = document.createElement("span");
    copy.className = "hm-fly";
    copy.textContent = items[i].q;
    copy.setAttribute("aria-hidden", "true");
    Object.assign(copy.style, { left: `${(from.left - a.left) / zoom}px`, top: `${(from.top - a.top) / zoom}px`, width: `${from.width / zoom}px` });
    area.append(copy);
    const x = (to.left + to.width * 0.52 - from.left - from.width / 2) / zoom;
    const y = (to.bottom - 150 - from.top) / zoom;
    copy.animate([{ transform: "none" }, { transform: `translate(${x}px, ${y}px) scale(0.8)` }], { duration: FLY + 40, easing: "cubic-bezier(0.4, 0, 0.2, 1)" })
      .onfinish = () => copy.remove();
    later(() => {
      setTalk((list) => [...list, i]);
      setTyping(i);
      answer(i);
    }, FLY);
    return undefined;
  };

  // the phone turns a little to face the mouse
  const face = (e) => {
    if (e.pointerType !== "mouse" || isStill()) return;
    const b = root.current.getBoundingClientRect();
    phone.current.style.setProperty("--ry", `${((e.clientX - b.left) / b.width - 0.5) * 22}deg`);
    phone.current.style.setProperty("--rx", `${(0.5 - (e.clientY - b.top) / b.height) * 11}deg`);
  };

  // the answers not asked for yet stay in the page, out of sight, so search engines can read them
  const rest = items.map((_, i) => i).filter((i) => !talk.includes(i));
  return (
    <div className="hm-chat" ref={root} onPointerMove={face}>
      <div className="hm-asks">
        {items.map((f, i) => {
          const right = i % 2;
          const [top, width, inset, turn, size] = (right ? RIGHT : LEFT)[(i >> 1) % 4];
          return (
            <h3
              key={f.q} data-side={right ? "right" : "left"} data-asked={asked.includes(i)}
              style={{ "--top": `${top}px`, "--wide": `${width}px`, "--in": inset, "--turn": `${turn}deg`, "--size": size, "--late": `${i * -1.3}s` }}
            >
              <button type="button" onClick={(e) => ask(i, e)}>{f.q}</button>
            </h3>
          );
        })}
      </div>

      <div className="hm-phone" ref={phone}>
        <div>
          <div className="hm-phone-top"><i aria-hidden="true">p</i><p>pixlverse<small>Quick answers</small></p></div>
          <div className="hm-thread" ref={thread} aria-live="polite" tabIndex={0} role="log" aria-label="Questions and answers">
            {[...talk, ...rest].map((i) => (
              <div key={items[i].q} data-q={i} hidden={!talk.includes(i)}>
                <p>{items[i].q}</p>
                {typing === i ? <p className="hm-dots" role="img" aria-label="Typing"><i /><i /><i /></p> : <p>{items[i].a}</p>}
              </div>
            ))}
          </div>
          <Link to="/contact" className="hm-write">
            Ask something else
            <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
