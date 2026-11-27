"use client";

import { Fragment, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { BlackHole } from "./BlackHole";

/* The home hero: the availability line, a two-tone headline, a short sub, two
   actions and three outcomes on the dark stage, with the dust black hole
   (components/BlackHole.tsx) behind them. */
/* proof: three outcomes under the actions, each with its honest limit */
export type HeroProof = { value: string; label: string; note: string; href: string };

export function HeroStage({ status, resume, proof = [] }: { status: string; resume: string; proof?: HeroProof[] }) {
  const root = useRef<HTMLElement>(null);

  // one entrance: the headline rises word by word, then the rest blurs in
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ delay: 0.1, defaults: { ease: "expo.out" } })
        .fromTo(el.querySelectorAll(".hero__title .w > span"), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.045 }, 0)
        .fromTo(el.querySelectorAll(".hstage__status, .hstage .actions, .hproof"), { autoAlpha: 0, y: 16, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1, stagger: 0.08 }, 0.35);
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="hstage" aria-labelledby="hero-title" ref={root} data-hole="">
      <BlackHole place="hero" />
      <div className="hstage__intro">
        <p className="hstage__status"><i aria-hidden="true" />{status}</p>
        <h1 className="hero__title" id="hero-title">
          {[["I design software people can trust", "hero__hi"], ["when mistakes cost a lot.", "hero__tail"]].map(([line, cls]) => (
            <span className={cls} key={cls}>
              {line.split(" ").map((w, i) => (
                <Fragment key={i}><span className="w"><span>{w}</span></span>{" "}</Fragment>
              ))}
            </span>
          ))}
        </h1>
        <p className="hero__sub">I’m Manahari, a product designer with frontend engineering depth. Most recently at Karl Storz, before that the University of Kansas and Esri.</p>
        <div className="actions">
          <a className="hbtn" href="#work">
            See case studies
            <span className="hbtn__chip" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
            </span>
          </a>
          <a className="hlink" href={resume} target="_blank" rel="noopener">
            Resume
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            <span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
        </div>
        {proof.length ? (
          <ul className="hproof" aria-label="Selected outcomes">
            {proof.map((p) => (
              <li key={p.value}>
                <a href={p.href}>
                  <b>{p.value}</b>
                  <span>{p.label}</span>
                  <small>{p.note}</small>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
