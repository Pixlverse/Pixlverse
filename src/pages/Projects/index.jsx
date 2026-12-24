import React from "react";
import SEO from "../../components/SEO";
import EndHorizon from "../../components/EndHorizon";
import Partners from "../../components/Partners";
import Gallery from "./Gallery";
import "./projects.css";
import { PROJECTS, SITE } from "../../data/site";
import { organizationSchema, breadcrumbSchema } from "../../seo/schema";

const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Pixlverse Portfolio",
  url: `${SITE.url}/projects`,
  description:
    "Websites designed and developed by Pixlverse for clients in India, the UK, Qatar and beyond.",
  hasPart: PROJECTS.map((p) => ({
    "@type": "CreativeWork",
    name: p.name,
    description: p.blurb,
    genre: p.category,
    ...(p.image ? { image: `${SITE.url}${p.image}` } : {}),
    ...(p.url ? { url: p.url } : {}),
    creator: { "@id": `${SITE.url}/#organization` },
  })),
};

const Projects = () => (
  <>
    <SEO
      title="Web Design Portfolio | Websites Built by Pixlverse"
      description="See websites designed and built by Pixlverse for clients in India, the UK, Qatar and beyond: law, real estate, e-commerce, restaurants, travel and more."
      path="/projects"
      jsonLd={[
        organizationSchema,
        portfolioSchema,
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]),
      ]}
    />

    <main className="sv">
      <section className="sv-top">
        <div className="container sv-open">
          <h1>Websites We've Designed and Built</h1>
          <p>
            A selection from 25+ projects, including a law firm in India, a
            pizzeria in Qatar and a property agency in the UK.
          </p>
        </div>
      </section>

      <Gallery />

      <Partners />

      <p className="container pj-note">
        We designed and built every site on this page. After handover, clients
        manage their own domain and hosting, so if a link doesn't open, theirs
        may be mid-renewal.
      </p>

      <EndHorizon
        title="Something Like These, or Something New?"
        text="A website, an app or an idea that doesn't exist yet. We'll reply with ideas and a clear quote within 24 hours."
        action="Start your project"
      />
    </main>
  </>
);

export default Projects;
