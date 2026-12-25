const TIME = 1500; // ms for the whole page
const LIFE = 420; // ms each pixel glows before it has become part of the page
const TONES = [[51, 47, 44], [82, 75, 70], [127, 117, 110], [43, 40, 37], [167, 157, 149]];
const ORANGE = [[254, 128, 37], [222, 87, 9], [255, 218, 187]];

/* soft random hills, 0 to 1, so the edge of the build drifts instead of running straight */
const hills = (cols, rows, span) => {
  const wide = Math.ceil(cols / span) + 2;
  const grid = Array.from({ length: wide * (Math.ceil(rows / span) + 2) }, Math.random);
  const ease = (t) => t * t * (3 - 2 * t);
  return (c, r) => {
    const [x, y] = [c / span, r / span];
    const [i, k] = [Math.floor(x), Math.floor(y)];
    const [u, v] = [ease(x - i), ease(y - k)];
    const g = (a, b) => grid[(k + b) * wide + i + a];
    return (g(0, 0) * (1 - u) + g(1, 0) * u) * (1 - v) + (g(0, 1) * (1 - u) + g(1, 1) * u) * v;
  };
};

/** Paints the curtain on its canvas, then swaps it for the page one pixel at a time. Returns a cancel. */
export function buildPage(curtain, done) {
  const [canvas, glow] = curtain.querySelectorAll("canvas"); // the curtain itself, and the lit pixels over it
  const ctx = canvas.getContext("2d");
  const css = getComputedStyle(document.body);
  const [deep, pale] = ["--deep", "--hi-pale"].map((n) => css.getPropertyValue(n).trim());
  const box = curtain.getBoundingClientRect(); // real screen px, whatever the page zoom
  const density = Math.min(2, window.devicePixelRatio || 1);
  const [w, h] = [Math.round(box.width * density), Math.round(box.height * density)];
  canvas.width = w;
  canvas.height = h;

  // the same picture as the curtain, name included, so the swap can't be seen
  ctx.fillStyle = deep;
  ctx.fillRect(0, 0, w, h);
  const place = (el) => {
    const r = el.getBoundingClientRect();
    return [(r.left - box.left) * density, (r.top - box.top) * density, r.width * density, r.height * density];
  };
  const name = curtain.querySelector("img");
  if (name.complete && name.naturalWidth) ctx.drawImage(name, ...place(name));
  ctx.fillStyle = pale;
  curtain.querySelectorAll("i").forEach((el) => ctx.fillRect(...place(el)));
  curtain.dataset.building = "";

  const cell = Math.round((box.width < 700 ? 5 : 6) * density);
  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  // one canvas pixel per lit pixel, enlarged by the browser, which keeps thousands of them cheap
  glow.width = cols;
  glow.height = rows;
  glow.style.width = `${(cols * cell * 100) / w}%`;
  glow.style.height = `${(rows * cell * 100) / h}%`;
  const lights = glow.getContext("2d");
  const image = lights.createImageData(cols, rows);
  const [broad, fine] = [hills(cols, rows, 34), hills(cols, rows, 9)];
  const count = cols * rows;
  const starts = new Float32Array(count);
  const open = new Uint8Array(count); // 0 waiting, 1 lit, 2 page
  for (let n = 0; n < count; n++) {
    const [c, r] = [n % cols, Math.floor(n / cols)];
    const up = 1 - r / rows;
    // mostly from the ground up; the last part is grain, so the edge is made of loose pixels
    starts[n] = (up * 0.52 + broad(c, r) * 0.22 + fine(c, r) * 0.1 + Math.random() ** 2 * 0.16) * (TIME - LIFE);
    const from = Math.random() < 0.2 ? ORANGE : TONES;
    image.data.set(from[Math.floor(Math.random() * from.length)], n * 4);
  }

  let frame = 0;
  let begin = 0;
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    cancelAnimationFrame(frame);
    clearTimeout(late);
    done();
  };
  const late = setTimeout(finish, TIME + 1500); // a hidden tab gets no frames
  const step = (now) => {
    begin = begin || now;
    const t = now - begin;
    let left = 0;
    for (let n = 0; n < count; n++) {
      if (open[n] === 2) continue;
      left += 1;
      const age = (t - starts[n]) / LIFE;
      if (age < 0) continue;
      if (!open[n]) {
        open[n] = 1;
        ctx.clearRect((n % cols) * cell, Math.floor(n / cols) * cell, cell, cell);
      }
      if (age >= 1) open[n] = 2;
      // on at once, like a screen, then fading to show the piece of page behind it
      image.data[n * 4 + 3] = age >= 1 ? 0 : 255 * (1 - age) ** 1.4;
    }
    lights.putImageData(image, 0, 0);
    if (left) frame = requestAnimationFrame(step);
    else finish();
  };
  frame = requestAnimationFrame(step);
  return () => {
    over = true;
    cancelAnimationFrame(frame);
    clearTimeout(late);
  };
}
