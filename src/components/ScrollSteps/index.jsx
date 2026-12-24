import React, { useEffect, useRef, useState } from "react";
import { IS_PRERENDER } from "../../utils/prerender";

const NAV = 88;
/* on-screen height, which includes the page's zoom; offsetHeight does not */
const tall = (el) => el.getBoundingClientRect().height;

/**
 * Holds its content in place while the page scrolls through `count` steps.
 * `step` is how much scrolling each one takes (38vh unless given).
 * `children(at, go)` gets the current step and a function that scrolls to one.
 */
export default function ScrollSteps({ count, step, children }) {
  const [at, setAt] = useState(0);
  const track = useRef(null);
  const pin = useRef(null);
  const top = useRef(0);

  useEffect(() => {
    if (IS_PRERENDER) return;
    // held here because React empties the refs a moment before cleanup runs
    const outer = track.current;
    const inner = pin.current;
    const read = () => {
      const box = outer.getBoundingClientRect();
      const run = box.height - tall(inner);
      const step = Math.floor(((top.current - box.top) / run) * count);
      setAt(Math.max(0, Math.min(count - 1, step)));
    };
    const place = () => {
      const view = document.documentElement.clientHeight;
      const h = tall(inner);
      // centred under the navbar; if it is too tall, its lower part stays in view
      top.current = h + NAV > view ? view - h - 12 : NAV + (view - NAV - h) / 2;
      inner.style.top = `${(top.current * inner.offsetHeight) / h}px`;
      read();
    };
    const size = new ResizeObserver(place);
    size.observe(inner);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", read, { passive: true });
    return () => {
      size.disconnect();
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", read);
    };
  }, [count]);

  const go = (i) => {
    const box = track.current.getBoundingClientRect();
    const run = box.height - tall(pin.current);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: window.scrollY + box.top - top.current + (run * (i + 0.5)) / count,
      behavior: still ? "instant" : "smooth",
    });
  };

  return (
    <div className="sv-track" ref={track} style={{ "--steps": count, "--step": step }}>
      <div className="sv-pin" ref={pin}>{children(at, go)}</div>
    </div>
  );
}
