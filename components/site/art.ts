// Each drawing is a function: position on the screen in, brightness (0 to 1) out.
// x runs from -aspect to aspect, y from -1 (top) to 1 (bottom), t is seconds.
type Art = (x: number, y: number, t: number) => number;

const { sin, cos, abs, floor, hypot, atan2, max, min, PI, exp } = Math;
const mod = (a: number, n: number) => ((a % n) + n) % n;
const rnd = (a: number, b = 0) => mod(sin(a * 127.1 + b * 311.7) * 43758.5453, 1);
const near = (d: number, w: number) => max(0, 1 - abs(d) / w);
const noise = (x: number, y: number) => {
  const i = floor(x), j = floor(y), f = x - i, g = y - j;
  const u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  const top = rnd(i, j) * (1 - u) + rnd(i + 1, j) * u;
  const low = rnd(i, j + 1) * (1 - u) + rnd(i + 1, j + 1) * u;
  return top * (1 - v) + low * v;
};
/** Distance from a point to a line segment, and how far along it is. */
const seg = (x: number, y: number, ax: number, ay: number, bx: number, by: number) => {
  const dx = bx - ax, dy = by - ay;
  const k = max(0, min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return [hypot(x - ax - dx * k, y - ay - dy * k), k];
};

// Real coastline of Sri Lanka, longitude and latitude.
const coast = [
  [79.7, 9.7], [80, 9.8], [80.25, 9.82], [80.6, 9.45], [80.95, 9], [81.2, 8.65], [81.35, 8.3], [81.6, 7.8],
  [81.85, 7.3], [81.88, 6.95], [81.65, 6.5], [81.3, 6.2], [80.8, 5.97], [80.55, 5.93], [80.2, 6.03], [80, 6.4],
  [79.85, 6.9], [79.8, 7.4], [79.75, 8], [79.85, 8.5], [79.95, 8.9], [80.1, 9.3], [79.95, 9.55],
].map(([lon, lat]) => [(lon - 80.8) / 2.2, (7.87 - lat) / 2.2]);
const cities = [[79.86, 6.93], [80.4, 8.31], [80.63, 7.29], [81.84, 6.84], [80.22, 6.03], [81.23, 8.57]]
  .map(([lon, lat]) => [(lon - 80.8) / 2.2, (7.87 - lat) / 2.2]);
const onIsland = (x: number, y: number) => {
  let inside = false;
  for (let i = 0, j = coast.length - 1; i < coast.length; j = i++) {
    const [ax, ay] = coast[i], [bx, by] = coast[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
  }
  return inside;
};

export const art = {
  // Bread leaves the oven, rides the belt and fills the shop shelves until it sells.
  bakery(x, y, t) {
    const loaf = (dx: number, dy: number) => { // sits on dy = 0
      if (dy > 0 || (dx / 0.14) ** 4 + (dy / 0.22) ** 2 > 1) return 0;
      return dy < -0.13 ? 0.7 : 0.95; // darker crust on top
    };
    if (y > 0.72) return y < 0.8 ? 0.6 : 0;
    // Oven on the left
    if (x < -0.72 && x > -1.42 && y > -0.38) {
      const dx = abs(x + 1.07), dy = abs(y - 0.12);
      if (dx < 0.23 && dy < 0.24) return y > 0.02 + 0.13 * noise(x * 9, t * 3) ? 1 : 0.4 + 0.2 * noise(x * 6, y * 6 - t * 3);
      if (dx < 0.28 && dy < 0.29) return 0.08;
      return y < -0.3 || dx > 0.3 ? 0.62 : 0.42;
    }
    if (abs(x + 1.2) < 0.09 && y > -0.62 && y <= -0.38) return 0.62;
    if (y <= -0.62 && x < -0.6) return 0.55 * near(x + 1.2 - 0.12 * sin(y * 8 + t * 2) - (y + 0.62) * -0.35, 0.1) * (1 + y) * 2.6;
    // Shop on the right
    if (x > 0.42 && x < 1.44 && y > -0.62) {
      const dx = x - 0.93;
      if (y < -0.28 - 0.05 * abs(cos((dx * PI) / 0.2))) return mod(dx + 0.1, 0.4) < 0.2 ? 1 : 0.4;
      if (abs(dx) > 0.46) return 0.62;
      const sold = mod(t / 2, 8), filled = sold < 7 ? floor(sold) : 0; // six loaves, then all sold
      for (let i = 0; i < 6; i++) {
        const v = i < filled ? loaf(x - 0.6 - (i % 3) * 0.33, y - (i < 3 ? 0.58 : 0.14)) : 0;
        if (v) return v;
      }
      return near(y - 0.62, 0.05) > 0 || near(y - 0.18, 0.05) > 0 ? 0.62 : 0.08;
    }
    // Belt between them, one loaf every two seconds
    if (x >= -0.72 && x <= 0.42) {
      if (y > 0.36 && y < 0.44) return 0.55;
      if (y >= 0.44 && y < 0.52) return mod(x - t * 0.3, 0.16) < 0.08 ? 0.5 : 0.12;
      if (y >= 0.52) return abs(abs(x + 0.15) - 0.42) < 0.04 ? 0.4 : 0;
      return loaf(mod(x - t * 0.3, 0.6) - 0.3, y - 0.36);
    }
    return 0;
  },
  // The island, with rings going out from real cities.
  ceylon(x, y, t) {
    if (onIsland(x, y)) {
      let v = 0.3 + 0.16 * noise(x * 7 + 9, y * 7);
      cities.forEach(([cx, cy], i) => {
        const d = hypot(x - cx, y - cy), k = mod(t * 0.45 + i / cities.length, 1);
        v = max(v, near(d, 0.075) * 2, near(d - k * 0.5, 0.05) * (1 - k));
      });
      return v;
    }
    return max(0, 0.2 * sin(x * 7 + sin(y * 5 + t * 0.6) * 1.6 + t * 0.5) * sin(y * 16 - t * 0.7));
  },
  // A forklift carries boxes in and stacks them on the racks.
  warehouse(x, y, t) {
    const roof = -0.88 + abs(x) * 0.2;
    if (y < roof || abs(x) > 1.47) return 0;
    if (y < roof + 0.09 || abs(x) > 1.4) return 0.8;
    if (y > 0.8) return y < 0.88 ? 0.7 : 0.12;

    const box = (dx: number, dy: number) => // sits on dy = 0
      abs(dx) < 0.15 && dy <= 0 && dy > -0.3 ? (abs(dx) > 0.11 || dy > -0.05 || dy < -0.25 ? 1 : abs(dx) < 0.03 ? 0.75 : 0.5) : 0;
    const bay = (i: number) => 0.24 + (i % 3) * 0.42, level = (i: number) => [0.8, 0.36, -0.08][floor(i / 3)];
    const trip = floor(t / 6) % 6, p = mod(t / 6, 1), slot = trip + 3; // the floor row is always full
    const ease = (k: number) => { const c = max(0, min(1, k)); return c * c * (3 - 2 * c); };
    const target = bay(slot) - 0.2;
    const drive = p < 0.8 ? ease(p / 0.4) : 1 - ease((p - 0.8) / 0.2);
    const fx = -1.85 + (target + 1.85) * drive;
    const fork = 0.74 + (level(slot) - 0.74) * (ease((p - 0.4) / 0.2) - ease((p - 0.66) / 0.14));
    const put = p > 0.64;

    // Forklift, in front of the racks
    if (!put) { const v = box(x - fx - 0.2, y - fork + 0.03); if (v) return v; }
    if (x > fx - 0.02 && x < fx + 0.36 && abs(y - fork) < 0.03) return 1;
    if (abs(x - fx + 0.04) < 0.035 && y > min(0.12, fork - 0.34)) return 0.9;
    const bx = x - fx + 0.34;
    for (const wheel of [-0.17, 0.17]) { const r = hypot(bx - wheel, y - 0.71); if (r < 0.1) return r < 0.04 ? 0.2 : 1; }
    if (abs(bx) < 0.27 && y > 0.42 && y < 0.7) return 0.75;
    if (abs(bx) < 0.2 && y > 0.06 && y <= 0.42) return y < 0.12 || abs(bx) > 0.15 ? 0.9 : hypot(bx + 0.02, y - 0.24) < 0.07 || (abs(bx + 0.02) < 0.09 && y > 0.32) ? 0.7 : 0.05;

    // Racks and the boxes on them
    if (x > 0 && x < 1.34) {
      for (let i = 0; i < 9; i++) {
        const v = i < 3 || i < slot || (i === slot && put) ? box(x - bay(i), y - level(i) + (i < 3 ? 0 : 0.03)) : 0;
        if (v) return v * 0.72;
      }
      if (y > -0.46 && (mod(x + 0.02, 0.42) < 0.05 || abs(y - 0.36) < 0.035 || abs(y + 0.08) < 0.035)) return 0.45;
    }
    // Lamps
    for (const lamp of [-0.8, 0, 0.8]) {
      const d = y + 0.6;
      if (abs(x - lamp) < 0.09 && abs(d) < 0.03) return 1;
      if (d > 0 && abs(x - lamp) < 0.1 + d * 0.35) return max(0.05, 0.16 - d * 0.1);
    }
    return 0.05;
  },
  // Rooms lighting up at night.
  bordima(x, y, t) {
    const i = floor(x / 0.46), cx = mod(x, 0.46), top = 0.35 - rnd(i, 3) * 0.95;
    const roof = top - 0.2 + abs(cx - 0.23) * 0.85;
    if (y < roof) return rnd(floor(x * 14), floor(y * 14)) > 0.985 ? 0.35 + 0.3 * sin(t * 2 + x * 9) : 0;
    if (y < top || cx < 0.03 || cx > 0.43) return 0.62;
    const row = floor((y - top) / 0.24), col = floor((cx - 0.03) / 0.2);
    const wx = mod(cx - 0.03, 0.2), wy = mod(y - top, 0.24);
    const lit = rnd(i * 5 + col, row + floor(t * 0.25 + rnd(i, row) * 4)) > 0.55;
    return wx > 0.05 && wx < 0.16 && wy > 0.07 && wy < 0.19 ? (lit ? 1 : 0.16) : 0.26;
  },
  // Clothes move along a rail. Each sale drops into the bag, takes one from stock and raises the chart.
  cotton(x, y, t) {
    const p = t / 2.6, k = floor(p), f = p - k;
    const slide = min(1, f / 0.45), shift = k + slide * slide * (3 - 2 * slide);
    const fall = max(0, (f - 0.45) / 0.55), sales = k + (f > 0.92 ? 1 : 0);
    const garment = (i: number, dx: number, dy: number) => { // hangs from dy = 0
      const a = abs(dx);
      if (dy < 0 || hypot(dx, dy) < 0.08) return 0;
      if (mod(i, 2)) return dy < 0.6 && a < (dy < 0.24 ? 0.13 : 0.13 + (dy - 0.24) * 0.42) ? (abs(dy - 0.25) < 0.03 ? 0.4 : 0.85) : 0;
      if (dy < 0.52 && a < 0.17) return abs(mod(dy, 0.17) - 0.1) < 0.025 ? 0.5 : 0.95;
      return a < 0.31 && dy > (a - 0.17) * 0.6 && dy < 0.2 + (a - 0.17) * 0.5 ? 0.75 : 0;
    };
    // Shopping bag
    if (abs(x) < 0.34 && y > 0.22 && y < 0.9) {
      const edge = abs(x) > 0.29 || y < 0.28 || y > 0.84;
      const smile = near(hypot(x, (y - 0.42) * 1.1) - 0.16, 0.045) * (y > 0.42 ? 1 : 0);
      return edge ? 1 : max(0.3 + (f > 0.92 || f < 0.08 ? 0.25 : 0), smile);
    }
    const handle = y <= 0.22 && y > 0 ? near(hypot(x, y - 0.22) - 0.17, 0.045) : 0;
    // The piece being bought
    const drop = garment(k + 1, x, y + 0.72 - fall * fall * 1.05);
    if (fall > 0 && drop) return drop;
    if (handle > 0.2) return handle;
    if (abs(y + 0.88) < 0.035) return 0.8;
    if (y < -0.05) {
      const i = floor(x / 0.78 + shift + 0.5), dx = x - (i - shift) * 0.78, sold = i <= k || (i === k + 1 && fall > 0);
      if (!sold) { const v = garment(i, dx, y + 0.72); if (v) return v; }
      if (abs(dx) < 0.03 && y < -0.74) return 0.7;
      return y > -0.76 && y < -0.6 && abs(y + 0.74 - abs(dx) * 0.55) < 0.03 && abs(dx) < 0.2 ? 0.5 : 0;
    }
    // Stock on the left
    if (x > -1.4 && x < -0.62 && y > 0.2 && y < 0.9) {
      const col = floor((x + 1.4) / 0.26), row = floor((y - 0.2) / 0.235);
      if (mod(x + 1.4, 0.26) > 0.19 || mod(y - 0.2, 0.235) > 0.17) return 0;
      return row * 3 + col >= mod(sales, 9) ? 0.7 : 0.12;
    }
    // Sales on the right
    if (x > 0.62 && x < 1.42 && y < 0.9) {
      if (y > 0.84) return 0.6;
      const bar = floor((x - 0.62) / 0.16), sold = 1 + mod(sales, 9);
      return bar * 1.8 < sold && mod(x - 0.62, 0.16) < 0.11 && y > 0.8 - 0.07 * min(sold, (bar + 1) * 1.8) - 0.03 ? 0.9 : 0;
    }
    return 0;
  },
  clinic(x, y, t) {
    const p = mod(x - t * 0.0, 1.4) - 0.7;
    const beat = -0.75 * exp(-((p / 0.05) ** 2)) + 0.35 * exp(-(((p - 0.13) / 0.06) ** 2)) - 0.16 * exp(-(((p + 0.3) / 0.09) ** 2));
    return near(y - beat, 0.2) * (0.2 + 0.8 * mod(x * 0.4 - t * 0.5, 1));
  },
  araliya(x, y, t) {
    const r = hypot(x, y), a = atan2(y, x) + t * 0.25 + r * 0.9, k = mod(a / (PI * 2 / 5), 1);
    return r < 0.88 * (0.5 + 0.5 * sin(k * PI)) ? 0.25 + 0.75 * k : 0;
  },
  safari(x, y, t) {
    const n = noise(x * 3.4 + t * 0.25, y * 3.4);
    return n > 0.5 ? (n < 0.63 ? 1 : 0.3) : 0.12;
  },
  photon(x, y, t) {
    const i = floor((x + 2) * 5), j = floor((y + 1) * 5);
    return rnd(i + floor(t * 2.5) * 13, j) > 0.52 ? 0.9 : 0.08;
  },
  tasks(x, y, t) {
    const row = floor((y + 1) / 0.5), wy = mod(y + 1, 0.5) - 0.25, done = mod(t * 0.5, 5) > row + 0.5;
    if (abs(wy) > 0.15) return 0;
    if (x > -1.3 && x < -0.95) return done || abs(wy) > 0.09 || x < -1.23 || x > -1.02 ? 1 : 0;
    return x > -0.7 && x < 0.5 + rnd(row) * 0.8 && abs(wy) < 0.08 ? (done ? 0.25 : 0.8) : 0;
  },
  lms(x, y, t) {
    const page = abs(x), curve = 0.16 * sin(min(1, page / 1.2) * PI);
    if (page > 1.2 || y < -0.65 - curve || y > 0.7 - curve) return 0;
    if (page < 0.05) return 0.1;
    const line = mod(y + curve, 0.26) < 0.12 && page > 0.18 && page < 1.02;
    return line ? (mod(t * 0.4, 2.4) - 1.2 > x ? 1 : 0.5) : 0.18;
  },
  pos(x, y, t) {
    if (abs(x) > 0.75) return 0;
    const p = y + t * 0.25, row = floor(p / 0.3);
    if (mod(p, 0.3) > 0.15) return 0.14;
    return x < -0.1 + rnd(row) * 0.3 ? (x > -0.6 ? 0.6 : 0.14) : x > 0.35 && x < 0.6 ? 1 : 0.14;
  },
  voice(x, y, t) {
    const i = floor(x / 0.18), h = (0.15 + 0.75 * noise(i * 0.8, t * 2.2)) * (1 - abs(x) * 0.35);
    return mod(x, 0.18) < 0.11 && abs(y) < h ? 1 - 0.5 * abs(y) : 0;
  },
  lungs(x, y, t) {
    const b = 1 + 0.1 * sin(t * 1.6), r = hypot((abs(x) - 0.5) / (0.42 * b), (y - 0.1 + abs(x) * -0.1) / (0.75 * b));
    if (abs(x) < 0.07 && y < -0.1) return 0.8;
    return r < 1 ? 0.25 + 0.75 * r * noise(x * 6, y * 6 + 4) + 0.3 * near(r - 0.92, 0.1) : 0;
  },
  quiz(x, y, t) {
    const i = x > 0 ? 1 : 0, j = y > 0 ? 1 : 0, on = floor(t * 0.8) % 4 === i + j * 2;
    return abs(abs(x) - 0.78) < 0.62 && abs(abs(y) - 0.48) < 0.34 ? (on ? 1 : 0.3) : 0;
  },
  image(x, y, t) {
    const k = 0.5 + 0.5 * sin(t * 0.5), hill = 0.35 + 0.2 * sin(x * 2.4);
    const picture = y > hill ? 0.5 : hypot(x - 0.5, y + 0.35) < 0.32 ? 1 : 0.1;
    return picture * k + rnd(floor(x * 12) + floor(t * 6), floor(y * 12)) * (1 - k);
  },
} satisfies Record<string, Art>;

export type ArtName = keyof typeof art;
