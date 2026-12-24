import React from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/SEO";
import ScrollSteps from "../../components/ScrollSteps";
import Ticks from "../../components/Ticks";
import Partners from "../../components/Partners";
import Voices from "../../components/Voices";
import EndHorizon from "../../components/EndHorizon";
import Silk from "./Silk";
import LiveHero from "./LiveHero";
import LayerStack from "./LayerStack";
import Unwind from "./Unwind";
import WorkDeck from "./WorkDeck";
import ReasonForm from "./ReasonForm";
import "./home.css";
import { SERVICES, PROJECTS, PROCESS, FAQS, WHY_POINTS } from "../../data/site";
import { organizationSchema, websiteSchema, faqSchema } from "../../seo/schema";

const FEATURED = PROJECTS.filter((p) => p.featured);

const Home = () => (
  <>
    <SEO
      title="Web & App Development Company | Pixlverse"
      description="Pixlverse turns ideas into products: websites, web apps, mobile apps and online stores, designed and built by one team. Get a free quote in 24 hours."
      path="/"
      jsonLd={[organizationSchema, websiteSchema, faqSchema]}
    />

    <main className="sv hm-page">
      <Silk />
      <LiveHero />

      <section className="sv-section" id="services">
        <ScrollSteps count={SERVICES.length} step="30vh">
          {(at, go) => (
            <div className="container">
              <div className="hm-head">
                <h2>Everything Your Idea Needs, From One Team</h2>
                <p>From the first sketch to the app store, without juggling designers, developers and hosting companies.</p>
              </div>
              <LayerStack at={at} go={go} />
            </div>
          )}
        </ScrollSteps>
      </section>

      <section className="sv-section" id="process">
        <ScrollSteps count={PROCESS.length}>
          {(at, go) => (
            <div className="container">
              <div className="hm-head">
                <h2>From Idea to Launch in Four Steps</h2>
                <p>You'll always know what's happening and what comes next.</p>
              </div>
              <Unwind at={at} go={go} />
            </div>
          )}
        </ScrollSteps>
      </section>

      <section className="sv-section" id="work">
        <ScrollSteps count={FEATURED.length}>
          {(at, go) => (
            <div className="container">
              <div className="hm-head">
                <h2>Websites We've Built for Real Businesses</h2>
                <p>Three of 25+ so far. <Link to="/projects" className="sv-link">See all projects</Link></p>
              </div>
              <WorkDeck projects={FEATURED} at={at} go={go} />
            </div>
          )}
        </ScrollSteps>
      </section>

      <Partners />

      <section className="sv-section">
        <ScrollSteps count={WHY_POINTS.length} step="30vh">
          {(at, go) => (
            <div className="container hm-why">
              <ReasonForm at={at} />
              <div>
                <h2>Why Businesses Choose Pixlverse as Their Product Partner</h2>
                <ul className="sv-swap hm-reasons">
                  {WHY_POINTS.map((r, i) => (
                    <li key={r.title} data-on={i === at}><h3>{r.title}</h3><p>{r.text}</p></li>
                  ))}
                </ul>
                <Ticks names={WHY_POINTS.map((r) => r.title)} at={at} go={go} />
              </div>
            </div>
          )}
        </ScrollSteps>
      </section>

      <section className="sv-section">
        <div className="container"><h2 className="hm-said">What Our Clients Say</h2></div>
        <Voices />
      </section>

      <section className="sv-section" id="faq">
        <div className="container hm-faq">
          <div>
            <h2>Your Questions, Answered</h2>
            <p>Something else on your mind? <Link to="/contact" className="sv-link">Ask us directly</Link></p>
          </div>
          <div>
            {FAQS.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary><h3>{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <EndHorizon
        title="What Will We Build for You?"
        text="Tell us your idea, however rough. You'll get honest advice and a clear quote within 24 hours, with no obligation."
      />
    </main>
  </>
);

export default Home;
