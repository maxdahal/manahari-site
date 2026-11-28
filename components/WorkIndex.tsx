"use client";

import Link from "next/link";
import { useState } from "react";

type IndexCase = {
  slug: string;
  title: string;
  org: string;
  years: string;
  short: string;
  glance?: { role: string; problem: string; impact: string };
  pic: { src: string; w: number; h: number };
  /* a drawn cover with its own frame: shown whole, with room around it */
  contain?: boolean;
  /* a screen shown whole, in its own proportions, not cropped to the frame */
  whole?: boolean;
};

/* Case studies as an index (Nov 27, 2026, owner's reference): one clean row
   per study (number, title, company and year, a plus). Clicking a row opens
   it to the cover and the three facts that matter (problem, role, impact) with
   a link into the study. One row open at a time, all closed on load (owner's
   ask, Nov 28) so the four titles read as one list. Closed panels are inert, so the
   keyboard only reaches what is visible. */
export function WorkIndex({ items }: { items: IndexCase[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="wrap ws" id="work" aria-labelledby="work-h">
      <header className="wa__head">
        <h2 className="h2" id="work-h">Case studies<span className="h-dot">.</span></h2>
      </header>
      <ol className="wx">
        {items.map((c, i) => {
          const on = open === c.slug;
          const id = `wx-${c.slug}`;
          return (
            <li key={c.slug} className={`wx__row${on ? " is-open" : ""}`}>
              <h3 className="wx__h">
                <button type="button" className="wx__btn" aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? null : c.slug)}>
                  <span className="wx__num">{i + 1}.</span>
                  <span className="wx__title">{c.title}</span>
                  <span className="wx__meta">{c.org} · {c.years}</span>
                  <span className="wx__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                  </span>
                </button>
              </h3>
              <div className="wx__panel" id={id} role="region" aria-label={c.title} inert={!on}>
                <div className="wx__inner">
                  <Link prefetch={false} href={`/work/${c.slug}`} className={`wx__pic${c.contain ? " is-contain" : ""}${c.whole ? " is-whole" : ""}`} tabIndex={-1} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.pic.src} alt="" width={c.pic.w} height={c.pic.h} loading={i === 0 ? "eager" : "lazy"} />
                  </Link>
                  <div className="wx__body">
                    {c.glance ? (
                      <dl className="wx__facts">
                        <div><dt>Problem</dt><dd>{c.glance.problem}</dd></div>
                        <div><dt>Role</dt><dd>{c.glance.role}</dd></div>
                        <div><dt>Impact</dt><dd>{c.glance.impact}</dd></div>
                      </dl>
                    ) : (
                      <p className="wx__short">{c.short}</p>
                    )}
                    <Link prefetch={false} href={`/work/${c.slug}`} className="wx__go">
                      Read the case study
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
