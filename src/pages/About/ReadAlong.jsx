import React, { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";

/** A statement whose words light up at reading pace as it scrolls by. */
export default function ReadAlong({ text }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.82", "end 0.42"] });
  useEffect(() => {
    const words = [...ref.current.children];
    const light = (p) => words.forEach((el, i) => { el.dataset.on = p * words.length > i; });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return light(1.1);
    light(scrollYProgress.get());
    return scrollYProgress.on("change", (p) => light(p * 1.02));
  }, [scrollYProgress]);
  return (
    <p className="ab-read" ref={ref}>
      {text.split(" ").map((w, i) => <span key={i}>{w} </span>)}
    </p>
  );
}
