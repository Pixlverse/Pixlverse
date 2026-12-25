import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaEnvelope, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import SEO from "../../components/SEO";
import Letter from "./Letter";
import AfterSend from "./AfterSend";
import "./contact.css";
import { SITE, ENQUIRY_TYPES } from "../../data/site";
import { organizationSchema, breadcrumbSchema } from "../../seo/schema";
import { IS_PRERENDER } from "../../utils/prerender";

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${SITE.url}/contact`,
  name: "Contact Pixlverse",
  mainEntity: { "@id": `${SITE.url}/#organization` },
};

const TALK = [
  ["WhatsApp", "Start a chat", SITE.whatsapp, FaWhatsapp],
  ["Phone", SITE.phone, `tel:${SITE.phoneE164}`, FaPhoneAlt],
  ["Email", SITE.email, `mailto:${SITE.email}`, FaEnvelope],
];

const EMPTY = { firstName: "", lastName: "", email: "", phone: "", enquiryType: "", message: "" };

const Field = ({ label, as: Tag = "input", ...rest }) => (
  <label className="ct-field"><Tag required placeholder=" " {...rest} /><span>{label}</span></label>
);
const Contact = () => {
  const [v, setV] = useState(EMPTY);
  const { state: tried } = useLocation();

  /* started from the Home page with a name: carry it into the form */
  useEffect(() => {
    if (!tried?.business) return;
    setV((old) => ({
      ...old,
      enquiryType: old.enquiryType || tried.enquiry,
      message: old.message || `Our idea: ${tried.business}. We'd like to talk about ${tried.ask}.`,
    }));
  }, [tried]);

  const [status, setStatus] = useState("");
  const [posted, setPosted] = useState(EMPTY); // the last letter that went out
  const [by, setBy] = useState("");

  /* worked out in the browser, so the prerendered page never carries a stale day */
  useEffect(() => {
    if (IS_PRERENDER) return;
    const day = new Date();
    do day.setDate(day.getDate() + 1); while (day.getDay() % 6 === 0);
    setBy(day.toLocaleDateString("en", { weekday: "long" }));
  }, []);

  const change = (e) => {
    const { name, value } = e.target;
    if (status === "sent") setStatus(""); // a new letter
    setV((old) => ({ ...old, [name]: value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("https://formspree.io/f/mblqpgkg", {
        method: "POST",
        body: new FormData(e.target),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Form service answered ${response.status}`);
      setPosted(v);
      setV(EMPTY);
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  return (
    <>
      <SEO
        title="Get a Free Project Quote | Contact Pixlverse"
        description="Tell us about your website, app or idea and get a free, no-obligation quote from Pixlverse within 24 hours. For founders, businesses and agencies."
        path="/contact"
        jsonLd={[
          organizationSchema,
          contactSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />

      <main className="sv">
        <section className="container sv-top ct-grid">
          <div className="ct-head">
            <h1>Tell Us What You Want to Build</h1>
            <p>
              A new idea, an app, a website or something that needs fixing. Share it
              with us for a free quote, and we'll reply within 24 hours on business days.
            </p>
          </div>

          <Letter values={status === "sent" ? posted : v} sent={status === "sent"} />

          <form onSubmit={submit}>
            <h2>Tell Us About Your Project</h2>
            <fieldset>
              <legend>What do you need? Pick one.</legend>
              <div>
                {ENQUIRY_TYPES.map((t) => (
                  <label key={t}>
                    <input type="radio" name="enquiryType" value={t} checked={v.enquiryType === t} onChange={change} required />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="ct-two">
              <Field label="First name" name="firstName" value={v.firstName} onChange={change} autoComplete="given-name" />
              <Field label="Last name" name="lastName" value={v.lastName} onChange={change} autoComplete="family-name" />
              <Field label="Email address" type="email" name="email" value={v.email} onChange={change} autoComplete="email" />
              <Field label="Contact number" type="tel" name="phone" value={v.phone} onChange={change} autoComplete="tel" />
            </div>
            <Field label="Your business or idea, and what it should achieve" as="textarea" name="message" rows="4" value={v.message} onChange={change} />
            <div className="ct-send">
              <button type="submit" className="sv-btn" disabled={status === "sending"}>
                {status === "sending" ? "Sending your request" : "Send my request"}
              </button>
              <p>{by ? `Send it now and you'll usually hear back by ${by}.` : "Free, with no obligation."}</p>
            </div>
            <p className="ct-status" role="status">
              {status === "sent" && "Your request has been sent. We'll get back to you within 24 hours on business days."}
              {status === "failed" && (
                <>Your request didn't go through. Please try again, or <a className="sv-link" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.</>
              )}
            </p>
          </form>

          <div className="ct-talk">
            <h2>Prefer to Talk First?</h2>
            <ul>
              {TALK.map(([label, text, href, Icon]) => (
                <li key={label}>
                  <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>
                    <Icon aria-hidden="true" /><span>{label}</span><b>{text}</b>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sv-section ct-last"><AfterSend /></section>
      </main>
    </>
  );
};

export default Contact;
