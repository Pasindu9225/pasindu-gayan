"use client";
import { useEffect, useState } from "react";

const items = ["Work", "Experience", "Skills", "Contact"];

/** DOS menu bar: the section being read is shown in inverse video. */
export default function Menu() {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    // A section is current while it crosses a line 40% down the screen.
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const id = e.target.getAttribute("aria-labelledby") ?? "";
        setCurrent((now) => (e.isIntersecting ? id : now === id ? "" : now));
      }
    }, { rootMargin: "-40% 0px -60% 0px" });
    document.querySelectorAll("main > section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return (
    <nav aria-label="Main">
      {items.map((name) => {
        const id = name.toLowerCase();
        return <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined}>{name}</a>;
      })}
    </nav>
  );
}
