import React from "react";
import { Link } from "react-router-dom";
import { SERVICES } from "../../data/site";

const SHOT = "/images/evolvers-career-clinic.webp";

/* What each service adds to a product, drawn as a layer of it. Keyed by slug. */
const LAYERS = {
  "idea-to-product": (
    <svg viewBox="0 0 400 206" fill="none">
      <path d="M30 34c50-7 92 4 150-3M30 60c34 5 60-4 104 1M31 84c44-4 70 3 118-1M32 112c24-4 50-2 72-1 3 8 2 16 0 23-22 3-48 2-71 0-3-8-3-15-1-22" />
      <path d="M226 170c-3-40-5-86 14-108 26-30 82-28 102 2 15 28 9 74 10 106-42 4-84-1-126 0M110 158c26 24 66 26 98-2M196 152l13 3-3 14" />
    </svg>
  ),
  "website-design": <img src={SHOT} alt="" width="1400" height="720" />,
  "web-development": (
    <pre>{`<header>
  <Logo />
  <Nav links={pages} />
</header>
<main>
  <Hero title={brand.promise} />
  <Services items={services} />
  <EnquiryForm onSend={notify} />
</main>`}</pre>
  ),
  "web-apps": (
    <svg className="hm-solid" viewBox="0 0 400 206">
      <path d="M96 150C130 146 140 104 172 110S222 140 250 96 318 74 376 44" />
      <path d="M0 0H70V206H0ZM18 34H52M18 58H52M18 82H52M96 26H176V64H96ZM196 26H276V64H196ZM296 26H376V64H296ZM96 178H376" />
    </svg>
  ),
  "mobile-apps": (
    <svg className="hm-solid" viewBox="0 0 400 206">
      <path d="M160 30Q160 16 174 16H226Q240 16 240 30V176Q240 190 226 190H174Q160 190 160 176ZM174 40H226V92H174ZM174 110H226M174 128H212M174 146H226" />
      <path d="M52 44Q52 32 64 32H110Q122 32 122 44V162Q122 174 110 174H64Q52 174 52 162ZM66 52H108M66 70H108V110H66ZM278 44Q278 32 290 32H336Q348 32 348 44V162Q348 174 336 174H290Q278 174 278 162ZM292 54H334V74H292ZM292 88H334V108H292Z" />
    </svg>
  ),
  "seo-optimization": (
    <span className="hm-find">
      <i>yourbusiness.com</i>
      <b>Your Business | What you do, and where</b>
      A clear description, fast pages and structured data help Google show the right page to the right person.
    </span>
  ),
  "maintenance-support": (
    <svg viewBox="0 0 400 206" preserveAspectRatio="none">
      <path d="M0 62H70l9-34 13 60 10-26H190l9-34 13 60 10-26H310l9-34 13 60 10-26H400" />
      <path d="M0 146c34 0 34-26 67-26s33 26 66 26 34-26 67-26 33 26 66 26 34-26 67-26 33 26 67 26" />
    </svg>
  ),
  "website-revamps": <span className="hm-was" style={{ "--shot": `url(${SHOT})` }}><i /><i /></span>,
  "domain-hosting": <span className="hm-base">https://<b>yourbusiness.com</b></span>,
};

/** One product taken apart: scrolling moves down through its layers. */
export default function LayerStack({ at, go }) {
  return (
    <div className="hm-layers">
      <div className="hm-stack" aria-hidden="true">
        <div style={{ "--at": at }}>
          {SERVICES.map((s, i) => (
            <div
              key={s.slug}
              className={`hm-layer hm-layer--${s.slug}`}
              data-state={i === at ? "on" : i < at ? "past" : "next"}
              style={{ "--k": SERVICES.length - 1 - i }}
            >
              {LAYERS[s.slug]}
            </div>
          ))}
        </div>
      </div>
      <ol className="hm-drum" style={{ "--at": at }}>
        {SERVICES.map((s, i) => (
          <li key={s.slug} data-on={i === at}>
            <h3 style={{ "--i": i }} data-off={Math.min(Math.abs(i - at), 3)}>
              <button type="button" aria-current={i === at} onClick={() => go(i)}>{s.title}</button>
            </h3>
            <div>
              <p>{s.card}</p>
              <Link to={`/services#${s.slug}`} className="sv-link" tabIndex={i === at ? 0 : -1}>
                More about {s.title.toLowerCase().replace("seo", "SEO").replace("idea to product", "turning an idea into a product")}
              </Link>
            </div>
          </li>
        ))}
        {/* the same names again on the far side, so the drum has no gap */}
        {[-1, 1].flatMap((side) => SERVICES.map((s, i) => {
          const k = i + side * SERVICES.length;
          const off = Math.abs(k - at);
          return off < 4 && (
            <li key={`${side}${s.slug}`} aria-hidden="true">
              <h3 style={{ "--i": k }} data-off={Math.min(off, 3)}>
                <button type="button" tabIndex={-1} onClick={() => go(i)}>{s.title}</button>
              </h3>
            </li>
          );
        }))}
      </ol>
    </div>
  );
}
