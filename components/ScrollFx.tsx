"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Scroll reveals for the whole site, in one place. Content is visible by
   default; only when motion is allowed do blocks rise in as they enter, once.
   The timeline's bars grow from their start date, and the process map's
   steps follow in order. Re-runs on every route. */
const REVEAL = [
  ".section__head",
  ".art-strip",
  ".case-answer",
  ".readouts",
  ".pmap",
  ".case-section > .stage-mark",
  ".case-section > .h2",
  ".case-section > .lead",
  ".case-section > .figure",
  ".case-section > .split",
  ".case-section > .gallery",
  ".case-section > .more",
  ".case-section > .stages",
  ".case-section > .decisions",
  ".case-section > .pairs",
  ".case-section > .versions",
  ".case-section > .checks",
  ".case-section > .kusb",
  ".takeaways",
  ".next-case",
].join(",");

export function ScrollFx() {
  const path = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const els = gsap.utils.toArray<HTMLElement>(REVEAL).filter((e) => !e.closest(".rail, .hstage, .ws"));
      let onJump: (() => void) | null = null;
      if (els.length) {
        const show = (batch: Element[]) =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.65, ease: "expo.out", stagger: 0.05, overwrite: true });
        gsap.set(els, { opacity: 0, y: 24 });
        ScrollTrigger.batch(els, {
          start: "top 96%",
          once: true,
          onEnter: show,
          onEnterBack: show,
        });
        const revealVisible = () => {
          const vh = window.innerHeight;
          const ready = els.filter((el) => el.getBoundingClientRect().top <= vh * 1.15);
          if (ready.length) gsap.to(ready, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", overwrite: true });
        };
        onJump = () => {
          window.setTimeout(revealVisible, 120);
          window.setTimeout(revealVisible, 520);
        };
        window.addEventListener("site:jump", onJump);
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          revealVisible();
        });
      }

      const gt = document.querySelector<HTMLElement>(".gt");
      if (gt) {
        gsap.fromTo(gt.querySelectorAll(".gt__bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: gt, start: "top 75%", once: true } });
        gsap.fromTo(gt.querySelector(".gt__nowline"), { scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 1.2, ease: "expo.out", delay: 0.3, scrollTrigger: { trigger: gt, start: "top 75%", once: true } });
      }

      // anything revealed later changes layout below it; keep triggers honest
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => { if (onJump) window.removeEventListener("site:jump", onJump); };
    });
    return () => mm.revert();
  }, [path]);

  return null;
}
