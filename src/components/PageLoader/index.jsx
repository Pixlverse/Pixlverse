import React, { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./pageloader.css";

const EASE = [0.2, 0.8, 0.2, 1];

/* A door slides off to its own side. `side` is -1 for left, 1 for right. */
const door = {
  start: { x: 0 },
  shown: { x: 0 },
  gone: (side) => ({ x: `${side * 101}%`, transition: { duration: 0.75, delay: 0.24, ease: [0.7, 0, 0.2, 1] } }),
};
/* Its half of the name waits behind the beam, then slides out. */
const word = {
  start: (side) => ({ x: `${side * -66}%` }),
  shown: { x: 0, transition: { duration: 0.55, delay: 0.2, ease: EASE } },
  gone: { x: 0 },
};
/* The "l": draws itself, then stretches past the top and bottom of the screen. */
const beam = {
  start: { scaleY: 0 },
  shown: { scaleY: 1, transition: { duration: 0.32, ease: EASE } },
  gone: { scaleY: 34, transition: { duration: 0.34, ease: [0.7, 0, 0.9, 0.4] } },
};
const fade = { start: { opacity: 1 }, shown: { opacity: 1 }, gone: { opacity: 0, transition: { duration: 0.3 } } };

/**
 * The curtain on first load: our name opens out from its tallest letter, and
 * the page opens along that same line. The page renders underneath meanwhile,
 * so it is already in place when the doors part.
 */
export default function PageLoader({ show }) {
  const still = useReducedMotion();

  // a scrollbar behind the curtain is both pointless and a way to lose your
  // place, so the page is pinned while it is up
  useEffect(() => {
    if (!show) return;
    // our curtain is up, so the stand-in from index.html can go
    document.documentElement.classList.remove("boot");
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="page-loader" role="status" aria-label="Loading Pixlverse"
          variants={still ? fade : {}} initial={still ? "shown" : "start"} animate="shown" exit="gone"
        >
          {[-1, 1].map((side) => (
            <motion.div key={side} className="page-loader-door" custom={side} variants={still ? {} : door}>
              <motion.img
                src="/images/pixlverse-wordmark-white.png" alt="" width="475" height="120"
                custom={side} variants={still ? {} : word}
              />
              <motion.i variants={still ? {} : beam} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
