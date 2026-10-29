/* The month calendar (assets/drawings/calendar-month.svg) redrawn with sanna-iso.js: node scripts/example-calendar.js > calendar.svg */
const SannaIso = require("./sanna-iso.js");
const iso = SannaIso({ scale: 2 });
const COLS = 5, ROWS = 4, CELL = 22, KEY = 17, N = COLS * ROWS;
const height = (i) => (i < N - COLS ? 1.2 : i === N - 1 ? 7 : 1.2 + (i - (N - COLS) + 0.6) * 0.9);

iso.box({ x: -7, y: -16, z: -6, w: COLS * CELL + 14, d: ROWS * CELL + 23, h: 6, r: 8 });          // the block
iso.group(() => {                                                                              // the header bar and its wire loops
  iso.box({ x: -4, y: -13, z: 0, w: COLS * CELL + 8, d: 8, h: 9, r: 3 });
  for (let k = 0; k < 7; k++) {
    const x = 5 + (k * (COLS * CELL - 10)) / 6, arc = [];
    for (let t = 0; t <= 12; t++) { const a = Math.PI * (t / 12); arc.push([x, -9 - 4.5 * Math.cos(a), 9 + 4.5 * Math.sin(a)]); }
    iso.line(arc);
  }
});
for (let i = 0; i < N; i++) {
  const x = (i % COLS) * CELL + (CELL - KEY) / 2, y = Math.floor(i / COLS) * CELL + (CELL - KEY) / 2, h = height(i);
  if (i < N - 1) iso.box({ x, y, z: 0, w: KEY, d: KEY, h, r: 3.4 });
  else iso.group(() => {                                                                       // the last day: bright, with the orange ring
    iso.box({ x, y, z: 0, w: KEY, d: KEY, h, r: 3.4, cls: "sil hi" });
    iso.outline({ x: x + KEY / 2 - 3.2, y: y + KEY / 2 - 3.2, z: h, w: 6.4, d: 6.4, r: 3.2, cls: "nf", accent: true });
  });
}
process.stdout.write(iso.svg({ pad: 10, label: "En kalender der dagene trykkes ned når de er gjort" }) + "\n");
