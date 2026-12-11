"use client";

import { useEffect, useRef } from "react";
import { ArtGallery } from "./ArtGallery";

type Art = { src: string; alt: string; w: number; h: number; thumb?: string };

/* Homepage artwork: a heading, one line and a button. The button opens every
   piece in a modal dialog (native <dialog>: focus stays inside, Escape
   closes it), so the homepage ends on the work. A piece opens larger in the
   gallery's own lightbox, which stacks above this dialog. #artwork-all in
   the address opens it too. */
export function ArtDialog({ items, title, note }: { items: Art[]; title: string; note: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const open = () => { if (!dlg.current?.open) dlg.current?.showModal(); };
  const close = () => dlg.current?.close();

  useEffect(() => {
    const check = () => { if (location.hash === "#artwork-all") open(); };
    check();
    addEventListener("hashchange", check);
    return () => removeEventListener("hashchange", check);
  }, []);
  function onClose() {
    if (location.hash === "#artwork-all") history.replaceState(null, "", location.pathname + location.search);
  }

  return (
    <section className="wrap section" id="artwork" aria-labelledby="art-h">
      <div className="about-mini">
        <h2 className="h2" id="art-h">{title}<span className="h-dot">.</span></h2>
        <p className="about-lede">{note}</p>
        <button type="button" className="btn btn--primary" aria-haspopup="dialog" onClick={open}>
          See my artwork ({items.length} pieces)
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
