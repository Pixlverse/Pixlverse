/* The rules of the run, with no drawing in them. Distances are CSS pixels. */
const GRAVITY = 1500;
const LEAP = 560; // take-off speed: a little over 100px high
const APEX = LEAP / GRAVITY; // seconds to the top of a leap
const PACE = 225;

/* art is one character per pixel; see COLOURS in index.jsx */
export const PLANTS = [
  [ // fern
    "......b......",
    "..b...b...b..",
    "...bb.b.bb...",
    "cc...bbb...cc",
    "..cc..b..cc..",
    "b...bbbbb...b",
    ".bb...b...bb.",
    "...cc.b.cc...",
    ".....cbc.....",
    "......b......",
    "......b......",
  ],
  [ // reeds
    ".g.......",
    ".g....g..",
    ".g....g..",
    ".g..g.g..",
    ".b..g.b..",
    ".b..g.b.b",
    ".b..b.b.b",
    "cb..b.b.b",
    ".b.cb.bc.",
    ".bccb.bc.",
    "..bcbcb..",
    "...bbb...",
  ],
  [ // agave
    ".....b.....",
    ".....b.....",
    "b...cbc...b",
    "cb..cbc..bc",
    ".cb.cbc.bc.",
    ".ccbcbcbcc.",
    "..ccbbbcc..",
    "...ccccc...",
  ],
];

export const newRun = () => ({ mode: "auto", y: 0, v: 0, plants: [], next: 260, far: 0, leaps: 0, rest: 0 });

/** Sets off a leap; from a stop, starts a fresh game first. */
export function leap(run) {
  if (run.mode !== "play") {
    if (run.mode === "over" && run.rest < 0.45) return; // the tap that came too late
    Object.assign(run, { mode: "play", leaps: 0, y: 0, v: 0, rest: 0 });
    run.plants = run.plants.filter((p) => p.x > 420);
  }
  if (run.y === 0) run.v = LEAP;
}

/** Moves everything on by `dt` seconds. `px` is the size of one art pixel. */
export function step(run, dt, w, px, foxX, random = Math.random) {
  if (run.mode === "over") {
    run.rest += dt;
    if (run.rest > 6) Object.assign(run, { mode: "auto", plants: [], next: 260, y: 0, v: 0 });
    return;
  }
  const pace = (w < 600 ? 0.8 : 1) * (PACE + (run.mode === "play" ? Math.min(run.leaps * 5, 120) : 0));
  run.far += pace * dt;

  if (run.v || run.y) {
    run.y += run.v * dt - (GRAVITY * dt * dt) / 2;
    run.v -= GRAVITY * dt;
    if (run.y <= 0) run.y = run.v = 0;
  }

  run.next -= pace * dt;
  if (run.next <= 0) {
    run.plants.push({ x: w + 20, kind: Math.floor(random() * PLANTS.length), passed: false });
    run.next = (pace / PACE) * (360 + random() * 330);
  }

  const mid = foxX + 12 * px;
  run.plants.forEach((p) => {
    p.x -= pace * dt;
    const art = PLANTS[p.kind];
    const wide = art[0].length * px;
    const away = p.x + wide / 2 - mid;
    if (run.mode === "auto" && run.y === 0 && away > 0 && away <= pace * APEX) run.v = LEAP;
    // forgiving: only the body of the fox and the heart of the plant count
    if (Math.abs(away) < wide * 0.32 + 7 * px && run.y < (art.length - 2) * px) {
      run.hit = (run.hit || 0) + 1;
      if (run.mode === "play") Object.assign(run, { mode: "over", rest: 0 });
    }
    if (!p.passed && away < -wide) {
      p.passed = true;
      run.leaps += 1;
    }
  });
  run.plants = run.plants.filter((p) => p.x > -80);
}
