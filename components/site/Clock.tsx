"use client";

import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("sv-SE", { dateStyle: "short", timeStyle: "medium", timeZone: "Asia/Colombo" });

/** Date and time in Sri Lanka, shown in the menu bar. */
export default function Clock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () => setNow(format.format(new Date()).replaceAll("-", "/"));
    const first = setTimeout(tick), timer = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(timer); };
  }, []);
  return <time aria-hidden>{now}</time>;
}
