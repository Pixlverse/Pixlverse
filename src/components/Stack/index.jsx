import React from "react";
import ScrollSteps from "../ScrollSteps";
import "./stack.css";

/* Rows run from what people see down to where it runs. Each logo is
   public/images/stack/<file>.svg */
const ROWS = [
  ["What people see", [["Figma", "figma"], ["React", "react"], ["Next.js", "nextjs"], ["TypeScript", "typescript"], ["Tailwind", "tailwind"], ["Flutter", "flutter"]]],
  ["What makes it work", [["Shopify", "shopify"], ["Node.js", "nodejs"], ["Python", "python"], ["Django", "django"], ["WordPress", "wordpress"], ["Stripe", "stripe"]]],
  ["Where it lives", [["Vercel", "vercel"], ["PostgreSQL", "postgresql"], ["MongoDB", "mongodb"], ["Firebase", "firebase"], ["AWS", "aws"], ["Cloudflare", "cloudflare"]]],
];

/* A typical set for each kind of build. */
const BUILDS = [
  ["A website", ["Figma", "React", "Next.js", "Tailwind", "WordPress", "Vercel", "Cloudflare"]],
  ["An online store", ["Figma", "React", "Tailwind", "Shopify", "Stripe", "Cloudflare"]],
  ["A mobile app", ["Figma", "TypeScript", "Flutter", "Node.js", "Stripe", "MongoDB", "Firebase", "AWS"]],
  ["A web app", ["Figma", "React", "Next.js", "TypeScript", "Node.js", "Python", "Django", "Stripe", "PostgreSQL", "AWS"]],
];

/* The logo sits there quietly; its own colours rise through it when it is in use. */
const Tools = ({ used }) => (
  <div className="sv-tools">
    {ROWS.map(([title, tools]) => (
      <div key={title}>
        <h3>{title}</h3>
        <ul>
          {tools.map(([name, file]) => (
            <li key={name} data-on={used.includes(name)} style={{ "--n": Math.max(0, used.indexOf(name)) }}>
              <span>
                <img src={`/images/stack/${file}.svg`} alt="" width="54" height="54" />
                <img src={`/images/stack/${file}.svg`} alt="" width="54" height="54" />
              </span>
              {name}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

/** The tools we build with, and which of them go into each kind of product. */
export default function Stack() {
  return (
    <section className="sv-section" id="stack">
      <ScrollSteps count={BUILDS.length} step="30vh">
        {(at, go) => (
          <div className="container">
            <div className="sv-open sv-stack-head">
              <h2>The Tools We Build With</h2>
              <p>We choose the stack to suit the product, never the other way round. Here is what typically goes into each one.</p>
            </div>
            <div className="sv-builds" role="group" aria-label="What goes into">
              {BUILDS.map(([name], i) => (
                <button key={name} type="button" aria-pressed={i === at} onClick={() => go(i)}>{name}</button>
              ))}
            </div>
            <Tools used={BUILDS[at][1]} />
          </div>
        )}
      </ScrollSteps>
    </section>
  );
}
