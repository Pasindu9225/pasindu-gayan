"use client";

import { useEffect, useRef } from "react";
import { portrait } from "@/content/portrait";
import { afterBoot, dust, prefersStill } from "./dust";

export default function Portrait() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const { cols, rows, levels } = portrait;
    const points: number[] = [];
    for (let i = 0; i < levels.length; i++) {
      const v = Number(levels[i]) / 9;
      if (v > 0) points.push(i % cols, Math.floor(i / cols), v - 0.01);
    }
    let stop = () => {};
    const cancel = afterBoot(() => {
      stop = dust(ref.current!, { width: cols, height: rows, points }, {
      colours: ["#0b3416", "#0f4a1f", "#17702f", "#1f8638", "#2fa94a", "#45c859", "#63dd68", "#93f588", "#d2ffc4"],
      still: prefersStill(),
      }).stop;
    });
    return () => { cancel(); stop(); };
  }, []);
  return <canvas ref={ref} className="portrait" role="img" aria-label="Portrait of Pasindu Gayan drawn in green dots" />;
}
