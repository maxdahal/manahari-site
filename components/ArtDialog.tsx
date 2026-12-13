"use client";

import { useEffect, useRef, useState } from "react";
import { ArtGallery } from "./ArtGallery";

type Art = { src: string; alt: string; w: number; h: number; thumb?: string };

/* Homepage artwork, laid out the way Apple lays out a section (Dec 12, 2026):
   a centered headline, one line, a "See all" text link, then every piece as a
   large rounded tile in a sideways-scrolling row with round arrow buttons.
   A tile or the link opens the full gallery in a modal dialog (native
   <dialog>: focus stays inside, Escape closes it); a piece opens larger in the
   gallery's own lightbox, which stacks above it. #artwork-all opens it too. */
export function ArtDialog({ items, title, note }: { items: Art[]; title: string; note: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const onScroll = () => {
    const r = row.current;
    if (!r) return;
    setEdge({ start: r.scrollLeft <= 4, end: r.scrollLeft + r.clientWidth >= r.scrollWidth - 4 });
  };
  const page = (dir: 1 | -1) => {
    const r = row.current;
    if (!r) return;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    r.scrollBy({ left: dir * r.clientWidth * 0.8, behavior: smooth ? "smooth" : "auto" });
  };
  const open = () => { if (!dlg.current?.open) dlg.current?.showModal(); };
  const close = () => dlg.current?.close();

  useEffect(() => {
    const check = () => { if (location.hash === "#artwork-all") open(); };
    check();
    onScroll();
    addEventListener("hashchange", check);
    return () => removeEventListener("hashchange", check);
  }, []);
  function onClose() {
    if (location.hash === "#artwork-all") history.replaceState(null, "", location.pathname + location.search);
  }

  return (
    <section className="wrap section" id="artwork" aria-labelledby="art-h">
      <header className="sec-head art-head">
        <h2 className="h2" id="art-h">{title}<span className="h-dot">.</span></h2>
        <p className="sec-head__sub">{note}</p>
        <button type="button" className="art-all" aria-haspopup="dialog" onClick={open}>
          See all {items.length} pieces
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
        </button>
      </header>
      <ul className="art-row" ref={row} onScroll={onScroll} aria-label="Artwork">
        {items.map((a) => (
          <li key={a.src}>
            <button type="button" className="art-tile" aria-haspopup="dialog" onClick={open}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.thumb ?? a.src} alt={a.alt} width={a.w} height={a.h} loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      <div className="art-paddles">
        <button type="button" className="art-paddle" onClick={() => page(-1)} disabled={edge.start} aria-label="Previous artwork">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
        </button>
        <button type="button" className="art-paddle" onClick={() => page(1)} disabled={edge.end} aria-label="Next artwork">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
        </button>
      </div>
      <dialog ref={dlg} className="rdlg artdlg" aria-labelledby="artdlg-h" onClose={onClose} onClick={(e) => { if (e.target === dlg.current) close(); }}>
        <div className="rdlg__in">
          <button type="button" className="rdlg__close" onClick={close}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            <span className="sr-only">Close</span>
          </button>
          <h2 className="rdlg__name" id="artdlg-h">{title}<span className="h-dot">.</span></h2>
          <p className="about-lede">{note} Select a piece to see it larger.</p>
          <div style={{ marginTop: 24 }}>
            <ArtGallery items={items} />
          </div>
        </div>
      </dialog>
    </section>
  );
}
