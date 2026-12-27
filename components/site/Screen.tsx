"use client";

import { useEffect, useRef } from "react";
import { art, type ArtName } from "./art";

/** A small green dot-matrix screen that plays one drawing while it is visible. */
export default function Screen({ name, dot = 6 }: { name: ArtName; dot?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const offset = name.length * 3.1;
    let frame = 0, last = 0, seen = false;

    const draw = (now: number) => {
      const w = canvas.width, h = canvas.height;
      const ratio = w / canvas.clientWidth, step = dot * ratio;
      const cols = Math.floor(w / step), rows = Math.floor(h / step);
      const t = now / 1000 + offset;
      ctx.fillStyle = "#031006";
      ctx.fillRect(0, 0, w, h);
      // Group dots by brightness so the colour changes only a few times per frame.
      const levels: number[][] = [[], [], [], [], [], []];
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++) {
          const v = art[name](((i + 0.5 - cols / 2) / rows) * 2, ((j + 0.5) / rows) * 2 - 1, t);
          const level = Math.min(5, Math.floor(v * 6));
          if (level > 0) levels[level].push(i, j);
          else if (v > 0.03) levels[0].push(i, j);
        }
      const colours = ["#0a3a17", "#0f5522", "#1c8a37", "#37bd4f", "#63e567", "#b6ffa6"];
      levels.forEach((cells, l) => {
        const size = step * (0.4 + l * 0.1), pad = (step - size) / 2;
        ctx.fillStyle = colours[l];
        for (let k = 0; k < cells.length; k += 2) ctx.fillRect(cells[k] * step + pad, cells[k + 1] * step + pad, size, size);
      });
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 50) return; // 20 frames a second suits an old screen
      last = now;
      draw(now);
    };
    const size = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      if (canvas.width) draw(still ? 2000 : performance.now());
    });
    size.observe(canvas);
    const view = new IntersectionObserver(([entry]) => {
      if (still || entry.isIntersecting === seen) return;
      seen = entry.isIntersecting;
      if (seen) frame = requestAnimationFrame(loop);
      else cancelAnimationFrame(frame);
    });
    view.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
    };
  }, [name, dot]);

  return <canvas ref={ref} className="screen" aria-hidden />;
}
