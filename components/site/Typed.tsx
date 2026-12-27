"use client";

import { useEffect, useRef, useState } from "react";
import { afterBoot, prefersStill } from "./dust";

/** Types each line in turn and stops on the last one. Screen readers get all lines at once. */
export default function Typed({ lines }: { lines: string[] }) {
  const last = lines[lines.length - 1];
  const [text, setText] = useState(last);

  useEffect(() => {
    if (prefersStill()) return;
    let line = 0, at = 0, back = false, timer: ReturnType<typeof setTimeout>;
    const next = () => {
      const full = lines[line];
      at += back ? -1 : 1;
      setText(full.slice(0, at));
      let wait = back ? 18 : 42;
      if (!back && at === full.length) {
        if (line === lines.length - 1) return;
        back = true;
        wait = 1300;
      } else if (back && at === 0) {
        back = false;
        line++;
        wait = 250;
      }
      timer = setTimeout(next, wait);
    };
    const start = () => { setText(""); timer = setTimeout(next, 300); };
    const cancel = afterBoot(start);
    return () => { clearTimeout(timer); cancel(); };
  }, [lines]);

  return (
    <p className="typed">
      <span className="sr-only">{lines.join(" ")}</span>
      <span aria-hidden>{text}<i className="cursor" /></span>
    </p>
  );
}

/** A heading that types itself once when it scrolls into view. */
export function TypedHeading({ id, children }: { id: string; children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [shown, setShown] = useState(children.length);

  useEffect(() => {
    const el = ref.current!;
    if (prefersStill() || el.getBoundingClientRect().top < innerHeight) return;
    let timer: ReturnType<typeof setInterval>;
    const view = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return setShown(0);
      view.disconnect();
      timer = setInterval(() => setShown((n) => (n >= children.length ? (clearInterval(timer), n) : n + 1)), 45);
    }, { rootMargin: "0px 0px -12% 0px" });
    view.observe(el);
    return () => { view.disconnect(); clearInterval(timer); };
  }, [children]);

  return (
    <h2 ref={ref} id={id} aria-label={children}>
      <span aria-hidden>{children.slice(0, shown)}<span className="untyped">{children.slice(shown)}</span></span>
    </h2>
  );
}
