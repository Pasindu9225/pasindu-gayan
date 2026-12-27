"use client";

import { useRef, useState } from "react";
import type { Project } from "@/content/projects";
import Screen from "./Screen";

const picture = (url: string) => url.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_1200/");

export default function Work({ projects }: { projects: Project[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Project>();
  const show = (p: Project) => { setOpen(p); requestAnimationFrame(() => dialog.current?.showModal()); };

  return (
    <>
      <div className="panels">
        {projects.filter((p) => p.featured).map((p) => (
          <button key={p.name} type="button" className="panel" onClick={() => show(p)}>
            <Screen name={p.art} />
            <strong>{p.name}</strong>
            <span>{p.line}</span>
          </button>
        ))}
      </div>

      <h3>More projects</h3>
      <ul className="more">
        {projects.filter((p) => !p.featured).map((p) => (
          <li key={p.name}>
            <button type="button" onClick={() => show(p)}>
              <Screen name={p.art} dot={4} />
              <span><strong>{p.name}</strong><span>{p.line}</span></span>
            </button>
            {p.github && <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.name} on GitHub`}>GitHub</a>}
          </li>
        ))}
      </ul>

      <dialog ref={dialog} aria-labelledby="project-name" onClose={() => setOpen(undefined)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
        {open && (
          <article>
            <header>
              <h3 id="project-name">{open.name}</h3>
              <button type="button" className="btn quiet" onClick={() => dialog.current?.close()}>Close</button>
            </header>
            <Screen name={open.art} dot={5} />
            <div className="body">{open.body.split(/\n\s*\n/).map((text, i) => <p key={i}>{text}</p>)}</div>
            <ul className="tags" aria-label="Built with">{open.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            {(open.live || open.github) && (
              <p className="actions">
                {open.live && <a className="btn" href={open.live} target="_blank" rel="noreferrer">Open live site</a>}
                {open.github && <a className="btn quiet" href={open.github} target="_blank" rel="noreferrer">GitHub</a>}
              </p>
            )}
            {open.images.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={picture(src)} alt={`${open.name} screenshot ${i + 1}`} loading="lazy" />
            ))}
          </article>
        )}
      </dialog>
    </>
  );
}
