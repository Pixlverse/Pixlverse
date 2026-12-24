import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion, usePresence } from "framer-motion";
import { buildPage } from "./build";
import "./pageloader.css";

const EASE = [0.2, 0.8, 0.2, 1];

/* Each half of the name waits behind the beam, then slides out. */
const word = {
  start: (side) => ({ x: `${side * -66}%` }),
  shown: { x: 0, transition: { duration: 0.55, delay: 0.2, ease: EASE } },
};
/* The "l" draws itself. */
const beam = {
  start: { scaleY: 0 },
  shown: { scaleY: 1, transition: { duration: 0.32, ease: EASE } },
};

function Curtain({ still }) {
  const ref = useRef(null);
  const [here, leave] = usePresence();

  // a scrollbar behind the curtain is both pointless and a way to lose your
  // place, so the page is pinned while it is up
  useEffect(() => {
    // our curtain is up, so the stand-in from index.html can go
    document.documentElement.classList.remove("boot");
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    if (here) return;
    if (still) {
      ref.current.style.opacity = 0;
      const t = setTimeout(leave, 300);
      return () => clearTimeout(t);
    }
    return buildPage(ref.current, leave);
  }, [here, leave, still]);

  return (
    <motion.div
      ref={ref} className="page-loader" role="status" aria-label="Loading Pixlverse"
      initial={still ? "shown" : "start"} animate="shown"
    >
      {[-1, 1].map((side) => (
        <div key={side} className="page-loader-half">
          <motion.img
            src="/images/pixlverse-wordmark-white.png" alt="" width="475" height="120"
            custom={side} variants={word}
          />
          <motion.i variants={beam} />
        </div>
      ))}
      <canvas />
      <canvas className="page-loader-glow" />
    </motion.div>
  );
}

/**
 * The curtain on first load: our name opens out from its tallest letter, then
 * pixels build the page from the ground up. The page renders underneath
 * meanwhile, so every piece is already in place when its pixel lands.
 */
export default function PageLoader({ show }) {
  const still = useReducedMotion();
  return <AnimatePresence>{show && <Curtain still={still} />}</AnimatePresence>;
}
