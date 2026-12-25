import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { kindOf } from "../../components/SiteSketch";
import { HERO_TRUST } from "../../data/site";
import { drawThrough, forget } from "./bend";
import { IS_PRERENDER } from "../../utils/prerender";

/* Ideas in people's own words, what each becomes, and a last word on it. */
const IDEAS = [
  { idea: "tickets for our events", made: "Ticketing site", note: "The queue is cancelled" },
  { idea: "an app for my gym", made: "Fitness app", note: "We'll do the heavy lifting" },
  { idea: "invoices that send themselves", made: "Billing software", note: "Polite, but relentless" },
  { idea: "rooms booked online", made: "Booking system", note: "Your phone can nap now" },
  { idea: "a shop that knows its regulars", made: "Loyalty app", note: "Paper stamp cards, retired" },
  { idea: "a site as good as my work", made: "Portfolio website", note: "Show off, politely" },
  { idea: "every order on one screen", made: "Order dashboard", note: "Goodbye, 14 spreadsheets" },
  { idea: "classes people take at home", made: "Learning platform", note: "Pyjamas allowed" },
  { idea: "deliveries on a live map", made: "Delivery tracker", note: "No more \"where is it?\"" },
  { idea: "a marketplace for makers", made: "Marketplace", note: "Haggling not included" },
  { idea: "a website from this decade", made: "Company website", note: "2009 wants its site back" },
  { idea: "all my clients in one place", made: "Customer portal", note: "Sticky notes can go home" },
  { idea: "my clothes label, online", made: "Online store", note: "Sells while you snore" },
  { idea: "dinner in three taps", made: "Food ordering app", note: "Hungry thumbs welcome" },
  { idea: "stock that counts itself", made: "Inventory system", note: "You can stop at 1, 2, 3" },
  { idea: "my whole team on one app", made: "Team app", note: "This meeting is cancelled" },
].map((it) => ({ ...it, id: it.made }));
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const QUIPS = {
  website: "Tools ready. Let's go!",
  app: "Thumbs, get ready",
  store: "Shelves up, lights on",
  dashboard: "Spreadsheets are nervous",
  booking: "Calendars, brace yourselves",
};
const ROWS = 7;
const MIDDLE = 3; // the visitor's own idea sits in the centre of this row
const WALL = Array.from({ length: ROWS }, (_, r) =>
  Array.from({ length: 7 }, (__, c) => (r === MIDDLE && c === 3 ? "own" : (r * 5 + c) % IDEAS.length))
);
const HOLD = 2500; // ms the lens rests on each idea
const [PLAIN, MAGNIFIED] = [1.02, 1.6]; // how strongly it enlarges while searching, and on arrival
/* scattered, not lined up: every idea sits a little higher or lower, larger or smaller */
const loose = (r, c) => ({
  "--dy": [-6, 5, -2, 7, -5, 3, 6, -7][(r * 3 + c * 5) % 8],
  "--size": [1, 0.84, 1.14, 0.92, 1.08, 0.8, 1.02][(r * 2 + c * 3) % 7],
  "--dx": [0, 18, -10, 26, 6][(r + c * 2) % 5],
});

/* what somebody is probably describing */
const guess = (text) => {
  const has = (re) => re.test(text.toLowerCase());
  if (has(/\b(shop|store|sell\w*|label|fashion|clothes|jewell?ery|boutique|market\w*)\b/)) return kindOf("store");
  if (has(/\b(dashboard|software|crm|track\w*|manage\w*|portal|saas|inventory|invoic\w*|reports?|tool|system)\b/)) return kindOf("dashboard");
  if (has(/\b(book\w*|hotel|resort|stay\w*|rooms?|appointments?|salon|clinic|rent\w*|villa)\b/)) return kindOf("booking");
  if (has(/\b(apps?|gym|fitness|yoga|mobile|iphone|android)\b/)) return kindOf("app");
  return kindOf("website");
};

