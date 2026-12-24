import React from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/SEO";
import "./services.css";
import { SERVICES, PROCESS } from "../../data/site";
import { organizationSchema, servicesSchema, breadcrumbSchema } from "../../seo/schema";
import { FloatingSites, Strips, ProjectRing } from "./Showcase";
import IdeaBuild from "./IdeaBuild";
import RoleBoard from "./RoleBoard";
import PhoneFan from "./PhoneFan";
import DesignInspector from "./DesignInspector";
import FlowCanvas from "./FlowCanvas";
import SearchLens from "./SearchLens";
import SignalMonitor from "./SignalMonitor";
import DomainRecords from "./DomainRecords";
import ProcessMorph from "./ProcessMorph";
import Voices from "../../components/Voices";
import EndHorizon from "../../components/EndHorizon";
import ScrollSteps from "../../components/ScrollSteps";

const FACTS = [
  ["25+", "websites launched"],
  ["5", "countries served"],
  ["2023", "building since"],
  ["24 hours", "to a clear quote"],
];

const Intro = ({ s }) => (
  <div className="sv-intro">
    <h2>{s.heading}</h2>
    <p>{s.blurb}</p>
    <p className="sv-best"><b>Best for:</b> {s.bestFor}</p>
  </div>
);
const Points = ({ s }) => (
  <ul className="sv-points">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
);

/* What each point in SERVICES["website-revamps"] gets you, in order */
const REVAMP_GAINS = [
  "Find what's slow, outdated or worth keeping",
  "A modern look that works on every phone",
  "Easier to find, easier to understand",
  "A site that matches who you are today",
];

/* Each service has its own piece. Keyed by slug, so reordering site.js can't
   pair a service with someone else's. */
const PIECES = {
  "idea-to-product": (s) => (
    <ScrollSteps count={s.points.length}>
      {(at, go) => (
        <div className="container sv-design sv-design--right"><Intro s={s} /><IdeaBuild points={s.points} at={at} go={go} /></div>
      )}
    </ScrollSteps>
  ),
  "web-apps": (s) => (
    <div className="container sv-dev sv-dev--left"><RoleBoard /><div><Intro s={s} /><Points s={s} /></div></div>
  ),
  "mobile-apps": (s) => (
    <div className="container sv-dev"><div><Intro s={s} /><Points s={s} /></div><PhoneFan /></div>
  ),
  "website-design": (s) => (
    <ScrollSteps count={s.points.length}>
      {(at, go) => (
        <div className="container sv-design"><Intro s={s} /><DesignInspector points={s.points} at={at} go={go} /></div>
      )}
    </ScrollSteps>
  ),
  "web-development": (s) => (
    <div className="container sv-dev"><div><Intro s={s} /><Points s={s} /></div><FlowCanvas /></div>
  ),
  "seo-optimization": (s) => (
    <div className="sv-seo"><div className="container"><Intro s={s} /></div><SearchLens /><div className="container"><Points s={s} /></div></div>
  ),
  "maintenance-support": (s) => (
    <div className="container sv-wide"><Intro s={s} /><SignalMonitor points={s.points} /></div>
  ),
  "website-revamps": (s) => (
    <div className="container sv-host">
      <Intro s={s} />
      <ul className="sv-rows">
        {s.points.map((p, i) => <li key={p}><span>{p}</span><span>{REVAMP_GAINS[i]}</span></li>)}
      </ul>
    </div>
  ),
  "domain-hosting": (s) => (
    <div className="container sv-host"><Intro s={s} /><DomainRecords points={s.points} /></div>
  ),
};

const Services = () => (
  <>
    <SEO
      title="Web, App & Product Development Services | Pixlverse"
      description="Idea to product, websites, web apps, mobile apps, SEO, hosting and support from one team. For founders, businesses and agencies worldwide."
      path="/services"
      jsonLd={[
        organizationSchema,
        servicesSchema,
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]),
      ]}
    />

    <main className="sv">
      <section className="container sv-hero">
        <div>
          <h1>Web, App &amp; Product Development Services</h1>
          <p>
            Nine services, one accountable team. Whether you need a website, an
            app or a whole new product, we take it from first idea to launch and
            look after it from there.
          </p>
          <Link to="/contact" className="sv-btn">Get a free quote</Link>
          <dl className="sv-facts">
            {FACTS.map(([value, label]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
        <FloatingSites />
      </section>

      <Strips />

      {SERVICES.map((s) => (
        <section key={s.slug} id={s.slug} className="sv-section">
          {PIECES[s.slug]
            ? PIECES[s.slug](s)
            : <div className="container"><Intro s={s} /><Points s={s} /></div>}
        </section>
      ))}

      <section className="sv-section sv-process">
        <ScrollSteps count={PROCESS.length}>
          {(at, go) => (
            <div className="container">
              <h2>How Every Product Gets Built</h2>
              <ProcessMorph steps={PROCESS} at={at} go={go} />
            </div>
          )}
        </ScrollSteps>
      </section>

      <section className="sv-work">
        <div className="container"><h2>Built, launched and live</h2></div>
        <ProjectRing />
        <Voices />
      </section>

      <EndHorizon
        title="Ready to Start Your Project?"
        text="A website, an app or just an idea: tell us what you have in mind. We'll send a transparent quote within 24 hours."
      />
    </main>
  </>
);

export default Services;
