"use client";

import { useEffect, useRef, useState } from "react";
import { dust, prefersStill, textDots } from "./dust";


export default function Boot({ name, projects }: { name: string; projects: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const skip = useRef<() => void>(() => {});
  const [typed, setTyped] = useState("");
  const [state, setState] = useState<"on" | "leaving" | "gone">("on");

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.boot !== "on" || prefersStill()) return setState("gone");

    const lines = ["Checking memory ... 640K OK", `Loading projects ... ${projects} OK`, "Ready"].join("\n");
    const timers: ReturnType<typeof setTimeout>[] = [];
    let run: ReturnType<typeof dust> | undefined, done = false;

    const finish = () => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      try { sessionStorage.booted = "1"; } catch {}
      run?.blow();
      setState("leaving");
      setTimeout(() => {
        delete root.dataset.boot;
        run?.stop();
        setState("gone");
        dispatchEvent(new Event("boot-done"));
      }, 650);
    };
    skip.current = finish;
    addEventListener("keydown", finish);

    // The text starts once the dots have had time to form the name.
    const type = () => {
      if (done) return;
      for (let i = 1; i <= lines.length; i++) timers.push(setTimeout(() => setTyped(lines.slice(0, i)), 1200 + i * 18));
      timers.push(setTimeout(finish, 1200 + lines.length * 18 + 500));
    };
    textDots(name, getComputedStyle(canvas.current!).fontFamily)
      .then((dots) => {
        if (!done && canvas.current) run = dust(canvas.current, dots, { colours: ["#14612b"], still: false, fit: 0.86, pointer: false });
      })
      .catch(() => {})
      .finally(type);

    return () => {
      timers.forEach(clearTimeout);
      removeEventListener("keydown", finish);
      run?.stop();
    };
  }, [name, projects]);

  if (state === "gone") return null;
  return (
    <div className="boot" data-state={state} onClick={() => skip.current()}>
      <canvas ref={canvas} aria-hidden />
      <pre aria-hidden>{typed}<i className="cursor" /></pre>
      <button type="button">Skip intro</button>
    </div>
  );
}
