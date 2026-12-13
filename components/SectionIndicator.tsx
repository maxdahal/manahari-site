"use client";

import { useEffect, useRef, useState } from "react";
import { headerOffset } from "./HashScroll";

type Section = { id: string; title: string };

/* Where am I, inside the one site header (Dec 12, 2026, owner's ask: no second
   bar, but readers should know which part of the case study they're in).
   Beside the logo: the section being read, which opens a short list of the
   sections to jump to. Along the header's bottom edge: a thin reading-progress
   line. */
/* which section is being read, and how far down the page the reader is */
function useReading(sections: Section[]) {
  const [active, setActive] = useState(sections[0]);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      /* a section is current once its heading passes the top third of the screen, or the
         spot a jump lands it (header + the section's top spacing), whichever is lower */
      const line = Math.max(headerOffset() + 200, window.innerHeight * 0.33);
      let current = sections[0];
      for (const s of sections) {
        const el = document.getElementById(`${s.id}-h`) ?? document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY >= max - 2) current = sections[sections.length - 1];
      setActive(current);
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [sections]);
  return { active, progress };
}

export function SectionIndicator({ sections }: { sections: Section[] }) {
  const { active, progress } = useReading(sections);
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  /* the list closes on Escape, on a click outside, or after a jump */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); wrap.current?.querySelector("button")?.focus(); } };
    const onDown = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    /* the site's smooth-scroll handler takes link clicks first, so close on its jump too */
    const close = () => setOpen(false);
    const list = wrap.current?.querySelector("ol");
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("site:jump", close);
    window.addEventListener("hashchange", close);
    list?.addEventListener("click", close, true);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("site:jump", close);
      window.removeEventListener("hashchange", close);
      list?.removeEventListener("click", close, true);
    };
  }, [open]);

  return (
    <>
      <div className="secind" ref={wrap}>
        <span className="secind__sep" aria-hidden="true">/</span>
        <button type="button" className="secind__btn" aria-expanded={open} aria-controls="secind-list" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">You’re reading: </span>
          <span className="secind__now">{active.title}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          <span className="sr-only">. Jump to a section</span>
        </button>
        <ol className="secind__list" id="secind-list" hidden={!open}>
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={s.id === active.id ? "true" : undefined} onClick={() => setOpen(false)}>{s.title}</a>
            </li>
          ))}
        </ol>
      </div>
      <span className="readbar" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
    </>
  );
}
