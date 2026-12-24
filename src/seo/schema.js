// JSON-LD structured data builders for rich results & local SEO.
import { SITE, FAQS, SERVICES } from "../data/site";

/* Social profiles Google can use to tie this entity together. Add more as
   they go live. */
const sameAs = [SITE.instagram];

// ProfessionalService / digital product studio — drives local pack + knowledge results.
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: "Pixlverse Digital Product Studio",
  description:
    "Pixlverse is a digital product studio that turns ideas into websites, web apps, mobile apps and online stores. We design, build and support digital products for clients in India, the UK, Qatar, the UAE, Sweden and worldwide.",
  url: SITE.url,
  email: SITE.email,
  telephone: SITE.phoneE164,
  image: SITE.defaultOgImage,
  logo: SITE.organizationLogo,
  foundingDate: SITE.founded,
  priceRange: "$$",
  knowsAbout: [
    "Digital Product Development",
    "MVP Development",
    "Web Application Development",
    "Mobile App Development",
    "E-commerce Development",
    "Website Design",
    "Web Development",
    "SEO Optimization",
    "Website Maintenance",
    "Website Redesign",
    "Domain and Hosting",
    "UI/UX Design",
  ],
  address: {
    "@type": "PostalAddress",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  areaServed: SITE.areasServed.map((name) => ({ "@type": "Place", name })),
  serviceType: SERVICES.map((s) => s.title),
  sameAs,
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  publisher: { "@id": `${SITE.url}/#organization` },
  inLanguage: "en",
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  };
}

export const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.title,
      url: `${SITE.url}/services#${s.slug}`,
      description: s.blurb,
      provider: { "@id": `${SITE.url}/#organization` },
      areaServed: SITE.areasServed,
    },
  })),
};
