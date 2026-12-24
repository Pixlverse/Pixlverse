import React from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/SEO";
import EndHorizon from "../../components/EndHorizon";
import PixelName from "./PixelName";
import BothSides from "./BothSides";
import ReadAlong from "./ReadAlong";
import SectorFlow from "./SectorFlow";
import PressedValues from "./PressedValues";
import Stack from "../../components/Stack";
import "./about.css";
import { SITE } from "../../data/site";
import { organizationSchema, breadcrumbSchema } from "../../seo/schema";

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE.url}/about`,
  name: "About Pixlverse",
  mainEntity: { "@id": `${SITE.url}/#organization` },
};

const About = () => (
  <>
    <SEO
      title="About Pixlverse | Web & App Product Studio"
      description="Meet Pixlverse, a digital product studio where design and development sit together. We turn ideas into websites, web apps and mobile apps, since 2023."
      path="/about"
      jsonLd={[
        organizationSchema,
        aboutSchema,
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]),
      ]}
    />

    <main className="sv">
      <section className="container sv-top">
        <div className="sv-open">
          <h1>A Product Studio Built on Craft and Care</h1>
          <p>
            We turn ideas into websites, apps and software that look sharp, run
            fast and earn their place in people's day.
          </p>
        </div>
        <PixelName />
      </section>

      <section className="sv-section">
        <div className="container sv-pair ab-story">
          <div>
            <h2>Well Designed and Well Built</h2>
            <p>
              Pixlverse began in 2023 with a simple belief: a digital
              product should be both. Too many agencies do one and neglect the other, so every
              project we take on balances thoughtful, user-first design with
              clean, maintainable code.
            </p>
            <p>
              Since then we've worked with clients across India, the UK, Qatar,
              the UAE and Sweden. Whether you have a rough idea or a product that needs to be better, <Link to="/services#maintenance-support" className="sv-link">we stay on after launch</Link> to
              keep it secure and current.
            </p>
            <p>
              We're also the build team behind agencies such as Hiwaga Makers and
              Between Global, <Link to="/projects#partners" className="sv-link">building for their clients</Link>.
            </p>
          </div>
          <BothSides />
        </div>
      </section>

      <section className="sv-section">
        <div className="container">
          <h2 className="ab-small">Every Product Starts as a Sentence</h2>
          <ReadAlong text="It might be a website that finally explains what you do, an app your customers open every day, or a tool that gives your team its afternoons back. Our job is to ask the right questions, keep what matters and build something people are glad to use." />
        </div>
      </section>

      <section className="sv-section ab-near">
        <div className="container">
          <h2>Trusted by Businesses Near and Far</h2>
          <p>25+ websites launched, with clients in five countries and eleven sectors.</p>
        </div>
        <SectorFlow />
        <div className="container"><Link to="/projects" className="sv-link">See the websites we've built</Link></div>
      </section>

      <Stack />

      <section className="sv-section"><PressedValues /></section>

      <EndHorizon
        title="Not Sure Where to Start? We'll Help."
        text="Tell us about your business or your idea, and we'll help you set clear goals and plan a product that grows with you."
        action="Talk to us"
      />
    </main>
  </>
);

export default About;
