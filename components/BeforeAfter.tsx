"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";

type Pic = { src: string; small?: string; w: number; h: number; alt: string };

/* Before/after slider (Dec 6, 2026, owner's ask): StudyRoom underneath, plain
   Canvas on top, clipped at the handle (before on the left, after on the right). A real range input drives it, so arrow keys,
   Home/End and screen readers work; pointer drags anywhere on the picture. */
export function BeforeAfter({ before, after, beforeLabel, afterLabel }: { before: Pic; after: Pic; beforeLabel: string; afterLabel: string }) {
  const [pos, setPos] = useState(50);
  const srcSet = (p: Pic) => (p.small ? `${p.small} 800w, ${p.src} 1600w` : undefined);
  return (
    <div className="ba" style={{ ["--pos" as string]: `${pos}%` }}>
      <img className="ba__img" src={after.src} srcSet={srcSet(after)} sizes="(min-width: 900px) 640px, 100vw" width={after.w} height={after.h} alt={after.alt} loading="lazy" decoding="async" />
      <img className="ba__img ba__img--top" src={before.src} srcSet={srcSet(before)} sizes="(min-width: 900px) 640px, 100vw" width={before.w} height={before.h} alt={before.alt} loading="lazy" decoding="async" />
      <span className="ba__tag ba__tag--l" aria-hidden="true">{beforeLabel}</span>
      <span className="ba__tag ba__tag--r" aria-hidden="true">{afterLabel}</span>
      <span className="ba__line" aria-hidden="true"><span className="ba__knob"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6-6 6 6 6M15 6l6 6-6 6" /></svg></span></span>
      <input className="ba__range" type="range" min={0} max={100} step={1} value={pos} onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare ${beforeLabel} and ${afterLabel}`} aria-valuetext={`${pos}% ${beforeLabel}, ${100 - pos}% ${afterLabel}`} />
    </div>
  );
}
