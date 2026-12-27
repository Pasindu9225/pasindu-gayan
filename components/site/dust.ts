export type Dots = { width: number; height: number; points: number[] }; // points = x, y, brightness

/** Turns text into dots in the eight-bar lettering: capitals 30 dots tall, each bar and each gap 2 dots. */
export async function textDots(text: string, family: string): Promise<Dots> {
  const font = `800 42.2px ${family}`, words = text.toUpperCase();
  await document.fonts.load(font, words);
  const c = document.createElement("canvas");
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.font = font;
  c.width = Math.ceil(g.measureText(words).width);
  c.height = 30;
  g.font = font;
  g.fillText(words, 0, 30);
  const { data } = g.getImageData(0, 0, c.width, 30);
  const points: number[] = [];
  for (let y = 0; y < 30; y++)
    for (let x = 0; x < c.width; x++)
      if (y % 4 < 2 && data[(y * c.width + x) * 4 + 3] > 110) points.push(x, y, 1);
  return { width: c.width, height: 30, points };
}

type Options = { colours: string[]; still: boolean; fit?: number; pointer?: boolean };

/** Dots drift in from all over the canvas and settle into a shape. */
export function dust(canvas: HTMLCanvasElement, dots: Dots, { colours, still, fit = 1, pointer = true }: Options) {
  const g = canvas.getContext("2d")!;
  const n = dots.points.length / 3;
  const home = new Float32Array(n * 2), pos = new Float32Array(n * 2), vel = new Float32Array(n * 2);
  const pull = Float32Array.from({ length: n }, () => 0.022 + Math.random() * 0.045);
  const tone = Uint8Array.from({ length: n }, (_, i) => Math.min(colours.length - 1, Math.floor(dots.points[i * 3 + 2] * colours.length)));
  let step = 1, frame = 0, placed = false, blown = false, visible = true;
  let mx = -1e4, my = -1e4;

  const paint = () => {
    g.clearRect(0, 0, canvas.width, canvas.height);
    const size = step * 0.78;
    colours.forEach((colour, c) => {
      g.fillStyle = colour;
      for (let i = 0; i < n; i++) if (tone[i] === c) g.fillRect(pos[i * 2], pos[i * 2 + 1], size, size);
    });
  };
  // Moves every dot one 60th of a second. Returns the fastest speed.
  const advance = () => {
    const reach = step * 9;
    let moving = 0;
    for (let i = 0; i < n; i++) {
      const k = i * 2;
      const dx = pos[k] - mx, dy = pos[k + 1] - my, d = dx * dx + dy * dy;
      if (blown) {
        vel[k] += (Math.random() - 0.35) * step * 0.5;
        vel[k + 1] -= Math.random() * step * 0.35;
      } else {
        vel[k] += (home[k] - pos[k]) * pull[i];
        vel[k + 1] += (home[k + 1] - pos[k + 1]) * pull[i];
        if (d < reach * reach) {
          const f = (1 - Math.sqrt(d) / reach) * step * 0.9, a = Math.atan2(dy, dx);
          vel[k] += Math.cos(a) * f;
          vel[k + 1] += Math.sin(a) * f;
        }
      }
      vel[k] *= 0.84;
      vel[k + 1] *= 0.84;
      pos[k] += vel[k];
      pos[k + 1] += vel[k + 1];
      moving = Math.max(moving, Math.abs(vel[k]) + Math.abs(vel[k + 1]));
    }
    return moving;
  };
  let before = 0;
  const tick = (now: number) => {
    // Catch up on slow screens, so the animation always takes the same time.
    let steps = before ? Math.min(60, Math.max(1, Math.round((now - before) / 16.7))) : 1;
    before = now;
    let moving = 0;
    while (steps--) moving = advance();
    paint();
    // Rest once settled, so an idle page costs nothing.
    if (moving > 0.04 && visible) frame = requestAnimationFrame(tick);
    else {
      frame = before = 0;
      if (!blown && mx < -1e3 && moving <= 0.04) { pos.set(home); paint(); }
    }
  };
  const wake = () => { if (!frame && !still) frame = requestAnimationFrame(tick); };

  const size = new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, 2);
    const w = (canvas.width = Math.round(canvas.clientWidth * ratio));
    const h = (canvas.height = Math.round(canvas.clientHeight * ratio));
    if (!w || !h) return;
    step = Math.min((w * fit) / dots.width, (h * fit) / dots.height);
    const left = (w - dots.width * step) / 2, top = (h - dots.height * step) / 2;
    for (let i = 0; i < n; i++) {
      home[i * 2] = left + dots.points[i * 3] * step;
      home[i * 2 + 1] = top + dots.points[i * 3 + 1] * step;
    }
    if (!placed && !still) for (let i = 0; i < n; i++) {
      pos[i * 2] = Math.random() * w;
      pos[i * 2 + 1] = Math.random() * h;
    } else pos.set(home);
    placed = true;
    paint();
    wake();
  });
  size.observe(canvas);
  const view = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); });
  view.observe(canvas);

  const move = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect(), ratio = canvas.width / box.width;
    mx = (e.clientX - box.left) * ratio;
    my = (e.clientY - box.top) * ratio;
    wake();
  };
  const leave = () => { mx = my = -1e4; wake(); };
  if (pointer && !still) {
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
  }
  return {
    blow() { blown = true; wake(); },
    stop() {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    },
  };
}

export const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs now, or once the opening screen has finished. Returns a cancel function. */
export function afterBoot(run: () => void) {
  if (document.documentElement.dataset.boot !== "on") {
    run();
    return () => {};
  }
  addEventListener("boot-done", run, { once: true });
  return () => removeEventListener("boot-done", run);
}
