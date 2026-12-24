import React from "react";

const FONT = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap";

/* how each choice in ENQUIRY_TYPES reads in a sentence */
const ABOUT = {
  "Idea to product": "turning an idea into a product",
  "Website design": "a website design",
  "Web development": "web development",
  "Web app or software": "a web app or software",
  "Mobile app": "a mobile app",
  SEO: "SEO",
  "Website revamp": "a website revamp",
  Maintenance: "maintenance",
  "Domain & hosting": "a domain and hosting",
  "Agency partnership": "an agency partnership",
  "Not sure yet": "where to start",
};

const Blank = ({ children, wide }) => (
  <b className={children ? "" : "ct-blank"} style={{ "--w": wide ? "11em" : "6em" }}>{children || " "}</b>
);

/** The form, written out as a letter to us. Sending it folds it into its envelope. */
export default function Letter({ values: v, sent }) {
  const name = `${v.firstName} ${v.lastName}`.trim();
  const said = v.message.trim();
  return (
    <div className="ct-art" aria-hidden="true">
      <link rel="stylesheet" href={FONT} precedence="default" />
      <div className="ct-mail" data-sent={sent}>
        <span className="ct-flap" />
        <span className="ct-back" />
        <div className="ct-sheet">
          <p>Dear Pixlverse,</p>
          <p>I'm <Blank>{name}</Blank> and I'd like to talk about <Blank wide>{ABOUT[v.enquiryType]}</Blank>.</p>
          {said && <p><b>{said.length > 68 ? `${said.slice(0, 68).replace(/\W+\w*$/, "")}…` : said}</b></p>}
          <p>Write to me at <Blank wide>{v.email}</Blank>{v.phone && <> or call <b>{v.phone}</b></>}.</p>
        </div>
        <span className="ct-pocket" />
        <span className="ct-to">Pixlverse</span>
      </div>
    </div>
  );
}
