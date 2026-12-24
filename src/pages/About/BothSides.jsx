import React, { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";

const CODE = `<header class="site-header">
  <a class="logo" href="/">AJ Homes &amp; Lettings</a>
  <nav aria-label="Main">
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact us</a>
  </nav>
</header>

<main>
  <h1>Birmingham's Leading Property Agency</h1>

  <form class="search" role="search">
    <label>Location <input name="area" /></label>
    <label>Price <select name="price" /></label>
    <button>Search</button>
  </form>

  <section aria-labelledby="best">
    <h2 id="best">Discover the Best Properties in Town!</h2>
    <PropertyGrid items={properties} loading="lazy" />
  </section>
</main>`;

/** One client site, half design and half code. The seam follows the scroll or the pointer. */
export default function BothSides() {
  const ref = useRef(null);
  const held = useRef(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.25"] });
  const cut = (v) => ref.current?.style.setProperty("--cut", `${Math.max(6, Math.min(94, v))}%`);

  useEffect(() => scrollYProgress.on("change", (p) => { if (!held.current) cut(88 - p * 72); }), [scrollYProgress]);

  const move = (e) => {
    if (e.pointerType === "touch") return;
    held.current = true;
    const box = e.currentTarget.getBoundingClientRect();
    cut(((e.clientX - box.left) / box.width) * 100);
  };
  return (
    <figure className="ab-sides" ref={ref} onPointerMove={move} onPointerLeave={() => { held.current = false; }}>
      <pre aria-hidden="true">{CODE}</pre>
      <img src="/images/aj-homes-lettings-ltd.webp" alt="AJ Homes & Lettings website, designed and coded by Pixlverse" width="1400" height="720" />
      <i aria-hidden="true" />
      <figcaption><span>Design</span><span>Code</span></figcaption>
    </figure>
  );
}