/** The opening: a wall of rough ideas, and a lens that turns each into a product. */
export default function IdeaLens() {
  const [own, setOwn] = useState("");
  const wall = useRef(null);
  const lens = useRef(null);
  const steer = useRef({ own: false, hand: null, yours: null });
  const mine = own.trim();
  const kind = useMemo(() => guess(mine), [mine]);

  const yours = mine
    ? { made: `Your ${kind.label.toLowerCase()}`, note: QUIPS[kind.id] }
    : { made: "Your product", note: "Go on, we're curious" };
  steer.current.own = Boolean(mine);
  steer.current.yours = yours;

  useEffect(() => {
    if (IS_PRERENDER) return;
    const area = wall.current;
    const glass = lens.current;
    const canvas = glass.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const [ink, mark] = ["--ink", "--mark"].map((v) => getComputedStyle(glass).getPropertyValue(v).trim());
    let type = 24;
    let drawn = "";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let spots = [];
    // each row can slide sideways, to bring ideas from beyond the edge into reach
    const rows = [...area.querySelectorAll(".hm-words > p")].map((el) => ({ el, shift: 0, left: 0, right: 0 }));
    let [w, h] = [0, 0];
    let [x, y] = [0, 0]; // the middle of the glass, kept clear of the edges
    let [fx, fy] = [0, 0]; // the point on the wall it is reading
    let lit = null;
    let frame = 0;
    let gone = false;
    let then = 0;
    let shown = []; // what it has read lately
    let since = 0;
    let goal = null;
    let trip = null;
    let [zoom, push] = [1, 0]; // 0 while searching, 1 when it has found something

    const light = (spot) => {
      if (lit) delete lit.el.dataset.lit;
      if (spot) spot.el.dataset.lit = "";
      lit = spot;
    };
    const measure = () => {
      const first = !w;
      w = area.offsetWidth;
      h = area.offsetHeight;
      type = parseFloat(getComputedStyle(area.querySelector("p")).fontSize) * 0.86;
      const density = Math.min(3, (window.devicePixelRatio || 1) * 1.05);
      canvas.width = canvas.height = Math.round(glass.offsetWidth * density);
      drawn = "";
      const box = area.getBoundingClientRect();
      const zoom = box.width / w;
      rows.forEach((row) => {
        const b = row.el.getBoundingClientRect();
        row.left = (b.left - box.left) / zoom - row.shift;
        row.right = (b.right - box.left) / zoom - row.shift;
      });
      spots = [...area.querySelectorAll("[data-idea]")].map((el) => {
        const b = el.getBoundingClientRect();
        return { el, row: rows.find((row) => row.el === el.parentNode), glow: 0, it: IDEAS.find((it) => it.id === el.dataset.idea), id: el.dataset.idea, x: (b.left + b.width / 2 - box.left) / zoom, y: (b.top + b.height / 2 - box.top) / zoom };
      });
      if (first) [x, y, fx, fy] = [w * 0.5, h * 0.5, w * 0.5, h * 0.5];
    };
    /* the idea closest to a point; with an id, the closest copy of that one */
    const nearest = (id, px, py) => {
      const tall = id ? 4 : 1.6; // on its own it keeps to the middle rows, where the glass is full of words
      const r = glass.offsetWidth / 2;
      const some = spots.filter((s) => !id || s.id === id);
      const fits = some.filter((s) => s.x > r * 0.7 && s.x < w - r * 0.7);
      return (fits.length ? fits : some).reduce((a, s) =>
        Math.hypot(s.x - px, (s.y - py) * tall) < Math.hypot(a.x - px, (a.y - py) * tall) ? s : a);
    };
    /* where an idea will be once its row has slid it within reach of the glass */
    const reach = (s, r) => clamp(s.x, Math.min(r * 1.05, w / 2), Math.max(w - r * 1.05, w / 2));
    /* any idea the glass can sit squarely over, that it hasn't just been to */
    const wander = (r) => {
      const all = spots.filter((s) => {
        const shift = s.row.shift + reach(s, r) - s.x;
        const covered = reach(s, r) === s.x || (s.row.left + shift < 0 && s.row.right + shift > w);
        return s.it && covered && s.y > r - 6 && s.y < h - r + 6;
      });
      if (!all.length) return nearest(null, w / 2, h / 2);
      shown = shown.slice(-Math.min(9, new Set(all.map((s) => s.id)).size - 1));
      const fresh = all.filter((s) => !shown.includes(s.id));
      // far enough to be a trip, near enough not to rush
      const away = fresh.filter((s) => {
        const far = Math.max(Math.hypot(reach(s, r) - fx, s.y - fy), Math.abs(reach(s, r) - s.x));
        return far > r * 0.8 && far < 560;
      });
      const from = away.length ? away : fresh.length ? fresh : all;
      const next = from[Math.floor(Math.random() * from.length)];
      shown.push(next.id);
      return next;
    };
    /* a loose zig-zag from here to the next idea, never quite the same twice */
    const setOff = (r, quick) => {
      const gx = reach(goal, r);
      const slide = { from: goal.row.shift, to: goal.row.shift + gx - goal.x };
      const end = { x: clamp(gx, Math.min(r + 12, w / 2), Math.max(w - r - 12, w / 2)), y: clamp(goal.y, Math.min(r + 8, h / 2), Math.max(h - r - 8, h / 2)) };
      const far = Math.hypot(end.x - x, end.y - y, gx - fx, goal.y - fy, slide.to - slide.from);
      const close = far < 60;
      trip = {
        from: { x, y, fx, fy }, end, gx, slide, t: 0,
        time: close ? 0.3 : quick ? 1.3 : Math.min(4, 2.5 + far / 480 + Math.random() * 0.4),
        turns: quick ? 2 : 3 + Math.round(Math.random()),
        swing: close ? 0 : (quick ? 30 : 46 + Math.random() * 16) * (Math.random() < 0.5 ? -1 : 1),
        close,
      };
    };
    const tick = (now) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      const { own: typed, hand } = steer.current;
      const r = glass.offsetWidth / 2;
      if (hand) goal = trip = null;
      else if (typed ? goal?.id !== "own" : !goal || goal.id === "own" || (trip.t >= 1 && now - since > HOLD)) {
        goal = typed ? nearest("own", fx, fy) : wander(r);
        setOff(r, typed);
      }

      let found = true;
      if (hand) {
        const pull = still ? 1 : 1 - Math.exp(-dt * 9);
        x = mix(x, clamp(hand.x, r * 0.4, w - r * 0.4), pull);
        y = mix(y, clamp(hand.y, Math.min(r + 8, h / 2), Math.max(h - r - 8, h / 2)), pull);
        fx = mix(fx, hand.x, pull);
        fy = mix(fy, hand.y, pull);
      } else {
        if (trip.t < 1) since = now;
        trip.t = still ? 1 : Math.min(1, trip.t + dt / trip.time);
        const { from, end, t } = trip;
        const u = t * t * (3 - 2 * t);
        const side = Math.sin(u * Math.PI * trip.turns) * trip.swing * (1 - u * 0.35);
        const lean = Math.sin(u * Math.PI * (trip.turns + 1)) * trip.swing * 0.45;
        const room = Math.min(r + 8, h / 2);
        // it crosses the middle of the wall on the way, which leaves room to swing
        const base = mix(mix(from.y, end.y, u), h / 2, Math.sin(u * Math.PI));
        x = mix(from.x, end.x, u) + lean;
        y = clamp(base + side, room, h - room);
        fx = mix(from.fx, trip.gx, u) + lean;
        if (trip.slide.to !== trip.slide.from) {
          const { row } = goal;
          const was = row.shift;
          row.shift = mix(trip.slide.from, trip.slide.to, u);
          row.el.style.translate = `${row.shift}px 0`;
          spots.forEach((s) => { if (s.row === row) s.x += row.shift - was; });
        }
        fy = mix(mix(from.fy, goal.y, u), h / 2, Math.sin(u * Math.PI)) + side;
        found = trip.close || t > 0.9;
      }
      // a soft spring, so the zoom settles instead of stopping dead
      push += ((found ? 1 : 0) - zoom) * 62 * dt - push * 11 * dt;
      zoom = still ? 1 : zoom + push * dt;
      glass.style.transform = `translate(${x - r}px, ${y - r}px)`;

      // travelling by itself, it lights nothing until it arrives
      const under = hand ? nearest(null, fx, fy) : found ? goal : null;
      if (under !== lit) light(under);
      spots.forEach((s) => {
        const to = s === lit ? 1 : 0;
        s.glow = still || Math.abs(to - s.glow) < 0.004 ? to : mix(s.glow, to, 1 - Math.exp(-dt * 8));
      });
      const visitor = steer.current.yours;
      const power = mix(PLAIN, MAGNIFIED, zoom);
      const state = [fx, fy, power, lit ? lit.glow : 0, trip ? trip.t : 0].map((n) => n.toFixed(2)).join() + visitor.made + visitor.note;
      if (state !== drawn) {
        drawn = state;
        drawThrough(ctx, {
          r, scale: canvas.width / (r * 2), fx, fy, power, size: type, ink, mark,
          words: spots.map((s) => ({ x: s.x, y: s.y, glow: s.glow, ...(s.it || visitor) })),
        });
      }
      if (!still) frame = requestAnimationFrame(tick);
    };
    const move = (e) => {
      const box = area.getBoundingClientRect();
      const zoom = box.width / area.offsetWidth;
      steer.current.hand = { x: (e.clientX - box.left) / zoom, y: (e.clientY - box.top) / zoom };
      if (still) tick(performance.now());
    };
    let let_go = 0;
    const leave = (e) => {
      clearTimeout(let_go);
      // a finger lifts straight away, so give its choice time to be seen
      let_go = setTimeout(() => {
        steer.current.hand = null;
      }, e.pointerType === "mouse" ? 300 : 3000);
    };
    const enter = () => clearTimeout(let_go);

    const size = new ResizeObserver(() => {
      measure();
      light(null);
      goal = null;
      if (still) tick(performance.now());
    });
    measure();
    size.observe(area);
    // letter widths change when the web font arrives
    document.fonts?.load('600 24px "Familjen Grotesk"').then(() => { forget(); drawn = ""; if (still && w && !gone) tick(performance.now()); });
    [...area.querySelectorAll("p")].forEach((row) => size.observe(row));
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      then = performance.now();
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(area);
    area.addEventListener("pointerenter", enter);
    area.addEventListener("pointerdown", move);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      gone = true;
      light(null);
      cancelAnimationFrame(frame);
      clearTimeout(let_go);
      size.disconnect();
      seen.disconnect();
      area.removeEventListener("pointerenter", enter);
      area.removeEventListener("pointerdown", move);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  // what they typed goes with them, so the form is already started
  const brief = mine ? { business: mine, ask: kind.ask, enquiry: kind.enquiry } : undefined;
  return (
    <section className="hm-hero">
      <div className="container hm-pitch">
        <h1>Bring the Idea. <span>We'll Build the Product.</span></h1>
        <p>
          We're Pixlverse, a web and app development company. Websites, apps,
          online stores and software, designed and built by one team.
        </p>
        <div className="hm-try">
          <label>
            <span>What's your idea?</span>
            <input
              type="text" value={own} maxLength={32} autoComplete="off" spellCheck="false" placeholder=" "
              onChange={(e) => setOwn(e.target.value)}
            />
          </label>
          <Link to="/contact" state={brief} className="sv-btn">{brief ? "Get this built" : "Get a free quote"}</Link>
        </div>
      </div>

      <div className="hm-wall" ref={wall} aria-hidden="true">
        <div className="hm-words">{WALL.map((row, r) => (
          <p key={r}>
            {row.map((n, c) => (n === "own"
              ? <b key={c} data-idea="own">{mine || "your idea"}</b>
              : <span key={c} data-idea={IDEAS[n].id} style={loose(r, c)}>{IDEAS[n].idea}</span>
            ))}
          </p>
        ))}</div>
        <div className="hm-lens" ref={lens}>
          <div>
            <canvas />
          </div>
          <i />
        </div>
      </div>

      <div className="container hm-proof">
        <dl className="sv-facts">
          {HERO_TRUST.map((f) => (
            <div key={f.label}><dt>{f.label.toLowerCase()}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
        <Link to="/projects" className="sv-link">See what we've built</Link>
      </div>
    </section>
  );
}
