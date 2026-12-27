"use client";

import { useEffect, useRef, useState } from "react";
import { prefersStill } from "./dust";

/** The name in eight bars. The bars slide in from both sides and lock together when it scrolls into view. */
export default function StripeName({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [apart, setApart] = useState(false);
  useEffect(() => {
    if (prefersStill()) return;
    const view = new IntersectionObserver(([entry]) => {
      setApart(!entry.isIntersecting);
      if (entry.isIntersecting) view.disconnect();
    }, { threshold: 0.5 });
    view.observe(ref.current!);
    return () => view.disconnect();
  }, []);
  return (
    <p ref={ref} className="stripe-name" data-apart={apart || undefined} aria-hidden>
      {Array.from({ length: 8 }, (_, i) => <span key={i} style={{ "--i": i, "--from": i % 2 ? 1 : -1 } as React.CSSProperties}>{text}</span>)}
    </p>
  );
}
