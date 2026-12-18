"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";

/* Copies the email address and says so for a moment, out loud too (the
   status text is a polite live region). Falls back to a mailto link when the
   clipboard isn't available. */
export function CopyEmail({ className = "btn btn--line" }: { className?: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setDone(true);
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setDone(false), 2000);
    } catch {
      location.href = `mailto:${profile.email}`;
    }
  }
  return (
    <button type="button" className={`${className} copy-mail${done ? " is-done" : ""}`} onClick={copy}>
      {done ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h8" /></svg>
      )}
      <span aria-live="polite">{done ? "Email copied" : "Copy email"}</span>
    </button>
  );
}

/* Contact, as a small dialog over whatever page is open. A native modal
   <dialog>: focus stays inside, Escape closes it. Any link to #contact opens
   it, so the header, the footer and the case studies share one dialog. */
export function ContactDialog() {
  const dlg = useRef<HTMLDialogElement>(null);
  /* the dialog grows out of the link that opened it (origin-aware); with no link, from its centre */
  const from = useRef<{ x: number; y: number } | null>(null);
  const open = () => {
    const d = dlg.current;
    if (!d || d.open) return;
    d.showModal();
    const r = d.getBoundingClientRect();
    d.style.transformOrigin = from.current ? `${from.current.x - r.left}px ${from.current.y - r.top}px` : "";
    from.current = null;
  };
  const close = () => dlg.current?.close();

  useEffect(() => {
    const check = () => { if (location.hash === "#contact") open(); };
    const note = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#contact"], a[href$="/#contact"]');
      if (!a) return;
      const r = a.getBoundingClientRect();
      from.current = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    };
    check();
    addEventListener("hashchange", check);
    document.addEventListener("click", note, true);
    return () => { removeEventListener("hashchange", check); document.removeEventListener("click", note, true); };
  }, []);
  function onClose() {
    if (location.hash === "#contact") history.replaceState(null, "", location.pathname + location.search);
  }

  return (
    <dialog ref={dlg} className="rdlg cdlg" aria-labelledby="contact-h" onClose={onClose} onClick={(e) => { if (e.target === dlg.current) close(); }}>
      <div className="rdlg__in">
        <button type="button" className="rdlg__close" onClick={close}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          <span className="sr-only">Close</span>
        </button>
        <p className="status"><i aria-hidden="true" />{profile.status}</p>
        <h2 className="rdlg__name" id="contact-h">Get in touch</h2>
        <p className="about-lede">Email is the fastest way to reach me.</p>
        <dl className="cdlg__list">
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd><a href={profile.linkedin} target="_blank" rel="noopener">linkedin.com/in/manaharidahal<span className="sr-only"> (opens in a new tab)</span></a></dd>
          </div>
          <div>
            <dt>Dribbble</dt>
            <dd><a href={profile.dribbble} target="_blank" rel="noopener">dribbble.com/manaharidahal<span className="sr-only"> (opens in a new tab)</span></a></dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd><a href={profile.github} target="_blank" rel="noopener">github.com/maxdahal<span className="sr-only"> (opens in a new tab)</span></a></dd>
          </div>
        </dl>
        <div className="actions" style={{ marginTop: 24 }}>
          <CopyEmail className="btn btn--primary" />
          <a className="btn btn--line" href={profile.resume} target="_blank" rel="noopener">Resume (PDF)<span className="sr-only"> opens in a new tab</span></a>
        </div>
      </div>
    </dialog>
  );
}
