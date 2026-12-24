import React from "react";
import { Link } from "react-router-dom";
import PixelRun from "../PixelRun";
import "./footer.css";
import { FaEnvelope, FaInstagram, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { SITE, NAV_LINKS, SERVICES, SERVING } from "../../data/site";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <PixelRun />
      <div className="footer-main container">
        <div className="footer-brand">
          <img
            src="/images/pixlverse-wordmark-white.png"
            alt="Pixlverse, digital product studio"
            className="footer-logo"
            width="475"
            height="120"
          />
          <p className="footer-desc">
            Pixlverse is a digital product studio. We turn ideas into websites,
            web apps and mobile apps for clients in {SITE.countries}, and we
            stay on after launch to keep them secure, updated and growing.
          </p>
          <a className="footer-email" href={`mailto:${SITE.email}`}>
            <FaEnvelope /> {SITE.email}
          </a>
          <a className="footer-email" href={`tel:${SITE.phoneE164}`}>
            <FaPhoneAlt /> {SITE.phone}
          </a>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            {NAV_LINKS.filter((l) => l.path !== "/").map((l) => (
              <li key={l.path}>
                <Link to={l.path}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.title}>
                <Link to={`/services#${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Serving</h4>
          <ul className="footer-areas">
            {SERVING.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <div className="footer-socials">
            <a href={`mailto:${SITE.email}`} aria-label="Email Pixlverse">
              <FaEnvelope />
            </a>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Pixlverse on WhatsApp"
            >
              <FaWhatsapp />
            </a>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pixlverse on Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom container">
        <p>
          © {year} {SITE.name}. All rights reserved. Based in {SITE.region}, {SITE.country}.
        </p>
        <p className="footer-keywords">
          {SERVICES.map((s) => s.title).join(" · ")}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
