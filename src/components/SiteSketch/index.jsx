import React from "react";
import "./sitesketch.css";

const FONT = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap";

/* The kinds of product we sketch. `title` places the visitor's own name;
   `ask` and `enquiry` start the contact form. All figures are sample data. */
export const KINDS = [
  {
    id: "website", label: "Website", sample: "Saffron Table", ask: "a website", enquiry: "Website design",
    title: (n) => n, line: "Fire-cooked plates, shared tables and long evenings.",
    links: ["Menu", "Our story", "Find us"], action: "Book a table", foot: ["Dinner from 6pm", "Private dining", "Gift cards"],
  },
  {
    id: "app", label: "Mobile app", sample: "Stride Club", ask: "a mobile app", enquiry: "Mobile app",
    title: (n) => `${n}, in your pocket`, line: "Plan the week, book a session and see how far you've come.",
    links: ["Features", "Pricing", "Help"], action: "Get the app", foot: ["iPhone and Android", "Works offline", "Reminders"],
  },
  {
    id: "store", label: "Online store", sample: "Loom & Thread", ask: "an online store", enquiry: "Web development",
    title: (n) => n, line: "Considered pieces for everyday living, made to last.",
    links: ["New in", "Collections", "Journal"], action: "Shop new in", foot: ["Free delivery", "Easy returns", "Made to order"],
  },
  {
    id: "dashboard", label: "Dashboard", sample: "Northline", ask: "a web app", enquiry: "Web app or software", host: "app.",
    title: (n) => `Today at ${n}`, links: ["Orders", "Drivers", "Reports"], action: "New order",
    figures: [["1,284", "orders"], ["96%", "on time"], ["18 min", "average wait"]],
    chart: "M0 62C24 58 34 40 58 44S96 66 120 52 158 18 184 26 222 48 246 34 284 10 300 14",
    rows: [["Order 2081", "Out for delivery"], ["Order 2080", "Packed"], ["Order 2079", "Delivered"]],
  },
  {
    id: "booking", label: "Booking", sample: "Harbour House", ask: "a booking system", enquiry: "Web app or software",
    title: (n) => `Slow mornings at ${n}`, line: "Quiet rooms, sea air and breakfast whenever you wake up.",
    links: ["Rooms", "Dining", "Location"], action: "Check dates", days: ["Mon 8", "Tue 9", "Wed 10", "Thu 11", "Fri 12"],
  },
];
export const kindOf = (id) => KINDS.find((k) => k.id === id);

export const address = (kind, name) =>
  `${kind.host || ""}${name.normalize("NFKD").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "") || "yourbusiness"}.com`;

/* what people see once they are inside the app; phones only */
const AppScreen = () => (
  <div className="ws-app">
    <em>3 of 4 sessions done</em>
    <strong>Good morning, Maya</strong>
    {[["07:30", "Morning flow"], ["12:15", "Strength basics"], ["19:00", "Evening stretch"]].map(([t, n]) => (
      <p key={t}><span>{n}</span><b>{t}</b></p>
    ))}
    <div><b>Today</b><span>Plan</span><span>Progress</span></div>
  </div>
);

const Board = ({ kind, title }) => (
  <div className="ws-board">
    <strong>{title}</strong>
    <dl>{kind.figures.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
    <svg viewBox="0 0 300 80" preserveAspectRatio="none">
      <path d={`${kind.chart}V80H0Z`} /><path d={kind.chart} />
    </svg>
    {kind.rows.map(([a, b]) => <p key={a}><span>{a}</span><b>{b}</b></p>)}
  </div>
);

/** A small product. It lays itself out from the room it is given, so the same one fits both screens. */
export default function SiteSketch({ kind, name }) {
  const title = kind.title(name);
  return (
    <div className="ws" data-kind={kind.id} style={{ "--long": Math.max(9, title.length) }}>
      <link rel="stylesheet" href={FONT} precedence="default" />
      {!kind.figures && <img src={`/images/preview/${kind.id}.webp`} alt="" width="1000" height="720" />}
      <div className="ws-bar">
        <b>{name}</b>
        {kind.links.map((l) => <span key={l}>{l}</span>)}
        <u>{kind.action}</u>
      </div>
      {kind.figures ? <Board kind={kind} title={title} /> : (
        <div className="ws-main">
          <strong>{title}</strong>
          <p>{kind.line}</p>
          <u>{kind.action}</u>
        </div>
      )}
      {kind.id === "app" && <AppScreen />}
      {kind.foot && <div className="ws-foot">{kind.foot.map((f) => <span key={f}>{f}</span>)}</div>}
      {kind.days && <div className="ws-days">{kind.days.map((d, i) => <span key={d} data-on={i > 1 && i < 4}>{d}</span>)}</div>}
    </div>
  );
}

export const Desk = ({ kind, name, id }) => (
  <div className="ws-desk">
    <p>{address(kind, name)}</p>
    <div><SiteSketch key={id || kind.id} kind={kind} name={name} /></div>
  </div>
);
export const Phone = ({ kind, name }) => (
  <div className="ws-phone"><div><SiteSketch key={kind.id} kind={kind} name={name} /></div></div>
);
