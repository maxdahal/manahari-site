"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const LOGOS = [
  "Karl Storz",
  "University of Kansas",
  "Esri",
  "UNC Chapel Hill",
  "AppTeamCarolina",
];

/* Centered, airy editorial hero on the warm canvas so the headline, actions,
   experience strip, and visual case studies breathe cleanly above the fold. */
export function HeroStage({ status, resume }: { status: string; resume: string }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el.querySelectorAll(".hero-calm__in > *"),
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.06, ease: "power3.out" }
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="wrap hero-calm" aria-labelledby="hero-title" ref={root}>
      <div className="hero-calm__in">
        <p className="hero-calm__status">
          <i aria-hidden="true" />
          <span>{status} · M.S. HCI, UNC Chapel Hill (May 2027)</span>
        </p>
        <h1 className="hero__title hero-calm__title" id="hero-title">
          Product designer with <span className="hero-calm__muted">frontend engineering depth.</span>
        </h1>
        <p className="hero-calm__sub">
          I design systems, clinical interfaces, and web tools. Previously at Karl Storz, the University of Kansas, and Esri.
        </p>
        <div className="hero-calm__acts">
          <a className="btn btn--primary" href={resume} target="_blank" rel="noopener">
            Resume (PDF)
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="btn btn--soft" href="#work">See case studies</a>
        </div>
        <ul className="hero-logos" aria-label="Organizations I have worked with">
          {LOGOS.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
